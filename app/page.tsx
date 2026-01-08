"use client"

import { useRouter } from "next/navigation"
import { EntrySlide } from "@/components/entry-slide"

export default function LandingPage() {
  const router = useRouter()

  return <EntrySlide onEnter={() => router.push("/home")} />
}
