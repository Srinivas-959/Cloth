import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { ShopFilters } from "@/components/shop-filters"
import { createClient } from "@/lib/supabase/server"

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string; subcategory?: string; filter?: string; sort?: string; search?: string }>
}) {
  const params = await searchParams
  const supabase = await createClient()

  // Build query
  let query = supabase.from("products").select("*")

  // Apply theme filter
  if (params.theme) {
    query = query.eq("theme", params.theme)
  }

  // Apply subcategory filter
  if (params.subcategory) {
    query = query.eq("subcategory", params.subcategory)
  }

  // Apply featured/trending filter
  if (params.filter === "featured") {
    query = query.eq("featured", true)
  } else if (params.filter === "trending") {
    query = query.eq("trending", true)
  }

  // Apply search
  if (params.search) {
    query = query.ilike("name", `%${params.search}%`)
  }

  // Apply sorting
  if (params.sort === "price-low") {
    query = query.order("price", { ascending: true })
  } else if (params.sort === "price-high") {
    query = query.order("price", { ascending: false })
  } else {
    query = query.order("created_at", { ascending: false })
  }

  const { data: products } = await query

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              {params.theme
                ? `${params.theme}`
                : params.subcategory
                  ? `${params.subcategory.charAt(0).toUpperCase() + params.subcategory.slice(1)}`
                  : params.filter === "featured"
                    ? "Featured"
                    : params.filter === "trending"
                      ? "Trending"
                      : "All Products"}
            </h1>
            <p className="text-lg text-muted-foreground">Discover pieces that bring luck and style to your wardrobe</p>
          </div>

          {/* Filters and Products */}
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <Suspense fallback={<div>Loading filters...</div>}>
                <ShopFilters currentTheme={params.theme} currentSubcategory={params.subcategory} currentSort={params.sort} />
              </Suspense>
            </aside>

            <div className="flex-1">
              <Suspense fallback={<div>Loading products...</div>}>
                <ProductGrid products={products || []} />
              </Suspense>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
