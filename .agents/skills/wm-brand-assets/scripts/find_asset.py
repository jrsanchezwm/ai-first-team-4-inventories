#!/usr/bin/env python3
import argparse
import html
import json
import sys
import urllib.parse
import urllib.request
from pathlib import Path


SKILL_DIR = Path(__file__).resolve().parents[1]
INVENTORY_PATH = SKILL_DIR / "references" / "asset-inventory.json"


def load_inventory(path):
    with path.open() as f:
        return json.load(f)


def asset_url(host, path):
    return host.rstrip("/") + "/" + urllib.parse.quote(path, safe="/")


def industry_usage(asset):
    directory = asset.get("directory", "")
    if directory == "photos/industry":
        return "Industry and sector storytelling; inspect image to choose the specific sector"
    if directory == "photos/provocative":
        return "Cross-industry editorial and thought-leadership storytelling"
    return "General use"


def usage_note(asset):
    directory = asset.get("directory", "").lower()
    filename = asset.get("fileName", "")
    stem = Path(filename).stem.lower()
    ext = asset.get("extension", "").lower()

    if directory == "logos":
        if "rev_wht" in stem or "wht" in stem or "white" in stem:
            base = "Reversed white West Monroe logo for dark, colored, or image backgrounds."
        elif "compass" in stem:
            base = "West Monroe compass brand mark for compact symbol use."
        else:
            base = "Primary positive-color West Monroe logo for light backgrounds."
        return base + (" Prefer SVG for scalable output." if ext == ".svg" else "")

    if directory.startswith("handdrawn-animations"):
        if "arrow" in stem:
            return "General-use hand-drawn arrow for direction, flow, or callouts."
        if "highlight" in stem or "underscore" in stem:
            return "General-use hand-drawn highlight for emphasis."
        if "circle" in stem:
            return "General-use hand-drawn circle for spotlighting an element."
        if "spark" in stem:
            return "General-use hand-drawn accent for insight or reveal moments."
        if "grid" in stem:
            return "General-use whiteboard-style grid."
        return "General-use hand-drawn annotation asset."

    if directory.startswith("icons"):
        color = "magenta" if "magenta" in directory else "grounded blue" if "grounded-blue" in directory else "brand-color"
        concept = Path(filename).stem.replace("_", " ").replace("-", " ")
        return f"General-use {color} icon for {concept}."

    if directory == "photos/industry":
        return "Industry-oriented photography for sector, client, proposal, or case-study context."
    if directory == "photos/provocative":
        return "Bold editorial photography for hero areas or thought-leadership moments."
    if directory == "photos/abstract":
        return "General-use abstract photography for conceptual backgrounds or section dividers."
    if directory.startswith("photos"):
        return "Photography asset; inspect visually before final use."
    return "Use according to filename and folder context."


def score_asset(asset, tokens):
    path = asset.get("path", "").lower()
    directory = asset.get("directory", "").lower()
    filename = asset.get("fileName", "").lower()
    haystack = " ".join(
        str(asset.get(k, ""))
        for k in ("path", "directory", "fileName", "extension", "assetType")
    ).lower()
    if not tokens:
        return 1
    score = 0
    for token in tokens:
        if token in haystack:
            score += 10
        if token in filename:
            score += 8
        if token in directory:
            score += 4
    if all(token in haystack for token in tokens):
        score += 25

    # Brand-search aliases: users usually ask for "white logo", while the
    # actual files use abbreviated brand naming such as rev_wht.
    if "logo" in tokens and directory == "logos":
        score += 40
    if "logo" in tokens and "compass" in filename and "compass" not in tokens:
        score -= 50
    if "logo" in tokens and filename.startswith("wm_h_"):
        score += 20
    if "wm" in tokens and filename.startswith("wm_"):
        score += 20
    if "white" in tokens and ("wht" in filename or "rev" in filename):
        score += 45
    if "reversed" in tokens and ("rev" in filename or "wht" in filename):
        score += 35
    if "white" in tokens and "whiteboard" in path:
        score -= 20
    if ".svg" == asset.get("extension", "").lower():
        score += 2
    return score


def matches_filters(asset, args):
    if args.directory:
        directories = [d.lower().rstrip("/") for d in args.directory]
        asset_dir = asset.get("directory", "").lower()
        if not any(asset_dir == d or asset_dir.startswith(d + "/") for d in directories):
            return False
    if args.extension:
        exts = {e.lower() if e.startswith(".") else "." + e.lower() for e in args.extension}
        if asset.get("extension", "").lower() not in exts:
            return False
    if args.asset_type and asset.get("assetType", "").lower() != args.asset_type.lower():
        return False
    return True


def human_size(n):
    if n is None:
        return ""
    n = float(n)
    for unit in ("B", "KB", "MB", "GB"):
        if n < 1024 or unit == "GB":
            return f"{int(n)} {unit}" if unit == "B" else f"{n:.1f} {unit}"
        n /= 1024


