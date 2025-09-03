import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Facebook, Instagram, Twitter, Youtube, MessageCircle, Mail, Phone, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

function Footer() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/917597108786', '_blank')
  }

  const handleEmailClick = () => {
    window.location.href = 'mailto:excellentmohsin@gmail.com'
  }

  const handlePhoneClick = () => {
    window.location.href = 'tel:+917597108786'
  }

  return (
    <motion.footer 
      className="bg-gray-900 text-white py-12 relative overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 opacity-50"></div>
      <div className="relative container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">Excellent Computer</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Empowering students with quality education and professional skills for a successful future.
            </p>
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
          </motion.div>
          
          {[
            {
              title: "Quick Links",
              links: [
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Courses", path: "/courses" },
                { name: "Contact", path: "/contact" }
              ]
            },
            {
              title: "Courses",
              links: [
                { name: "RS-CIT", path: "/courses" },
                { name: "Computer Operator", path: "/courses" },
                { name: "Accountant", path: "/courses" },
                { name: "Web Development", path: "/courses" }
              ]
            }
          ].map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
            >
              <h4 className="font-semibold mb-4 text-lg">{section.title}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link to={link.path} className="hover:text-white transition-colors duration-300 hover:underline">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-semibold mb-4 text-lg">Contact Info</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <button 
                  onClick={handleEmailClick}
                  className="flex items-center space-x-2 hover:text-white transition-colors duration-300"
                >
                  <Mail className="w-4 h-4" />
                  <span>excellentmohsin@gmail.com</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={handlePhoneClick}
                  className="flex items-center space-x-2 hover:text-white transition-colors duration-300"
                >
                  <Phone className="w-4 h-4" />
                  <span>+917597108786</span>
                </button>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Beswa, Sikar, Rajasthan</span>
              </li>
              <li>
                <motion.button 
                  onClick={handleWhatsAppClick}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-lg hover:shadow-xl mt-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </motion.button>
              </li>
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p>&copy; 2024 Excellent Computer and Education Center. All rights reserved.</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}

export default Footer


