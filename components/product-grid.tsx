import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import type { Product } from "@/lib/types"

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-lg text-muted-foreground">No products found</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <Link key={product.id} href={`/product/${product.slug}`} className="group">
          <Card className="overflow-hidden border-border/50 hover:border-primary transition-all duration-300">
            <div className="aspect-square bg-muted relative overflow-hidden">
              <img
                src={product.images[0] || "/placeholder.svg"}
                alt={product.name}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
              {product.featured && (
                <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs px-2 py-1 rounded">
                  Featured
                </span>
              )}
              {product.trending && (
                <span className="absolute top-3 right-3 bg-chart-2 text-primary-foreground text-xs px-2 py-1 rounded">
                  Trending
                </span>
              )}
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
              <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
