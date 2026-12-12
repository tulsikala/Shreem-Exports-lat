"use client"

import { useCallback, useEffect, useState } from "react"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import LoadingScreen from "@/components/shared/LoadingScreen"

export default function Shell({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [showSplash, setShowSplash] = useState(true)
  const finishSplash = useCallback(() => setShowSplash(false), [])

  // Failsafe: never let the loading screen hang
  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 3000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      {showSplash ? (
        <LoadingScreen onComplete={finishSplash} />
      ) : (
        <>
          <Navbar />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
        </>
      )}
    </>
  )
}
