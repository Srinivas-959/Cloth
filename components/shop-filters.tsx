"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ShopFiltersProps {
  currentTheme?: string
  currentSubcategory?: string
  currentSort?: string
}

export function ShopFilters({ currentTheme, currentSubcategory, currentSort }: ShopFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleThemeChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === "all") {
      params.delete("theme")
    } else {
      params.set("theme", value)
    }
    router.push(`/shop?${params.toString()}`)
  }

  const handleSubcategoryChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === "all") {
      params.delete("subcategory")
    } else {
      params.set("subcategory", value)
    }
    router.push(`/shop?${params.toString()}`)
  }

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("sort", value)
    router.push(`/shop?${params.toString()}`)
  }

  return (
    <div className="space-y-6">
      {/* Sort (Mobile-friendly at top) */}
      <Card className="border-border/50 lg:hidden">
        <CardHeader>
          <CardTitle className="text-lg">Sort By</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={currentSort || "newest"} onValueChange={handleSortChange}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Theme Filter */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Theme</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={currentTheme || "all"} onValueChange={handleThemeChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="all-themes" />
              <Label htmlFor="all-themes" className="cursor-pointer">
                All Themes
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Plain T-Shirt With Our Brand Logo" id="plain-brand" />
              <Label htmlFor="plain-brand" className="cursor-pointer">
                Plain T-Shirt With Our Brand Logo
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Anime" id="anime" />
              <Label htmlFor="anime" className="cursor-pointer">
                Anime
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Pop Culture" id="pop-culture" />
              <Label htmlFor="pop-culture" className="cursor-pointer">
                Pop Culture
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Nostalgia Theme" id="nostalgia" />
              <Label htmlFor="nostalgia" className="cursor-pointer">
                Nostalgia Theme
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Song/Singers/Lyrics" id="song-lyrics" />
              <Label htmlFor="song-lyrics" className="cursor-pointer">
                Song/Singers/Lyrics
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Motivational/Quotes/One word inspiration" id="motivational" />
              <Label htmlFor="motivational" className="cursor-pointer">
                Motivational/Quotes/One word inspiration
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Devotional" id="devotional" />
              <Label htmlFor="devotional" className="cursor-pointer">
                Devotional
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Hero/Re-Release/Collage Events/Corporate Events" id="hero-events" />
              <Label htmlFor="hero-events" className="cursor-pointer">
                Hero/Re-Release/Collage Events/Corporate Events
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Subcategory Filter */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Type</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={currentSubcategory || "all"} onValueChange={handleSubcategoryChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all" id="all-types" />
              <Label htmlFor="all-types" className="cursor-pointer">
                All Types
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="sweatshirts" id="sweatshirts" />
              <Label htmlFor="sweatshirts" className="cursor-pointer">
                Sweatshirts
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="hoodies" id="hoodies" />
              <Label htmlFor="hoodies" className="cursor-pointer">
                Hoodies
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="t-shirts" id="t-shirts" />
              <Label htmlFor="t-shirts" className="cursor-pointer">
                T-Shirts
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Sort (Desktop) */}
      <Card className="border-border/50 hidden lg:block">
        <CardHeader>
          <CardTitle className="text-lg">Sort By</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={currentSort || "newest"} onValueChange={handleSortChange}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="newest" id="newest" />
              <Label htmlFor="newest" className="cursor-pointer">
                Newest
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="price-low" id="price-low" />
              <Label htmlFor="price-low" className="cursor-pointer">
                Price: Low to High
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="price-high" id="price-high" />
              <Label htmlFor="price-high" className="cursor-pointer">
                Price: High to Low
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  )
}
