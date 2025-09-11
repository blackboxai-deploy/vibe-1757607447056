import NavigationMenu from '@/components/NavigationMenu'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import GallerySection from '@/components/GallerySection'
import AchievementsSection from '@/components/AchievementsSection'
import ContactSection from '@/components/ContactSection'

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <NavigationMenu />
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <AchievementsSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-purple-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4">
            <h3 className="font-playfair text-2xl font-bold mb-2 bg-gradient-to-r from-rose-300 to-purple-300 bg-clip-text text-transparent">
              Sister's Lovely Space
            </h3>
            <p className="text-gray-300 max-w-md mx-auto">
              Thank you for visiting my little corner of the internet. Keep spreading love and positivity! ✨
            </p>
          </div>
          
          <div className="border-t border-gray-700 pt-4">
            <p className="text-gray-400 text-sm">
              Made with 💕 and lots of creativity | {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}