def download_asset(url, output_dir, filename):
    output_dir.mkdir(parents=True, exist_ok=True)
    target = output_dir / filename
    urllib.request.urlretrieve(url, target)
    return target


def write_gallery(results, output_path):
    cards = []
    for item in results:
        url = html.escape(item["url"], quote=True)
        filename = html.escape(item["fileName"])
        path = html.escape(item["path"])
        cards.append(
            f'<article><img src="{url}" alt="Candidate {filename}">' 
            f'<h2>{filename}</h2><p>{path}</p><a href="{url}">Open original</a></article>'
        )
    document = """<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>West Monroe asset candidates</title><style>
body{margin:0;padding:24px;background:#f8f8f8;color:#070154;font-family:Arial,sans-serif}
header{max-width:1100px;margin:0 auto 24px}main{max-width:1100px;margin:auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
article{background:#fff;border:1px solid #ced7e6;padding:12px;min-width:0}img{display:block;width:100%;height:180px;object-fit:contain;background:#e8eef8}
h1{font:700 28px/1.2 Arial,sans-serif}h2{font:600 15px/1.3 Arial,sans-serif;overflow-wrap:anywhere}p{font:12px/1.3 Arial,sans-serif;color:#50658e;overflow-wrap:anywhere}a{color:#0047ff}
</style></head><body><header><h1>West Monroe asset candidates</h1><p>Visually inspect subject, crop, focal point, and relevance before selecting.</p></header><main>""" + "".join(cards) + "</main></body></html>"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(document, encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="Find West Monroe brand assets and return URLs or local downloads.")
    parser.add_argument("query", nargs="*", help="Search terms, such as 'white logo' or 'healthcare'.")
    parser.add_argument("--directory", action="append", help="Filter by directory prefix, e.g. logos, icons, photos/industry.")
    parser.add_argument("--extension", action="append", help="Filter by extension, e.g. svg, png, jpg.")
    parser.add_argument("--asset-type", help="Filter by assetType, e.g. image or vector.")
    parser.add_argument("--limit", type=int, default=10, help="Maximum results to return.")
    parser.add_argument("--offset", type=int, default=0, help="Skip this many ranked or browsed results.")
    parser.add_argument("--json", action="store_true", help="Emit JSON instead of Markdown.")
    parser.add_argument("--gallery", type=Path, help="Write a linked HTML gallery for visual inspection.")
    parser.add_argument("--download-dir", type=Path, help="Download matched results into this directory.")
    args = parser.parse_args()

    inventory = load_inventory(INVENTORY_PATH)
    host = inventory.get("assetHostDefault", "")
    tokens = " ".join(args.query).lower().split()
    ranked = []
    for asset in inventory.get("assets", []):
        if not matches_filters(asset, args):
            continue
        score = score_asset(asset, tokens)
        if score > 0:
            ranked.append((score, asset))
    ranked.sort(key=lambda item: (-item[0], item[1].get("path", "")))
    results = []
    for score, asset in ranked[args.offset : args.offset + args.limit]:
        url = asset_url(host, asset.get("path", ""))
        item = {
            "score": score,
            "fileName": asset.get("fileName", ""),
            "path": asset.get("path", ""),
            "directory": asset.get("directory", ""),
            "extension": asset.get("extension", ""),
            "assetType": asset.get("assetType", ""),
            "sizeBytes": asset.get("sizeBytes"),
            "size": human_size(asset.get("sizeBytes")),
            "modifiedAt": asset.get("modifiedAt", ""),
            "industryUsage": industry_usage(asset),
            "usage": usage_note(asset),
            "url": url,
        }
        if args.download_dir:
            item["localPath"] = str(download_asset(url, args.download_dir, asset.get("fileName", "")))
        results.append(item)

    if args.gallery and results:
        write_gallery(results, args.gallery)

    if args.json:
        print(json.dumps(results, indent=2))
        return

    if not results:
        print("No matching assets found.", file=sys.stderr)
        if tokens and any(str(d).startswith("photos/") for d in (args.directory or [])):
            print("Photo filenames are not semantically descriptive; browse the directory with no query and --gallery.", file=sys.stderr)
        sys.exit(1)

    if args.gallery:
        print(f"Gallery: `{args.gallery}`")

    print("| File | Directory | Type | Size | Industry Usage | URL | Usage |")
    print("|---|---|---|---:|---|---|---|")
    for item in results:
        asset_type = f"{item['assetType']} {item['extension']}".strip()
        local = f"<br>Local: `{item['localPath']}`" if "localPath" in item else ""
        print(
            f"| `{item['fileName']}` | `{item['directory']}` | {asset_type} | {item['size']} | "
            f"{item['industryUsage']} | [Open]({item['url']}){local} | {item['usage']} |"
        )


if __name__ == "__main__":
    main()
