"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Palette, Globe, CreditCard, Wrench, Layers, Cpu, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Dart", "JavaScript", "HTML5", "CSS3"],
    icon: Code2,
    color: "blue"
  },
  {
    title: "Frameworks & Libraries",
    skills: ["Flutter", "GetX", "Provider", "MVC Architecture"],
    icon: Layers,
    color: "purple"
  },
  {
    title: "API Integration",
    skills: ["RESTful API Integration", "JSON", "Firebase"],
    icon: Globe,
    color: "cyan"
  },
  {
    title: "Payment Integration",
    skills: ["Stripe Integration", "Custom Payment Gateway Integration"],
    icon: CreditCard,
    color: "green"
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Figma (UI Implementation)"],
    icon: Wrench,
    color: "orange"
  },
  {
    title: "Design & Architecture",
    skills: ["Responsive UI Design", "Scalable Code Structures"],
    icon: Palette,
    color: "pink"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
      {/* Dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle, #1e293b 1px, transparent 1px)`,
        backgroundSize: '24px 24px'
      }}></div>
      
      {/* Animated gradient orbs */}
      <motion.div 
        className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-blue-400/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, 50, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-0 w-[250px] h-[250px] bg-purple-400/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.4, 1],
          y: [0, -40, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />
      
      {/* Floating icons */}
      <motion.div 
        className="absolute top-20 left-20 text-blue-400/30"
        animate={{ y: [0, -20, 0], rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Cpu className="w-14 h-14" />
      </motion.div>
      <motion.div 
        className="absolute bottom-20 right-20 text-purple-400/30"
        animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Sparkles className="w-16 h-16" />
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
            <Cpu className="w-5 h-5 text-blue-500" />
            <span className="text-blue-600 font-semibold">Tech Stack</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Technical Skills
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Comprehensive expertise in mobile development technologies and tools
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const colorClasses: { [key: string]: string } = {
              blue: "bg-blue-50 text-blue-600 border-blue-200",
              purple: "bg-purple-50 text-purple-600 border-purple-200",
              cyan: "bg-cyan-50 text-cyan-600 border-cyan-200",
              green: "bg-green-50 text-green-600 border-green-200",
              orange: "bg-orange-50 text-orange-600 border-orange-200",
              pink: "bg-pink-50 text-pink-600 border-pink-200"
            };
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-blue-300">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${colorClasses[category.color]} flex items-center justify-center mb-3`}>
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>
                    </div>
                    <CardTitle className="text-lg text-slate-800">
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Badge 
                            variant="secondary"
                            className="text-sm hover:bg-blue-100 hover:text-blue-700 transition-colors"
                          >
                            {skill}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
