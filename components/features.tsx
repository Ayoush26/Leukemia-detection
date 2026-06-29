"use client";

import { Zap, Shield, Clock, Brain } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description:
      "Advanced deep learning models trained on thousands of blood smear images for accurate detection.",
  },
  {
    icon: Clock,
    title: "Instant Results",
    description:
      "Get preliminary screening results in seconds, enabling faster clinical decision-making.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "Your medical images are processed securely and never stored on our servers.",
  },
  {
    icon: Zap,
    title: "High Accuracy",
    description:
      "Our model achieves over 95% accuracy in detecting abnormal blood cell morphology.",
  },
];

export function Features() {
  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our cutting-edge AI technology analyzes blood smear images to
            identify potential signs of leukemia with remarkable precision.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-card rounded-xl p-6 border border-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
              <div className="absolute top-4 right-4 text-5xl font-bold text-muted/30">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
