'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const interests = [
  'Photography', 'Reading', 'Traveling', 'Cooking', 'Art & Design', 
  'Music', 'Dancing', 'Writing', 'Nature', 'Fashion'
]

const values = [
  { title: 'Kindness', description: 'Spreading love and positivity wherever I go' },
  { title: 'Creativity', description: 'Finding beauty and innovation in everyday life' },
  { title: 'Growth', description: 'Always learning and becoming a better version of myself' },
  { title: 'Authenticity', description: 'Being true to myself and encouraging others to do the same' }
]

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('about')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-rose-50">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-purple-400 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get to know the person behind the smile
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left side - Image and quick intro */}
            <div className="space-y-6">
              <div className="relative">
                <img
                  src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7588e1be-96af-49af-b3c5-a92fbdd72f61.png"
                  alt="Sister enjoying nature outdoor lifestyle photo with flowers and sunshine"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                  onError={(e) => {
                    e.currentTarget.style.backgroundColor = '#f9a8d4'
                    e.currentTarget.style.display = 'flex'
                    e.currentTarget.style.alignItems = 'center'
                    e.currentTarget.style.justifyContent = 'center'
                    e.currentTarget.innerHTML = '<span class="text-white font-semibold text-lg">Beautiful Moments</span>'
                  }}
                />
                <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                  <span className="text-2xl">🌸</span>
                </div>
              </div>
            </div>

            {/* Right side - About text */}
            <div className="space-y-6">
              <div>
                <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-4">
                  Hello, Beautiful Soul! 💖
                </h3>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    I'm someone who believes in the magic of everyday moments and the power of genuine connections. 
                    Life has taught me that happiness comes from embracing who you are and sharing that light with others.
                  </p>
                  <p>
                    Whether I'm exploring new places, getting lost in a good book, or creating something beautiful, 
                    I approach everything with curiosity and joy. I love learning new things and finding inspiration 
                    in the most unexpected places.
                  </p>
                  <p>
                    My journey is about growth, love, and making a positive impact in the lives of people around me. 
                    I believe in living authentically and encouraging others to embrace their unique stories too.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interests Section */}
          <div className="mb-16">
            <h3 className="font-playfair text-3xl font-bold text-center mb-8 text-gray-800">
              Things That Spark Joy
            </h3>
            <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
              {interests.map((interest, index) => (
                <Badge
                  key={interest}
                  variant="secondary"
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 hover:scale-105 ${
                    index % 3 === 0 
                      ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                      : index % 3 === 1
                      ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                      : 'bg-pink-100 text-pink-700 hover:bg-pink-200'
                  }`}
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </div>

          {/* Values Section */}
          <div>
            <h3 className="font-playfair text-3xl font-bold text-center mb-8 text-gray-800">
              What I Stand For
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={value.title} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center text-white text-xl ${
                      index === 0 ? 'bg-rose-400' :
                      index === 1 ? 'bg-purple-400' :
                      index === 2 ? 'bg-pink-400' : 'bg-indigo-400'
                    }`}>
                      {index === 0 ? '💝' : index === 1 ? '🎨' : index === 2 ? '🌱' : '✨'}
                    </div>
                    <h4 className="font-playfair text-xl font-bold mb-2 text-gray-800">
                      {value.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}