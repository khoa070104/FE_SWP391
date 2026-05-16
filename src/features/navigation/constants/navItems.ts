import type { NavItem } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { id: 'welcome', label: 'Bienvenida', href: '#welcome', icon: 'welcome' },
  {
    id: 'programs',
    label: 'Mis programas',
    href: '#programs',
    icon: 'programs',
  },
  { id: 'profile', label: 'Mi perfil', href: '#profile', icon: 'profile' },
  { id: 'notes', label: 'Mis notas', href: '#notes', icon: 'notes' },
  {
    id: 'classroom',
    label: 'Aula virtual',
    href: '#classroom',
    icon: 'classroom',
  },
  {
    id: 'rewards',
    label: 'Mis recompensas',
    href: '#rewards',
    icon: 'rewards',
  },
]
