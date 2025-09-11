'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const achievements = [
  {
    category: "Education",
    items: [
      {
        title: "Bachelor's Degree in Psychology",
        description: "Graduated Magna Cum Laude with a focus on developmental psychology",
        year: "2023",
        icon: "🎓"
      },
      {
        title: "Dean's List Recognition",
        description: "Maintained academic excellence throughout university",
        year: "2020-2023",
        icon: "⭐"
      }
    ]
  },
  {
    category: "Skills & Talents",
    items: [
      {
        title: "Multilingual Speaker",
        description: "Fluent in English, Spanish, and French",
        year: "Ongoing",
        icon: "🌍"
      },
      {
        title: "Professional Photographer",
        description: "Specialized in portrait and nature photography",
        year: "2022",
        icon: "📸"
      },
      {
        title: "Certified Yoga Instructor",
        description: "200-hour certification in Hatha and Vinyasa yoga",
        year: "2023",
        icon: "🧘"
      }
    ]
  },
  {
    category: "Personal Milestones",
    items: [
      {
        title: "Solo European Adventure",
        description: "Traveled through 12 countries in 2 months, building confidence and independence",
        year: "2023",
        icon: "✈️"
      },
      {
        title: "Community Volunteer Leader",
        description: "Led environmental cleanup initiatives in local community",
        year: "2022-2024",
        icon: "🌱"
      },
      {
        title: "Marathon Finisher",
        description: "Completed first marathon in under 4 hours",
        year: "2024",
        icon: "🏃"
      }
    ]
  }
]

const skills = [
  { name: "Photography", level: 95 },
  { name: "Creative Writing", level: 88 },
  { name: "Public Speaking", level: 85 },
  { name: "Leadership", level: 90 },
  { name: "Yoga & Mindfulness", level: 92 },
  { name: "Languages", level: 87 },
  { name: "Problem Solving", level: 89 },
  { name: "Team Collaboration", level: 93 }
]

export default function AchievementsSection() {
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

    const element = document.getElementById('achievements')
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
    <section id="achievements" className="py-20 bg-gradient-to-br from-white to-purple-50">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent">
              My Journey & Achievements
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-rose-400 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Celebrating milestones, growth, and the path that shaped who I am today
            </p>
          </div>

          {/* Achievement Categories */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {achievements.map((category, categoryIndex) => (
              <div
                key={category.category}
                className={`transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ animationDelay: `${categoryIndex * 200}ms` }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                  <CardContent className="p-6">
                    <h3 className="font-playfair text-2xl font-bold mb-6 text-center text-gray-800">
                      {category.category}
                    </h3>
                    <div className="space-y-4">
                      {category.items.map((item, index) => (
                        <div key={index} className="group">
                          <div className="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-purple-50 to-rose-50 hover:from-purple-100 hover:to-rose-100 transition-all duration-300">
                            <div className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                              {item.icon}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                                  {item.title}
                                </h4>
                                <Badge variant="outline" className="text-xs">
                                  {item.year}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Skills Section */}
          <div className="max-w-4xl mx-auto">
            <h3 className="font-playfair text-3xl font-bold text-center mb-8 text-gray-800">
              Skills & Expertise
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-800">{skill.name}</span>
                    <span className="text-sm text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        isVisible ? 'w-full' : 'w-0'
                      } ${
                        index % 3 === 0
                          ? 'bg-gradient-to-r from-purple-500 to-purple-400'
                          : index % 3 === 1
                          ? 'bg-gradient-to-r from-rose-500 to-rose-400'
                          : 'bg-gradient-to-r from-pink-500 to-pink-400'
                      }`}
                      style={{
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 100 + 500}ms`
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement Stats */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-8 bg-gradient-to-r from-purple-100 to-rose-100 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">12+</div>
                <div className="text-sm text-gray-600">Achievements</div>
              </div>
              <div className="w-px h-10 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-600">8+</div>
                <div className="text-sm text-gray-600">Skills Mastered</div>
              </div>
              <div className="w-px h-10 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600">∞</div>
                <div className="text-sm text-gray-600">Growth Potential</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}