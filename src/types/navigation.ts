export type NavItemId =
  | 'welcome'
  | 'programs'
  | 'profile'
  | 'notes'
  | 'classroom'
  | 'rewards'

export interface NavItem {
  id: NavItemId
  label: string
  href: string
  icon: NavItemId
}
