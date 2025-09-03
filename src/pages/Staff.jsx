import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card.jsx'

function Staff() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-16">
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-100 to-red-100 rounded-full blur-3xl opacity-50"></div>
        <div className="container mx-auto px-4 relative">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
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
            animate="animate"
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
    </div>
  )
}

export default Staff


