"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Play, Smartphone, Star, Folder, Award, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "UmrahOne",
    status: "Published",
    description: "Leading the full-stack development of a comprehensive Umrah travel management application using Flutter and GetX. Architected a modular system for building custom packages (Visa, Flights, Hotels, Transport, Add-ons) and individual service bookings.",
    tech: ["Flutter", "Dart", "GetX", "REST API", "Payment Gateway Integration"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.softsolutions.umrahOne&pcampaignid=web_share",
    features: [
      "Custom package builder for Umrah services",
      "Secure payment processing via backend integration",
      "Modular architecture for scalability"
    ]
  },
  {
    title: "Trips.pk",
    status: "Published",
    description: "Developed and published a full-featured travel application on the Google Play Store for flight bookings, hotel reservations, and visa applications. Engineered state management with GetX following the MVC architecture for clean, maintainable code.",
    tech: ["Flutter", "Dart", "GetX", "MVC", "REST API", "Payment Integration"],
    playStoreLink: "https://play.google.com/store/apps/details?id=app.trips.pk&pcampaignid=web_share",
    features: [
      "Flight and hotel booking system",
      "Visa application processing",
      "Custom payment gateway integration"
    ]
  },
  {
    title: "Past Paper - ilumkiduniya",
    status: "Published",
    description: "Designed and published a user-friendly Android app allowing students to access and download past examination papers. Implemented a dynamic filtering system and a local download manager for offline access.",
    tech: ["Flutter", "Dart", "GetX", "MVC", "File System Management"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.softsolutions.ilmkidunya.pastpapers&pcampaignid=web_share",
    features: [
      "Dynamic filtering by institute, class, subject, year",
      "Local download manager for offline access",
      "User-friendly search interface"
    ]
  },
  {
    title: "Jobden",
    status: "In Development",
    description: "Developing a cross-platform job marketplace application for Android and iOS. Implemented core features including user authentication, job posting, and profile management with Stripe payment integration.",
    tech: ["Flutter", "Dart", "GetX", "Stripe API", "MVC Architecture"],
    playStoreLink: null,
    features: [
      "User authentication and profile management",
      "Job posting and search functionality",
      "Stripe payment gateway integration"
    ]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white">
      {/* Abstract gradient shapes */}
      <motion.div 
        className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-100/40 to-cyan-100/40 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-purple-100/40 to-pink-100/40 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          y: [0, -30, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />
      
      {/* Floating icons */}
      <motion.div 
        className="absolute top-20 right-20 text-blue-300/40"
        animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Folder className="w-16 h-16" />
      </motion.div>
      <motion.div 
        className="absolute bottom-40 left-20 text-purple-300/40"
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Award className="w-14 h-14" />
      </motion.div>
      <motion.div 
        className="absolute top-1/2 left-10 text-cyan-300/30"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Lightbulb className="w-12 h-12" />
      </motion.div>
      
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }}></div>
      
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
            <Smartphone className="w-5 h-5 text-blue-500" />
            <span className="text-blue-600 font-semibold">Portfolio</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Showcasing published applications and development work with real-world impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <Card className="hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-blue-200 h-full">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <CardTitle className="text-2xl flex items-center gap-2">
                        <Folder className="w-6 h-6 text-blue-500" />
                        {project.title}
                      </CardTitle>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Badge 
                        variant={project.status === "Published" ? "default" : "secondary"}
                        className="text-sm"
                      >
                        {project.status === "Published" && <Star className="w-3 h-3 mr-1 fill-current" />}
                        {project.status}
                      </Badge>
                    </motion.div>
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-500" />
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, idx) => (
                        <motion.li 
                          key={idx} 
                          className="text-sm text-slate-600 flex items-start"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <motion.span 
                            className="text-blue-500 mr-2 flex-shrink-0 mt-0.5"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                          >
                            ✓
                          </motion.span>
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-800 mb-2">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Badge variant="outline" className="text-xs hover:bg-blue-50 hover:border-blue-300 transition-colors">
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    {project.playStoreLink && (
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button asChild className="gap-2">
                          <a 
                            href={project.playStoreLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <Play className="w-4 h-4" />
                            Google Play Store
                          </a>
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-slate-50 rounded-lg p-8 max-w-4xl mx-auto">
            <motion.h3 
              className="text-2xl font-bold text-slate-900 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Achievement Highlights
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ x: 5 }}
              >
                <motion.div 
                  className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Play className="w-4 h-4 text-blue-600" />
                </motion.div>
                <div>
                  <h4 className="font-semibold text-slate-800">Deployment Success</h4>
                  <p className="text-sm text-slate-600">
                    Published 3 full-featured applications on the Google Play Store, demonstrating complete development lifecycle expertise
                  </p>
                </div>
              </motion.div>
              <motion.div 
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ x: 5 }}
              >
                <motion.div 
                  className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <ExternalLink className="w-4 h-4 text-green-600" />
                </motion.div>
                <div>
                  <h4 className="font-semibold text-slate-800">Payment Gateway Expert</h4>
                  <p className="text-sm text-slate-600">
                    Engineered secure payment integration systems for multiple projects via Stripe and custom backend gateways
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
