"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ComingSoonPage() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-4">
            <div className="text-center space-y-8 max-w-2xl">
                <div className="space-y-4">
                    <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tight text-balance">
                        Coming Soon
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
                        We're working hard to bring you amazing new products. Stay tuned for updates!
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                    <Link href="/shop">
                        <Button size="lg" className="text-base">
                            <ArrowLeft className="mr-2 w-4 h-4" />
                            Back to Shop
                        </Button>
                    </Link>
                    <Link href="/home">
                        <Button size="lg" variant="outline" className="text-base">
                            Go Home
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}