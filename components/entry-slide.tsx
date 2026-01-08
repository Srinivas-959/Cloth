"use client"

import { useRef, useState, useEffect } from "react"
import { User } from "lucide-react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"

interface EntrySlideProps {
  onEnter: (filter?: string) => void
}

export function EntrySlide({ onEnter }: EntrySlideProps) {
  const ref = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const [exit, setExit] = useState(false)
  const [locked, setLocked] = useState(false)
  const [hoverParagraph, setHoverParagraph] = useState(false)
  const [hover1, setHover1] = useState(false)
  const [hover2, setHover2] = useState(false)
  const [hover3, setHover3] = useState(false)
  const [hoverCTA, setHoverCTA] = useState(false)

  const triggerEnter = () => {
    if (locked) return
    setLocked(true)
    setExit(true)
    setTimeout(() => onEnter(), 900)
  }

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY < 0) triggerEnter()
    }
    const el = ref.current
    if (el) {
      el.addEventListener("wheel", handleWheel)
      return () => el.removeEventListener("wheel", handleWheel)
    }
  }, [])

  const handleAccount = async () => {
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      router.push('/orders')
    } else {
      router.push('/auth/login')
    }
  }

  return (
    <div
      ref={ref}
      onClick={triggerEnter}
      className={`
        fixed inset-0 z-50
        overflow-hidden
        transition-transform duration-900 ease-out
        ${exit ? "-translate-y-full" : "translate-y-0"}
      `}
    >
      <div className="flex w-full h-full min-h-screen">

        {/* LEFT PANEL */}
        <div className="w-[30%] bg-white px-16 py-20 flex flex-col justify-between">
          <h1 className="font-serif text-3xl tracking-widest">
            Maneki Neko
          </h1>

          <p 
            className="font-serif text-lg leading-relaxed"
            onMouseEnter={() => setHoverParagraph(true)}
            onMouseLeave={() => setHoverParagraph(false)}
          >
            {hoverParagraph ? (
              <>A life with good fortune,<br />Align your luck</>
            ) : (
              <>福のある日常、<br />運を整える</>
            )}
          </p>

          <div className="flex gap-12 text-sm text-gray-700">
            <div 
              className="writing-vertical"
              onMouseEnter={() => setHover1(true)}
              onMouseLeave={() => setHover1(false)}
            >
              {hover1 ? "Calm & Fortune" : "静と福"}
            </div>
            <div 
              className="writing-vertical"
              onMouseEnter={() => setHover2(true)}
              onMouseLeave={() => setHover2(false)}
            >
              {hover2 ? "The art of inviting" : "招く、美意識"}
            </div>
            <div 
              className="writing-vertical"
              onMouseEnter={() => setHover3(true)}
              onMouseLeave={() => setHover3(false)}
            >
              {hover3 ? "The presence of fortune" : "福の余韻"}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL — HERO */}
        <div
          className="w-[70%] relative bg-[#F6F1EC]"
          style={{
            backgroundImage: "url('/Neko-hero.png')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
        >
          {/* ICONS */}
          <div className="absolute top-8 right-16 flex gap-6 z-10">
            <User size={18} className="cursor-pointer" onClick={handleAccount} />
          </div>

          {/* CTA */}
          <div 
            className="absolute bottom-16 right-16 z-10 w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-md cursor-pointer"
            onMouseEnter={() => setHoverCTA(true)}
            onMouseLeave={() => setHoverCTA(false)}
          >
            {hoverCTA ? "View all products" : "すべての商品を見る"}
          </div>
        </div>

      </div>
    </div>
  )
}
