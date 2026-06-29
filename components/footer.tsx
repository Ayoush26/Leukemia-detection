"use client";

import { Microscope, GraduationCap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer id="about" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        {/* Research Project Credit Section */}
        <div className="mb-12 pb-8 border-b border-background/20">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <Image
              src="/logo-dark.png"
              alt="Melbourne Institute of Technology"
              width={120}
              height={48}
              className="h-12 w-auto object-contain"
            />
            <div className="h-12 w-px bg-background/30 hidden md:block" />
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <GraduationCap className="w-5 h-5 text-background/70" />
                <span className="text-sm font-medium text-background/70">Research Project</span>
              </div>
              <p className="text-lg font-semibold text-background">
                Ayoush Moktan Lama
              </p>
              <p className="text-sm text-background/70">
                Student ID: MIT240875 | Melbourne Institute of Technology, Australia
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-background">
                <Microscope className="w-5 h-5 text-foreground" />
              </div>
              <span className="text-xl font-bold">
                Leukemia<span className="text-primary-foreground/70">AI</span>
              </span>
            </Link>
            <p className="text-background/70 text-sm max-w-sm leading-relaxed">
              An AI-driven diagnostic tool for early leukemia detection developed as part of academic research at Melbourne Institute of Technology.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <Link
                  href="#"
                  className="hover:text-background transition-colors"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-background transition-colors"
                >
                  Research Papers
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-background transition-colors"
                >
                  API Access
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <Link
                  href="#"
                  className="hover:text-background transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-background transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-background transition-colors"
                >
                  HIPAA Compliance
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-background/20 text-center text-sm text-background/50">
          <p>
            &copy; {new Date().getFullYear()} LeukemiaAI by Ayoush Moktan Lama (MIT240875). 
            Melbourne Institute of Technology, Australia.
          </p>
          <p className="mt-2">
            For screening purposes only. Not a substitute for professional medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
