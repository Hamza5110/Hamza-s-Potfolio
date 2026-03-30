"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Link as LinkIcon, MessageSquare, Smartphone, Heart, Send, AtSign } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section 
      id="contact"
      className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Animated gradient orbs */}
      <motion.div 
        className="absolute top-20 right-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, 30, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.4, 1],
          y: [0, -40, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div 
        className="absolute top-1/2 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, -20, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      
      {/* Floating icons */}
      <motion.div 
        className="absolute top-32 left-20 text-blue-400/30"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Send className="w-12 h-12" />
      </motion.div>
      <motion.div 
        className="absolute bottom-40 right-20 text-purple-400/30"
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <AtSign className="w-14 h-14" />
      </motion.div>
      <motion.div 
        className="absolute top-1/3 left-10 text-cyan-400/20"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Heart className="w-10 h-10" />
      </motion.div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>
      
      <div className="absolute inset-0 bg-slate-900/50"></div>
      <div className="max-w-4xl mx-auto relative z-10">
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
            <MessageSquare className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-semibold">Let's Connect</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            I'm always interested in hearing about new opportunities and exciting projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <MessageSquare className="w-5 h-5 text-blue-500" />
                  </motion.div>
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: Mail, label: "Email", value: "hmayo957@gmail.com" },
                  { icon: Phone, label: "Phone", value: "+923018427821" },
                  { icon: MapPin, label: "Location", value: "Lahore, Pakistan" }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <item.icon className="w-5 h-5 text-slate-400" />
                    </motion.div>
                    <div>
                      <p className="font-medium text-slate-800">{item.label}</p>
                      <p className="text-slate-600">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <LinkIcon className="w-5 h-5 text-blue-500" />
                  </motion.div>
                  Professional Network
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600 mb-4">
                  Connect with me on LinkedIn for professional networking and opportunities.
                </p>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button asChild className="w-full gap-2">
                    <a 
                      href="https://linkedin.com/in/muhammad-ameer-hamza-55b211279" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <LinkIcon className="w-4 h-4" />
                      Visit LinkedIn Profile
                    </a>
                  </Button>
                </motion.div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-slate-500 mb-3">Available for:</p>
                  <div className="flex flex-wrap gap-2">
                    {["Freance Projects", "Full-time Opportunities", "Consulting"].map((item, idx) => (
                      <motion.span 
                        key={idx}
                        className={`px-3 py-1 rounded-full text-sm ${
                          idx === 0 ? 'bg-blue-100 text-blue-700' :
                          idx === 1 ? 'bg-green-100 text-green-700' :
                          'bg-purple-100 text-purple-700'
                        }`}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-8">
              <motion.h3 
                className="text-2xl font-bold text-white mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Let's Build Something Amazing Together
              </motion.h3>
              <motion.p 
                className="text-slate-300 mb-6 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Whether you have a project in mind or just want to chat about mobile development, 
                I'm always excited to connect with fellow developers and potential clients.
              </motion.p>
              <div className="flex gap-3">
                <motion.div 
                  className="flex-1"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Button asChild className="gap-2 w-full">
                    <a 
                      href="https://wa.me/923018427821" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Smartphone className="w-4 h-4" />
                      WhatsApp
                    </a>
                  </Button>
                </motion.div>
                <motion.div 
                  className="flex-1"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Button asChild variant="outline" className="gap-2 w-full">
                    <a 
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=hmayo957@gmail.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <Mail className="w-4 h-4" />
                      Gmail
                    </a>
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
