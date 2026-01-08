import { UserRole } from '@prisma/client'

export type { User, Formation, Video, Purchase, Stats } from '@prisma/client'

export interface UserWithRole {
  id: string
  email: string
  name: string | null
  role: UserRole
  image: string | null
}

export interface FormationWithDetails {
  id: string
  title: string
  description: string
  price: number
  image: string | null
  published: boolean
  formateur: {
    id: string
    name: string | null
    email: string
  }
  videos: Array<{
    id: string
    title: string
    youtubeId: string
    order: number
  }>
  _count?: {
    purchases: number
  }
}
