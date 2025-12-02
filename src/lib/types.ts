// User roles and types
export type UserRole = "buyer" | "store-admin" | "factory-admin"

export interface User {
  id: string
  email: string
  role: UserRole
  name: string
  createdAt: Date
}

export interface Product {
  id: string
  name: string
  price: number
  category: string
  image: string
  rating: number
  stock: number
  supplierId?: string
}

export interface CartItem {
  productId: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  buyerId: string
  items: CartItem[]
  totalAmount: number
  status: "pending" | "confirmed" | "shipped" | "delivered"
  createdAt: Date
}

export interface StoreOrder {
  id: string
  storeAdminId: string
  supplierId: string
  items: CartItem[]
  totalAmount: number
  status: "pending" | "confirmed" | "shipped" | "received"
  createdAt: Date
}

export interface Payment {
  id: string
  orderId: string
  amount: number
  method: string
  status: "pending" | "completed" | "failed"
  createdAt: Date
}
