"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Minus, Plus, ShoppingBag } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Product } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

interface AddToCartButtonProps {
  product: Product
  userId?: string
}

export function AddToCartButton({ product, userId }: AddToCartButtonProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleAddToCart = async () => {
    if (!userId) {
      router.push("/auth/login")
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    try {
      // Check if item already exists in cart
      const { data: existingItem } = await supabase
        .from("cart_items")
        .select("*")
        .eq("user_id", userId)
        .eq("product_id", product.id)
        .eq("size", selectedSize)
        .single()

      if (existingItem) {
        // Update quantity
        const { error } = await supabase
          .from("cart_items")
          .update({ quantity: existingItem.quantity + quantity })
          .eq("id", existingItem.id)

        if (error) throw error
      } else {
        // Insert new item
        const { error } = await supabase.from("cart_items").insert({
          user_id: userId,
          product_id: product.id,
          quantity,
          size: selectedSize,
        })

        if (error) throw error
      }

      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart.`,
      })

      router.refresh()
    } catch (error) {
      console.error(error)
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Size Selection */}
      <div>
        <Label className="text-base mb-3 block">Select Size</Label>
        <RadioGroup value={selectedSize} onValueChange={setSelectedSize}>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <div key={size}>
                <RadioGroupItem value={size} id={size} className="peer sr-only" />
                <Label
                  htmlFor={size}
                  className="flex items-center justify-center px-4 py-2 border-2 rounded-md cursor-pointer peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary peer-data-[state=checked]:text-primary-foreground transition-all"
                >
                  {size}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </div>

      {/* Quantity */}
      <div>
        <Label className="text-base mb-3 block">Quantity</Label>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            disabled={quantity <= 1}
          >
            <Minus className="w-4 h-4" />
          </Button>
          <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setQuantity(Math.min(10, quantity + 1))}
            disabled={quantity >= 10}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Add to Cart Button */}
      <Button size="lg" className="w-full text-base" onClick={handleAddToCart} disabled={isLoading}>
        <ShoppingBag className="mr-2 w-5 h-5" />
        {isLoading ? "Adding..." : "Add to Cart"}
      </Button>
    </div>
  )
}
