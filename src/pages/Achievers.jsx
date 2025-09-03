import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'

function Achievers() {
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
              Our Achievers
            </h2>
            <p className="text-xl text-gray-600">Celebrating the success of our outstanding students</p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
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
    </div>
  )
}

export default Achievers


