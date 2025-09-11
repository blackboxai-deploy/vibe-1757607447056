'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToAbout = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-purple-50 to-pink-100"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-rose-300/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Profile Image */}
          <div className="mb-8">
            <div className="relative mx-auto w-48 h-48 mb-6">
              <img
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0d053f87-c435-468a-8588-f5c85ed65326.png"
                alt="Beautiful smiling sister portrait with warm lighting professional headshot"
                className="w-full h-full rounded-full object-cover shadow-2xl ring-4 ring-white/50"
                onError={(e) => {
                  e.currentTarget.style.backgroundColor = '#f9a8d4'
                  e.currentTarget.style.display = 'flex'
                  e.currentTarget.style.alignItems = 'center'
                  e.currentTarget.style.justifyContent = 'center'
                  e.currentTarget.innerHTML = '<span class="text-white font-semibold">Sister</span>'
                }}
              />
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">✨</span>
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
            Welcome to My World
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-2xl mx-auto leading-relaxed">
            Hi, I'm your lovely sister! 💕
          </p>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            This is my personal space where I share my journey, passions, and all the beautiful moments that make life special. Come along and get to know me better!
          </p>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={scrollToAbout}
              size="lg"
              className="bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-lg transform transition-all duration-200 hover:scale-105"
            >
              Discover My Story
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const element = document.getElementById('gallery')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              }}
              className="border-2 border-rose-300 text-rose-600 hover:bg-rose-50 px-8 py-3 text-lg font-semibold rounded-full transition-all duration-200 hover:scale-105"
            >
              View Gallery
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-rose-300 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-rose-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}