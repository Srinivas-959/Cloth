import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/server"

interface RelatedProductsProps {
  currentProductId: string
  category: string
}

export async function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("category", category)
    .neq("id", currentProductId)
    .limit(4)

  if (!products || products.length === 0) {
    return null
  }

  return (
    <section>
      <h2 className="text-3xl font-serif font-bold mb-8">You May Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link key={product.id} href={`/product/${product.slug}`} className="group">
            <Card className="overflow-hidden border-border/50 hover:border-primary transition-all duration-300">
              <div className="aspect-square bg-muted relative overflow-hidden">
                <img
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.name}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
