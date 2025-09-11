'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'

const galleryImages = [
  {
    id: 1,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1055d69e-3654-4d6c-8f89-ae8d7edd941b.png",
    alt: "Sister at beautiful sunset beach vacation golden hour photography",
    category: "Travel"
  },
  {
    id: 2,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/04a342f5-c922-4aaa-ba4c-74d88f21fd9c.png",
    alt: "Sister reading favorite book cozy home library atmosphere",
    category: "Hobbies"
  },
  {
    id: 3,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/83c2866f-2a22-4c27-9d17-ff03393907d4.png",
    alt: "Sister cooking delicious meal modern kitchen happy moments",
    category: "Lifestyle"
  },
  {
    id: 4,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ad5e41fe-125c-408c-b319-a797b6dff791.png",
    alt: "Sister with friends celebrating birthday party joyful gathering",
    category: "Memories"
  },
  {
    id: 5,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/76085a4f-096b-40ff-8018-df32305a76e6.png",
    alt: "Sister hiking mountain trail adventure nature exploration",
    category: "Adventures"
  },
  {
    id: 6,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2101b37f-c3c1-41e1-89a7-47d1ab7dc339.png",
    alt: "Sister painting artwork creative studio artistic expression",
    category: "Creativity"
  },
  {
    id: 7,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b35617e7-a96e-40a1-af7d-65acd1afb52e.png",
    alt: "Sister at graduation ceremony proud achievement moment",
    category: "Achievements"
  },
  {
    id: 8,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b5c7ef4c-abdf-4070-b976-d7a522e200aa.png",
    alt: "Sister with family holiday gathering warm loving atmosphere",
    category: "Family"
  },
  {
    id: 9,
    src: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a9843df2-8e81-4cdd-b034-d4daf4696628.png",
    alt: "Sister dancing performance stage lights graceful movement",
    category: "Talents"
  }
]

const categories = ["All", "Travel", "Hobbies", "Lifestyle", "Memories", "Adventures", "Creativity", "Achievements", "Family", "Talents"]

export default function GallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")


  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('gallery')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  const filteredImages = activeCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeCategory)

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Life in Pictures
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Capturing beautiful moments and memories that tell my story
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-600 shadow-md'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filteredImages.map((image, index) => (
              <Dialog key={image.id}>
                <DialogTrigger asChild>
                  <div 
                    className="group cursor-pointer relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                    style={{
                      animationDelay: `${index * 100}ms`
                    }}
                  >
                    <div className="aspect-square relative">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          const target = e.currentTarget
                          target.style.backgroundColor = '#f9a8d4'
                          target.style.display = 'flex'
                          target.style.alignItems = 'center'
                          target.style.justifyContent = 'center'
                          target.innerHTML = `<span class="text-white font-semibold text-center p-4">${image.category}</span>`
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <p className="text-sm font-semibold text-gray-800">{image.category}</p>
                          <p className="text-xs text-gray-600 mt-1">{image.alt}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] p-0">
                  <div className="relative">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                      onError={(e) => {
                        const target = e.currentTarget
                        target.style.backgroundColor = '#f9a8d4'
                        target.style.height = '400px'
                        target.style.display = 'flex'
                        target.style.alignItems = 'center'
                        target.style.justifyContent = 'center'
                        target.innerHTML = `<span class="text-white font-semibold text-center p-4">${image.category}<br/>${image.alt}</span>`
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                        <p className="text-white font-semibold mb-1">{image.category}</p>
                        <p className="text-white/90 text-sm">{image.alt}</p>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          {/* Gallery Stats */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-8 bg-white/80 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{galleryImages.length}</div>
                <div className="text-sm text-gray-600">Photos</div>
              </div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">{categories.length - 1}</div>
                <div className="text-sm text-gray-600">Categories</div>
              </div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-rose-600">∞</div>
                <div className="text-sm text-gray-600">Memories</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}