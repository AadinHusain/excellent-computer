import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { GraduationCap, Code, Calculator, Globe, Mail } from 'lucide-react'

function Courses() {
  const courses = [
    {
      title: "RS-CIT",
      description: "TYPING ENGLISH & HINDI, MS OFFICE, INTERNET, ADVANCE EXCEL",
      color: "bg-gradient-to-br from-purple-500 to-purple-700",
      icon: <GraduationCap className="w-8 h-8" />,
      features: ["Typing Skills", "MS Office", "Internet Basics", "Excel Advanced"]
    },
    {
      title: "PROFESSIONAL COMPUTER OPERATOR",
      description: "MS OFFICE, BASIC TO ADVANCE EXCEL, OPERATING SYSTEM, GOOGLE SHEET, OFFICE MANAGEMENT",
      color: "bg-gradient-to-br from-red-500 to-red-700",
      icon: <Code className="w-8 h-8" />,
      features: ["MS Office Suite", "Excel Mastery", "OS Management", "Google Workspace"]
    },
    {
      title: "ACCOUNTANT",
      description: "BASIC TO ADVANCE EXCEL, TALLY ERP-9, TALLY PRIME WITH GST, INCOME TAX",
      color: "bg-gradient-to-br from-blue-500 to-blue-700",
      icon: <Calculator className="w-8 h-8" />,
      features: ["Excel for Accounting", "Tally ERP-9", "GST Compliance", "Tax Management"]
    },
    {
      title: "WEB DEVELOPMENT",
      description: "HTML, CSS, JQUERY, GITHUB, OPENCART, PHOTOSHOP, JAVASCRIPT, VS-CODE, SHOPIFY, ANGULAR JS, BOOTSTRAP, NODE JS, WORDPRESS",
      color: "bg-gradient-to-br from-purple-600 to-indigo-700",
      icon: <Globe className="w-8 h-8" />,
      features: ["Frontend Development", "Backend Technologies", "E-commerce", "Modern Frameworks"]
    }
  ]

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-16">
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent mb-4">
              Our Popular Courses
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              From basic computer skills to advanced web development, we offer comprehensive courses 
              designed to empower you for success in the digital age.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {courses.map((course, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-500 border-0 overflow-hidden backdrop-blur-sm bg-white/80 transform hover:scale-105">
                  <div className={`h-3 ${course.color}`}></div>
                  <CardHeader className="pb-4 relative">
                    <div className={`w-16 h-16 ${course.color} rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                      {course.icon}
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {course.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 leading-relaxed">{course.description}</p>
                    <div className="space-y-2">
                      {course.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                          <span className="text-xs text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      onClick={() => window.location.href = `mailto:excellentmohsin@gmail.com?subject=Inquiry about ${course.title} Course`}
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Courses


