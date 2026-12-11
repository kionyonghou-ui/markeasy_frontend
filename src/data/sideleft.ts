import { Bell, CreditCard, Heart, LayoutGrid, LogOut, MapPinPen, ShoppingCartPlus, User } from "lucide-react"

export const sideleft = [
  {
    name : 'Dashboard',
    url : '/account/dashboard',
    icon : LayoutGrid
  },
  {
    name : 'Profile',
    url : '/account/profile',
    icon : User
  },
  {
    name : 'Orders',
    url : '/account/orders',
    icon: ShoppingCartPlus
  },
  {
    name : 'Wishlist',
    url : '/account/wishlist',
    icon: Heart
  },
  {
    name : 'Addresses',
    url : '/account/address',
    icon: MapPinPen
  },
  {
    name : 'Payment',
    url : '/account/payment',
    icon: CreditCard
  },
  {
    name : 'Notifications',
    url : '/account/notification',
    icon: Bell
  },
  {
    name : 'Log Out',
    url : '/',
    icon : LogOut
  }
]

//favicon.ico