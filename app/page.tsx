"use client";

import { Header } from "@/components/header";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Upload,
  Brain,
  FileCheck,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: Upload,
    title: "Upload Image",
    description: "Upload your blood smear microscopy image in common formats",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "Our AI examines cell morphology and patterns",
  },
  {
    icon: FileCheck,
    title: "Get Results",
    description: "Receive detailed analysis with confidence scores",
  },
];

const benefits = [
  "Non-invasive preliminary screening",
  "Results in under 30 seconds",
  "95%+ detection accuracy",
  "HIPAA compliant processing",
  "No registration required",
  "Free to use for research",
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
                <Sparkles className="w-4 h-4" />
                AI-Powered Medical Diagnostics
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
                Early Leukemia Detection
                <br />
                <span className="text-primary">Powered by AI</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty leading-relaxed">
                Upload a blood smear microscopy image and let our advanced
                artificial intelligence analyze it for potential signs of
                leukemia. Fast, accurate, and confidential.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Button
                  asChild
                  size="lg"
                  className="h-14 px-8 text-base font-semibold rounded-xl"
                >
                  <Link href="/detect">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-14 px-8 text-base font-semibold rounded-xl bg-transparent"
                >
                  <Link href="#how-it-works">Learn More</Link>
                </Button>
              </div>

              {/* Benefits Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works - Steps */}
        <section className="py-20 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Simple 3-Step Process
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Get preliminary screening results in just a few clicks
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 max-w-4xl mx-auto">
              {steps.map((step, index) => (
                <div key={step.title} className="flex items-center gap-4">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative">
                      <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 mb-4">
                        <step.icon className="w-10 h-10 text-primary" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center text-sm">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-[200px]">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="hidden md:block w-8 h-8 text-border flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button
                asChild
                size="lg"
                className="h-12 px-8 text-base font-semibold rounded-xl"
              >
                <Link href="/detect">
                  Start Detection Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <Features />

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="relative max-w-4xl mx-auto bg-primary rounded-3xl p-10 md:p-16 text-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 text-balance relative">
                Ready to Get Started?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto relative">
                Upload your blood smear image now and receive AI-powered
                analysis in seconds.
              </p>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="h-14 px-8 text-base font-semibold rounded-xl relative"
              >
                <Link href="/detect">
                  Upload Blood Smear Image
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
