"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Link as LinkIcon, Download, Code2, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const handleDownloadCV = () => {
    // Open CV page in new tab and trigger print
    const cvWindow = window.open('/cv?download=true', '_blank');
    if (cvWindow) {
      cvWindow.focus();
    }
  };

  return (
    <section 
      id="home"
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-16"
    >
      {/* Animated gradient orbs */}
      <motion.div 
        className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl"
        animate={{ 
          rotate: 360
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Floating icons */}
      <motion.div 
        className="absolute top-1/4 left-10 text-blue-400/30"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Code2 className="w-16 h-16" />
      </motion.div>
      <motion.div 
        className="absolute bottom-1/4 right-10 text-purple-400/30"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Zap className="w-20 h-20" />
      </motion.div>
      <motion.div 
        className="absolute top-1/3 right-20 text-cyan-400/20"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <Sparkles className="w-12 h-12" />
      </motion.div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Badge className="mb-4 text-sm bg-blue-500/20 text-blue-300 border-blue-500/30">
              <Sparkles className="w-3 h-3 mr-1" />
              Mobile Application Developer
            </Badge>
          </motion.div>
          <motion.h1 
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Muhammad Ameer Hamza
          </motion.h1>
          <motion.p 
            className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            A dedicated Flutter developer focused on building scalable, production-ready mobile applications. 
            I excel at leveraging Dart and the GetX framework to create seamless user experiences, 
            integrating robust backend APIs and secure payment gateways like Stripe.
          </motion.p>
        </motion.div>

        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Button size="lg" className="gap-2" asChild>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=hmayo957@gmail.com" target="_blank" rel="noopener noreferrer">
              <Mail className="w-4 h-4" />
              hmayo957@gmail.com
            </a>
          </Button>
          <Button size="lg" variant="outline" className="gap-2">
            <Phone className="w-4 h-4" />
            +923018427821
          </Button>
          <Button size="lg" variant="outline" className="gap-2">
            <MapPin className="w-4 h-4" />
            Lahore, Pakistan
          </Button>
        </motion.div>

        <motion.div 
          className="flex justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button variant="outline" size="lg" className="gap-2" asChild>
            <a href="https://linkedin.com/in/muhammad-ameer-hamza-55b211279" target="_blank" rel="noopener noreferrer">
              <LinkIcon className="w-5 h-5" />
              LinkedIn
            </a>
          </Button>
          <Button size="lg" className="gap-2" onClick={handleDownloadCV}>
            <Download className="w-5 h-5" />
            Download CV
          </Button>
        </motion.div>

        <motion.div 
          className="mt-16 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {["Flutter", "Dart", "GetX", "REST API", "Stripe Integration", "Firebase", "Git", "GitHub"].map((skill, idx) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.8 + idx * 0.1 }}
            >
              <Badge className="bg-white/10 text-white border-white/20 hover:bg-white/20 cursor-default">
                {skill}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
