"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Briefcase, Rocket, Target, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Mobile Application Developer",
    company: "SoftSolutions",
    period: "08/2024 - Present",
    location: "Lahore",
    achievements: [
      "Develop and maintain high-performance, user-centric mobile applications using Flutter and Dart",
      "Engineer robust state management solutions using GetX to ensure application stability and scalability",
      "Design and integrate complex features with RESTful APIs to deliver dynamic content and functionality"
    ]
  },
  {
    title: "Mobile Application Developer",
    company: "Southville Solutions",
    period: "08/2024 - 11/2024",
    location: "Lahore",
    achievements: [
      "Implemented Figma Design into Mobile Application",
      "Assisted in debugging and troubleshooting issues to enhance application performance",
      "Practice in code review"
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      {/* Abstract shapes */}
      <motion.div 
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, 20, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-cyan-100/50 to-blue-100/50 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          y: [0, -30, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      
      {/* Floating icons */}
      <motion.div 
        className="absolute top-20 right-20 text-blue-300/40"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Briefcase className="w-12 h-12" />
      </motion.div>
      <motion.div 
        className="absolute bottom-32 left-20 text-purple-300/40"
        animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Rocket className="w-14 h-14" />
      </motion.div>
      <motion.div 
        className="absolute top-1/2 right-10 text-cyan-300/30"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Target className="w-10 h-10" />
      </motion.div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <TrendingUp className="w-5 h-5 text-blue-500" />
            <span className="text-blue-600 font-semibold">Career Journey</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Work Experience
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Professional journey building mobile applications with Flutter and modern technologies
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-blue-200"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index} 
                className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <Card className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <CardHeader>
                      <div className={`flex items-center gap-2 ${index % 2 === 0 ? 'justify-end' : 'justify-start'} mb-2`}>
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Calendar className="w-4 h-4 text-blue-500" />
                        </motion.div>
                        <span className="text-sm text-slate-500 font-medium">{exp.period}</span>
                      </div>
                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <CardDescription className="text-lg font-medium text-slate-700">
                        {exp.company}
                      </CardDescription>
                      <div className={`flex items-center gap-1 ${index % 2 === 0 ? 'justify-end' : 'justify-start'} mt-1`}>
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span className="text-sm text-slate-500">{exp.location}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, idx) => (
                          <motion.li 
                            key={idx} 
                            className="text-sm text-slate-600 leading-relaxed flex items-start"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                          >
                            <motion.span 
                              className="text-blue-500 mr-2 flex-shrink-0 mt-0.5"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                            >
                              •
                            </motion.span>
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                
                <motion.div 
                  className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-white shadow-lg"
                  whileHover={{ scale: 1.5 }}
                  transition={{ duration: 0.2 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
