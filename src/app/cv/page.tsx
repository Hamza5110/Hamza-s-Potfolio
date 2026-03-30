"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Link as LinkIcon, Download, Printer, FileDown } from "lucide-react";
import Link from "next/link";
import AutoPrint from "./AutoPrint";

export default function CVPage() {
  const cvRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    if (!cvRef.current) return;
    
    // Dynamically import html2pdf on client side only
    const html2pdf = (await import('html2pdf.js')).default;
    
    const element = cvRef.current;
    const opt = {
      margin: 10,
      filename: 'Muhammad_Ameer_Hamza_CV.pdf',
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to download PDF. Please use Print to PDF instead.');
    }
  };

  return (
    
    <div className="min-h-screen bg-slate-100 py-8 px-4">
      <AutoPrint />
      <br />
      <br />
      {/* Print Actions */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap gap-3 no-print">
        <Button onClick={handlePrint} variant="outline" className="gap-2">
          <Printer className="w-4 h-4" />
          Print
        </Button>
        {/* <Button onClick={handleDownload} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <FileDown className="w-4 h-4" />
          Download PDF
        </Button> */}
        <Button variant="outline" asChild className="gap-2 ml-auto">
          <Link href="/">
            <Download className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </Button>
      </div>

      {/* CV Content */}
      <div ref={cvRef} className="max-w-4xl mx-auto bg-white shadow-lg print:shadow-none">
        {/* Header */}
        <div className="bg-slate-900 text-white p-8">
          <h1 className="text-4xl font-bold mb-2">Muhammad Ameer Hamza</h1>
          <p className="text-xl text-slate-300 mb-4">Mobile Application Developer (Flutter)</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4" /> hmayo957@gmail.com
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4" /> +923018427821
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" /> Lahore, Pakistan
            </span>
            <span className="flex items-center gap-1">
              <LinkIcon className="w-4 h-4" /> linkedin.com/in/muhammad-ameer-hamza-55b211279
            </span>
          </div>
        </div>

        <div className="p-8">
          {/* Professional Summary */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2 mb-4">
              Professional Summary
            </h2>
            <p className="text-slate-700 leading-relaxed">
              A dedicated Flutter developer focused on building scalable, production-ready mobile applications. 
              I excel at leveraging Dart and the GetX framework to create seamless user experiences, 
              integrating robust backend APIs and secure payment gateways like Stripe. Passionate about 
              writing clean, maintainable code and turning innovative ideas into digital reality.
            </p>
          </section>

          {/* Work Experience */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2 mb-4">
              Work Experience
            </h2>
            
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Mobile Application Developer</h3>
                  <p className="text-slate-600 font-medium">SoftSolutions - Lahore</p>
                </div>
                <span className="text-slate-500 text-sm">08/2024 - Present</span>
              </div>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Develop and maintain high-performance, user-centric mobile applications using Flutter and Dart</li>
                <li>Engineer robust state management solutions using GetX to ensure application stability and scalability</li>
                <li>Design and integrate complex features with RESTful APIs to deliver dynamic content and functionality</li>
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Mobile Application Developer</h3>
                  <p className="text-slate-600 font-medium">Southville Solutions - Lahore</p>
                </div>
                <span className="text-slate-500 text-sm">08/2024 - 11/2024</span>
              </div>
              <ul className="list-disc list-inside text-slate-700 space-y-1 ml-4">
                <li>Implemented Figma Design into Mobile Application</li>
                <li>Assisted in debugging and troubleshooting issues to enhance application performance</li>
                <li>Practice in code review</li>
              </ul>
            </div>
          </section>

          {/* Skills */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2 mb-4">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Programming Languages</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Dart</Badge>
                  <Badge variant="secondary">JavaScript</Badge>
                  <Badge variant="secondary">HTML5</Badge>
                  <Badge variant="secondary">CSS3</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Frameworks & Libraries</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Flutter</Badge>
                  <Badge variant="secondary">GetX</Badge>
                  <Badge variant="secondary">Provider</Badge>
                  <Badge variant="secondary">MVC Architecture</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">API Integration</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">RESTful API</Badge>
                  <Badge variant="secondary">JSON</Badge>
                  <Badge variant="secondary">Firebase</Badge>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Payment Integration</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Stripe Integration</Badge>
                  <Badge variant="secondary">Custom Payment Gateway</Badge>
                </div>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2 mb-4">
              Featured Projects
            </h2>
            
            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900">UmrahOne (Published)</h3>
                <Badge>Google Play Store</Badge>
              </div>
              <p className="text-slate-700 mb-2">
                Leading full-stack development of comprehensive Umrah travel management application using Flutter and GetX. 
                Architected modular system for custom packages and secure payment processing.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Tech:</strong> Flutter, Dart, GetX, REST API, Payment Gateway Integration
              </p>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900">Trips.pk (Published)</h3>
                <Badge>Google Play Store</Badge>
              </div>
              <p className="text-slate-700 mb-2">
                Developed full-featured travel application for flight bookings, hotel reservations, and visa applications. 
                Engineered state management with GetX following MVC architecture.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Tech:</strong> Flutter, Dart, GetX, MVC, REST API, Payment Integration
              </p>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-900">Past Paper - ilumkiduniya (Published)</h3>
                <Badge>Google Play Store</Badge>
              </div>
              <p className="text-slate-700 mb-2">
                Designed user-friendly Android app for accessing and downloading past examination papers. 
                Implemented dynamic filtering system and local download manager.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Tech:</strong> Flutter, Dart, GetX, MVC, File System Management
              </p>
            </div>
          </section>

          {/* Achievements */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2 mb-4">
              Achievements
            </h2>
            <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
              <li>
                <strong>Deployment Success:</strong> Published 3 full-featured applications on Google Play Store 
                (Trips.pk, Past Paper - ilumkiduniya, UmrahOne), demonstrating complete development lifecycle expertise
              </li>
              <li>
                <strong>Payment Gateway Expert:</strong> Engineered secure payment integration systems for multiple projects 
                (Jobden, Trips.pk, UmrahOne) via Stripe and custom backend gateways
              </li>
            </ul>
          </section>

          {/* Education */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2 mb-4">
              Education
            </h2>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold text-slate-900">BS Computer Science</h3>
                <p className="text-slate-600">Bahria University, Lahore Campus</p>
              </div>
              <span className="text-slate-500 text-sm">09/2020 - 07/2024</span>
            </div>
          </section>

          {/* Languages */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2 mb-4">
              Languages
            </h2>
            <div className="flex gap-8">
              <div>
                <span className="font-semibold text-slate-900">English</span>
                <span className="text-slate-600 ml-2">- Full Professional Proficiency</span>
              </div>
              <div>
                <span className="font-semibold text-slate-900">Urdu</span>
                <span className="text-slate-600 ml-2">- Full Professional Proficiency</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
