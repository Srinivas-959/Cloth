"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { createClient } from "@/lib/supabase/client"
import type { CartItem } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

interface CheckoutFormProps {
  cartItems: (CartItem & { product: any })[]
  userEmail: string
}

export function CheckoutForm({ cartItems, userEmail }: CheckoutFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("razorpay")
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: "",
    email: userEmail,
    address: "",
    city: "",
    postalCode: "",
    country: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const supabase = createClient()

    try {
      // Calculate total
      const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
      const shipping = subtotal > 100 ? 0 : 10
      const total = subtotal + shipping

      // Generate order number
      const orderNumber = `MN-${Date.now()}`

      // Get user
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("User not authenticated")

      // Create order
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          order_number: orderNumber,
          status: "pending",
          total_amount: total,
          shipping_name: formData.name,
          shipping_email: formData.email,
          shipping_address: formData.address,
          shipping_city: formData.city,
          shipping_postal_code: formData.postalCode,
          shipping_country: formData.country,
          payment_status: "pending",
          payment_method: paymentMethod,
        })
        .select()
        .single()

      if (orderError) throw orderError

      // Create order items
      const orderItems = cartItems.map((item) => ({
        order_id: order.id,
        product_id: item.product_id,
        product_name: item.product.name,
        product_price: item.product.price,
        quantity: item.quantity,
        size: item.size,
      }))

      const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

      if (itemsError) throw itemsError

      // Clear cart
      const { error: cartError } = await supabase.from("cart_items").delete().eq("user_id", user.id)

      if (cartError) throw cartError

      // Create Razorpay order
      const response = await fetch("/api/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: total }),
      })

      if (!response.ok) throw new Error("Failed to create payment order")

      const { id: orderId, amount: razorpayAmount } = await response.json()

      // Razorpay options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: razorpayAmount,
        currency: "INR",
        name: "Maneki Neko",
        description: `Order ${orderNumber}`,
        order_id: orderId,
        handler: async function (response: any) {
          // Payment successful
          await supabase.from("orders").update({ payment_status: "completed", status: "processing" }).eq("id", order.id)
          toast({
            title: "Payment successful!",
            description: `Your order number is ${orderNumber}`,
          })
          router.push(`/order-success?order=${orderNumber}`)
        },
        modal: {
          ondismiss: function () {
            // Payment cancelled
            supabase.from("orders").update({ status: "cancelled" }).eq("id", order.id)
          },
        },
        prefill: {
          name: formData.name,
          email: formData.email,
        },
        theme: {
          color: "#000000",
        },
      }

      const rzp = new (window as any).Razorpay(options)
      rzp.open()
    } catch (error) {
      console.error(error)
      toast({
        title: "Error",
        description: "Failed to place order. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Shipping Information */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Shipping Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="border-border/50"
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="border-border/50"
            />
          </div>
          <div>
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="border-border/50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="border-border/50"
              />
            </div>
            <div>
              <Label htmlFor="postalCode">Postal Code</Label>
              <Input
                id="postalCode"
                required
                value={formData.postalCode}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                className="border-border/50"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="country">Country</Label>
            <Input
              id="country"
              required
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              className="border-border/50"
            />
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="flex items-center space-x-2 p-3 border border-border/50 rounded-md">
              <RadioGroupItem value="razorpay" id="razorpay" />
              <Label htmlFor="razorpay" className="cursor-pointer flex-1">
                <div>
                  <p className="font-semibold">Razorpay</p>
                  <p className="text-sm text-muted-foreground">Pay securely with Razorpay</p>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 border border-border/50 rounded-md">
              <RadioGroupItem value="stripe" id="stripe" />
              <Label htmlFor="stripe" className="cursor-pointer flex-1">
                <div>
                  <p className="font-semibold">Stripe</p>
                  <p className="text-sm text-muted-foreground">Pay with credit/debit card via Stripe</p>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-2 p-3 border border-border/50 rounded-md">
              <RadioGroupItem value="upi" id="upi" />
              <Label htmlFor="upi" className="cursor-pointer flex-1">
                <div>
                  <p className="font-semibold">UPI</p>
                  <p className="text-sm text-muted-foreground">Pay with UPI apps</p>
                </div>
              </Label>
            </div>
          </RadioGroup>
          <p className="text-xs text-muted-foreground mt-4">
            Note: This is a demo. Payment integration is ready for Razorpay, Stripe, and UPI.
          </p>
        </CardContent>
      </Card>

      <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
        {isLoading ? "Processing..." : "Place Order"}
      </Button>
    </form>
  )
}
