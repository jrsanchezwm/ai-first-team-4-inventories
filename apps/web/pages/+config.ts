import type { Config } from 'vike/types'
import vikeReact from 'vike-react/config'

export default {
  extends: [vikeReact],
  title: 'Device Inventory',
  description: 'A local inventory for loanable devices.'
} satisfies Config
