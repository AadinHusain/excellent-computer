import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Mail, Phone, MapPin, Award, Users, BookOpen, Star, ChevronRight, GraduationCap, Code, Calculator, Globe, Zap, Target, Eye } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

// Counter component for animated statistics
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0)
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let startTime = null
      const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

function Home() {
  const navigate = useNavigate()
  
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

  const achievers = [
    {
      name: "SANIKA",
      course: "MS OFFICE",
      achievement: "MS OFFICE 1ST RANK",
      gradient: "from-blue-500 to-purple-500"
    },
    {
      name: "Pooja rani",
      course: "MS-OFFICE, D.T.P",
      achievement: "TOPER",
      gradient: "from-purple-500 to-pink-500"
    }
  ]

  const staff = [
    {
      name: "MOHAMMED MOHASIN KHAN",
      position: "DIRECTOR",
      description: "DIRECTOR OF EXCELLENT COMPUTER AND EDUCATION CENTER BESWA",
      gradient: "from-orange-500 to-red-500"
    },
    {
      name: "SANDEEP PATEL",
      position: "TALLY TEACHER",
      description: "TALLY TEACHER",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      name: "AMIT KUMAR",
      position: "Science Teacher",
      description: "Science Teacher",
      gradient: "from-green-500 to-teal-500"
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Enhanced Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center text-white">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Welcome to{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Excellent Computer
              </span>
              <br />& Education Center
            </motion.h2>
            <motion.p 
              className="text-xl mb-8 opacity-90 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Your premier destination for skill development in Beswa, Sikar, Rajasthan. 
              Proud winners of India's Top 100 Institute Award by DITRP.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button 
                size="lg" 
                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <Zap className="w-4 h-4 mr-2" />
                Explore Courses 
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg" 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 backdrop-blur-sm bg-white/10 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Contact Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Stats Section with Glassmorphism */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: Award, number: 100, suffix: "", label: "Institute Award Winner", color: "from-blue-500 to-blue-600" },
              { icon: Users, number: 500, suffix: "+", label: "Students Trained", color: "from-orange-500 to-orange-600" },
              { icon: BookOpen, number: 10, suffix: "+", label: "Professional Courses", color: "from-purple-500 to-purple-600" },
              { icon: Star, number: 95, suffix: "%", label: "Success Rate", color: "from-green-500 to-green-600" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <div className="backdrop-blur-md bg-white/70 p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-4xl font-bold text-gray-900 mb-2">
                    <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                  </h3>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Courses Section */}
      <section id="courses" className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
            whileInView="animate"
            viewport={{ once: true }}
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
                      onClick={() => navigate('/courses')}
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced About Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-50"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent mb-6">
                About Us
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We offer a variety of courses, from Basic Computer to advanced skills like Website Designing, 
                E-Accounting, and Digital Marketing. As proud winners of the India's Top 100 Institute Award by DITRP, 
                we are committed to providing quality education that empowers you for success.
              </p>
              
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="backdrop-blur-sm bg-blue-50/50 p-6 rounded-2xl border border-blue-100"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Target className="w-6 h-6 text-blue-600" />
                    <h3 className="text-xl font-semibold text-gray-900">Our Mission</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Our mission is to be a catalyst for personal and professional growth in the digital age. 
                    We are dedicated to empowering individuals with essential skills, fostering a culture of 
                    continuous learning, and providing high-quality, accessible education.
                  </p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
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
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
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

      {/* Enhanced Achievers Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent mb-4">
              Our Achievers
            </h2>
            <p className="text-xl text-gray-600">Celebrating the success of our outstanding students</p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {achievers.map((achiever, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <Card className="text-center hover:shadow-2xl transition-all duration-500 backdrop-blur-sm bg-white/80 border-0 transform hover:scale-105">
                  <CardHeader>
                    <div className={`w-24 h-24 bg-gradient-to-br ${achiever.gradient} rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:shadow-2xl transition-shadow duration-300`}>
                      <span className="text-3xl font-bold text-white">{achiever.name.charAt(0)}</span>
                    </div>
                    <CardTitle className="text-2xl group-hover:text-blue-600 transition-colors duration-300">{achiever.name}</CardTitle>
                    <CardDescription className="text-blue-600 font-medium text-lg">{achiever.course}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="secondary" className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-4 py-2 text-sm font-medium">
                      🏆 {achiever.achievement}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Staff Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-100 to-red-100 rounded-full blur-3xl opacity-50"></div>
        <div className="container mx-auto px-4 relative">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-orange-600 bg-clip-text text-transparent mb-4">
              Our Experienced Staff
            </h2>
            <p className="text-xl text-gray-600">Meet our dedicated team of professional educators</p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {staff.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <Card className="text-center hover:shadow-2xl transition-all duration-500 backdrop-blur-sm bg-white/80 border-0 transform hover:scale-105">
                  <CardHeader>
                    <div className={`w-28 h-28 bg-gradient-to-br ${member.gradient} rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:shadow-2xl transition-shadow duration-300`}>
                      <span className="text-2xl font-bold text-white">
                        {member.name.split(' ').map(n => n.charAt(0)).join('')}
                      </span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-orange-600 transition-colors duration-300">{member.name}</CardTitle>
                    <CardDescription className="text-orange-600 font-medium text-lg">{member.position}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-white">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl opacity-90">Ready to start your learning journey? Contact us today!</p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: Mail, title: "Email Us", info: "excellentmohsin@gmail.com" },
              { icon: Phone, title: "Call Us", info: "+917597108786" },
              { icon: MapPin, title: "Visit Us", info: "Beswa, Sikar, Rajasthan" }
            ].map((contact, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group"
              >
                <div className="backdrop-blur-md bg-white/10 p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                    <contact.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{contact.title}</h3>
                  <p className="opacity-90">{contact.info}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'mailto:excellentmohsin@gmail.com'}
              className="bg-white text-blue-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-8 py-4 text-lg"
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Us Now
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home


