export type DesignVariant = 1 | 2 | 3

export type MenuCategory = 'Starters' | 'Main Dishes' | 'Desserts'

export interface MenuItem {
  id: string
  name: string
  namePt: string
  descriptionPt: string
  descriptionEn: string
  price: number
  category: MenuCategory
  image: string
  cookingInstructions?: string
  frozenInstructions?: string
  badge?: string
}

export interface CartItem {
  item: MenuItem
  quantity: number
}
