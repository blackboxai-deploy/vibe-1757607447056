'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

const socialLinks = [
  {
    name: 'Instagram',
    icon: '📷',
    url: '#',
    description: 'Follow my daily adventures',
    color: 'from-pink-500 to-rose-500'
  },
  {
    name: 'LinkedIn',
    icon: '💼',
    url: '#',
    description: 'Professional connections',
    color: 'from-blue-500 to-indigo-500'
  },
  {
    name: 'Email',
    icon: '✉️',
    url: 'mailto:sister@example.com',
    description: 'Let\'s have a conversation',
    color: 'from-purple-500 to-pink-500'
  },
  {
    name: 'Twitter',
    icon: '🐦',
    url: '#',
    description: 'Thoughts and inspiration',
    color: 'from-cyan-500 to-blue-500'
  }
]

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('contact')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! I\'ll get back to you soon. 💕')
      setFormData({ name: '', email: '', message: '' })
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-rose-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              Let's Connect!
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-purple-400 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              I'd love to hear from you! Whether it's a hello, collaboration, or just to share something wonderful
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}>
              <Card className="shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-8">
                  <h3 className="font-playfair text-2xl font-bold mb-6 text-gray-800">
                    Send me a message 💌
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                        Your Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="mt-1 w-full px-4 py-3 border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all duration-200"
                        placeholder="What should I call you?"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Your Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="mt-1 w-full px-4 py-3 border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all duration-200"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-sm font-medium text-gray-700">
                        Your Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="mt-1 w-full px-4 py-3 border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all duration-200 resize-none"
                        placeholder="Share your thoughts, ideas, or just say hello!"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white py-3 px-6 rounded-xl font-semibold text-lg transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </div>
                      ) : (
                        'Send Message ✨'
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Social Links and Info */}
            <div className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}>
              <div className="space-y-8">
                <div>
                  <h3 className="font-playfair text-2xl font-bold mb-6 text-gray-800">
                    Find me elsewhere 🌟
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {socialLinks.map((link, index) => (
                      <Card
                        key={link.name}
                        className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer ${
                          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                        style={{ animationDelay: `${index * 100}ms` }}
                        onClick={() => window.open(link.url, '_blank')}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${link.color} flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-300`}>
                              {link.icon}
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                                {link.name}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {link.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Fun Fact Card */}
                <Card className="bg-gradient-to-r from-rose-100 to-purple-100 border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">💫</div>
                    <h4 className="font-playfair text-xl font-bold mb-2 text-gray-800">
                      Fun Fact!
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      I believe every conversation is an opportunity to learn something new and share a piece of joy. 
                      So don't be shy - I'd love to hear your story too!
                    </p>
                  </CardContent>
                </Card>

                {/* Response Time Card */}
                <Card className="bg-white/80 backdrop-blur-sm shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1">Response Time</h4>
                        <p className="text-sm text-gray-600">Usually within 24 hours</p>
                      </div>
                      <div className="text-2xl">⚡</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}