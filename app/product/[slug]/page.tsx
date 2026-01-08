import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { ProductGallery } from "@/components/product-gallery"
import { RelatedProducts } from "@/components/related-products"
import { createClient } from "@/lib/supabase/server"
import { Separator } from "@/components/ui/separator"
import { Package, Truck, RefreshCw } from "lucide-react"

export default async function ProductPage({
  params,
}: {
  params: Promise<{
    slug: string
  }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch product
  const { data: product } = await supabase.from("products").select("*").eq("slug", slug).single()

  if (!product) {
    notFound()
  }

  // Check if user is authenticated
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Product Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Product Gallery */}
            <div>
              <ProductGallery images={product.images} />
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-serif font-bold mb-2">{product.name}</h1>
                <p className="text-3xl font-bold">${product.price.toFixed(2)}</p>
              </div>

              <Separator />

              <div>
                <h2 className="text-lg font-semibold mb-2">Description</h2>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <Separator />

              {/* Add to Cart */}
              <AddToCartButton product={product} userId={user?.id} />

              <Separator />

              {/* Features */}
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-start gap-3">
                  <Package className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Premium Quality</h3>
                    <p className="text-sm text-muted-foreground">Made with the finest materials</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Free Shipping</h3>
                    <p className="text-sm text-muted-foreground">On orders over $100</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RefreshCw className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold">Easy Returns</h3>
                    <p className="text-sm text-muted-foreground">30-day return policy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <RelatedProducts currentProductId={product.id} category={product.category} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
