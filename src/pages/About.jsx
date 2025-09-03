import React from 'react'
import { motion } from 'framer-motion'
import { Award, Target, Eye } from 'lucide-react'
import { Badge } from '@/components/ui/badge.jsx'

function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-16">
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-50"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent mb-6">
                About Us
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Welcome To Excellent Computer & Education Center. Your premier destination for skill development in Beswa, Sikar, Rajasthan. We offer a variety of courses, from Basic Computer to advanced skills like Website Designing, E-Accounting, and Digital Marketing. As proud winners of the India's Top 100 Institute Award by DITRP, we are committed to providing quality education that empowers you for success. Join us on the path to excellence in a dynamic and supportive learning environment. Your future starts here!
              </p>
              
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="backdrop-blur-sm bg-blue-50/50 p-6 rounded-2xl border border-blue-100"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Target className="w-6 h-6 text-blue-600" />
                    <h3 className="text-xl font-semibold text-gray-900">Our Mission</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Our mission at Excellent Computer and Education Center is to be a catalyst for personal and professional growth in the digital age. 
                    We are dedicated to empowering individuals with essential skills, fostering a culture of continuous learning, and providing high-quality, accessible education.
                  </p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="backdrop-blur-sm bg-purple-50/50 p-6 rounded-2xl border border-purple-100"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Eye className="w-6 h-6 text-purple-600" />
                    <h3 className="text-xl font-semibold text-gray-900">Our Vision</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Our vision is to be a leading force in shaping a digitally literate and empowered society. 
                    We envision a future where individuals, equipped with diverse skills and a passion for 
                    continuous learning, confidently navigate the complexities of the digital age.
                  </p>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="backdrop-blur-md bg-gradient-to-br from-blue-100/80 to-purple-100/80 rounded-3xl p-8 shadow-2xl border border-white/20">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <Award className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Award Winner</h3>
                  <p className="text-gray-600 mb-6 text-lg">India's Top 100 Institute Award by DITRP</p>
                  <Badge variant="secondary" className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-4 py-2 text-sm font-medium">
                    Excellence in Education
                  </Badge>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About


