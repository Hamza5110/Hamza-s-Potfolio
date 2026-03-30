"use client";

import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Link as LinkIcon, GitBranch, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Muhammad Ameer Hamza</h3>
            <p className="text-slate-400 mb-4">
              Flutter Mobile Application Developer specializing in building scalable, 
              production-ready mobile applications with modern technologies.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://linkedin.com/in/muhammad-ameer-hamza-55b211279" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <LinkIcon className="w-5 h-5" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <GitBranch className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#experience" className="text-slate-400 hover:text-white transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#skills" className="text-slate-400 hover:text-white transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-slate-400 hover:text-white transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4" />
                <span>hmayo957@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <Phone className="w-4 h-4" />
                <span>+923038427799</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span>Lahore, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-slate-400 text-sm">
              © 2024 Muhammad Ameer Hamza. All rights reserved.
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              Built with 
              <Heart className="w-4 h-4 text-red-500" />
              using Next.js & TailwindCSS
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-800">
          <div className="flex flex-wrap gap-2 justify-center">
            <Badge variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
              Flutter
            </Badge>
            <Badge variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
              Dart
            </Badge>
            <Badge variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
              GetX
            </Badge>
            <Badge variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
              REST API
            </Badge>
            <Badge variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
              Stripe
            </Badge>
            <Badge variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700">
              Firebase
            </Badge>
          </div>
        </div>
      </div>
    </footer>
  );
}
