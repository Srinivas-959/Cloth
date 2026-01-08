export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  category: "hoodies" | "sweatshirts" | "t-shirts"
  images: string[]
  sizes: string[]
  featured: boolean
  trending: boolean
  stock: number
  created_at: string
  updated_at: string
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string
  quantity: number
  size: string
  created_at: string
  updated_at: string
  product?: Product
}

export interface Order {
  id: string
  user_id: string
  order_number: string
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  total_amount: number
  shipping_name: string
  shipping_email: string
  shipping_address: string
  shipping_city: string
  shipping_postal_code: string
  shipping_country: string
  payment_status: "pending" | "completed" | "failed"
  payment_method: string | null
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  product_name: string
  product_price: number
  quantity: number
  size: string
  created_at: string
}
