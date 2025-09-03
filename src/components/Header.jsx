import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, BookOpen, Facebook, Instagram, Twitter, Youtube, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

function Header() {
  const handleEmailClick = () => {
    window.location.href = 'mailto:excellentmohsin@gmail.com'
  }

  const handlePhoneClick = () => {
    window.location.href = 'tel:+917597108786'
  }

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/917597108786', '_blank')
  }

  return (
    <motion.header 
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="backdrop-blur-md bg-white/80 shadow-lg sticky top-0 z-50 border-b border-white/20"
    >
      {/* Top bar with social media and contact */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <motion.button 
              onClick={handleEmailClick}
              className="flex items-center space-x-2 hover:text-yellow-300 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Mail className="w-4 h-4" />
              <span>excellentmohsin@gmail.com</span>
            </motion.button>
            <motion.button 
              onClick={handlePhoneClick}
              className="flex items-center space-x-2 hover:text-yellow-300 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Phone className="w-4 h-4" />
              <span>+917597108786</span>
            </motion.button>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button
              onClick={() => window.open('https://facebook.com', '_blank')}
              className="w-8 h-8 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Facebook className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={() => window.open('https://instagram.com', '_blank')}
              className="w-8 h-8 bg-pink-600 hover:bg-pink-700 rounded-full flex items-center justify-center transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={() => window.open('https://twitter.com', '_blank')}
              className="w-8 h-8 bg-blue-400 hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Twitter className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={() => window.open('https://youtube.com', '_blank')}
              className="w-8 h-8 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Youtube className="w-4 h-4" />
            </motion.button>
            <motion.button
              onClick={handleWhatsAppClick}
              className="w-8 h-8 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link to="/">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
            </Link>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Excellent Computer
              </h1>
              <p className="text-sm text-gray-600">& Education Center</p>
            </div>
          </motion.div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Home</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">About Us</Link>
            <Link to="/courses" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Courses</Link>
            <Link to="/achievers" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Our Achievers</Link>
            <Link to="/staff" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Our Staff</Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Contact Us</Link>
          </nav>
          <div className="hidden md:flex items-center space-x-4">
            <motion.button 
              onClick={handleWhatsAppClick}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header


