"use client";

import { useState, useCallback } from "react";
import { Header } from "@/components/header";
import { ImageUpload } from "@/components/image-upload";
import {
  AnalysisResult,
  type AnalysisResultData,
} from "@/components/analysis-result";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, ArrowLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function DetectPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResultData | null>(null);

  const handleImageSelect = useCallback((file: File, previewUrl: string) => {
    setSelectedFile(file);
    setPreview(previewUrl);
    setResult(null);
  }, []);

  const handleClear = useCallback(() => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI analysis with a delay
    // In production, this would call your ML model API
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // Simulated result - in production, this would come from your ML model
    const simulatedResult: AnalysisResultData = {
      isLeukemia: Math.random() > 0.5,
      confidence: 0.75 + Math.random() * 0.2,
      cellCount: Math.floor(Math.random() * 5000) + 8000,
      abnormalCells: Math.floor(Math.random() * 30) + 5,
    };

    setResult(simulatedResult);
    setIsAnalyzing(false);
  }, [selectedFile]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            {/* Back Link */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            {/* Page Header */}
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Blood Smear Analysis
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Upload your blood smear microscopy image below to begin the
                AI-powered leukemia detection analysis.
              </p>
            </div>

            {/* Main Analysis Area */}
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Upload Area */}
                <div className="space-y-4">
                  <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                        1
                      </span>
                      Upload Image
                    </h2>
                    <ImageUpload
                      onImageSelect={handleImageSelect}
                      onClear={handleClear}
                      preview={preview}
                      isAnalyzing={isAnalyzing}
                    />
                  </div>

                  {preview && !isAnalyzing && !result && (
                    <Button
                      onClick={handleAnalyze}
                      className="w-full h-14 text-base font-semibold rounded-xl"
                      size="lg"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Analyze Image
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  )}

                  {result && (
                    <Button
                      onClick={handleClear}
                      variant="outline"
                      className="w-full h-14 text-base font-semibold rounded-xl bg-transparent"
                      size="lg"
                    >
                      Analyze Another Image
                    </Button>
                  )}

                  {/* Privacy Notice */}
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 text-sm text-muted-foreground">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0 text-primary mt-0.5" />
                    <p>
                      Your images are processed securely and are never stored on
                      our servers. All analysis happens in real-time and data is
                      deleted immediately after processing.
                    </p>
                  </div>
                </div>

                {/* Results Area */}
                <div className="lg:sticky lg:top-24">
                  <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                        2
                      </span>
                      Analysis Results
                    </h2>

                    {!preview && !result && (
                      <div className="flex flex-col items-center justify-center h-72 rounded-xl border-2 border-dashed border-border bg-muted/30 p-8 text-center">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                          <Sparkles className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          Ready to Analyze
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Upload a blood smear image to start the AI analysis
                        </p>
                      </div>
                    )}

                    {preview && !result && !isAnalyzing && (
                      <div className="flex flex-col items-center justify-center h-72 rounded-xl border-2 border-primary/20 bg-primary/5 p-8 text-center">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                          <ArrowRight className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          Image Ready
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {"Click \"Analyze Image\" to start the AI detection"}
                        </p>
                      </div>
                    )}

                    {isAnalyzing && (
                      <div className="flex flex-col items-center justify-center h-72 rounded-xl border-2 border-primary/20 bg-primary/5 p-8 text-center">
                        <div className="relative w-16 h-16 mb-4">
                          <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                          <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          Analyzing...
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Our AI is examining the blood cell morphology
                        </p>
                      </div>
                    )}

                    {result && <AnalysisResult result={result} />}
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="max-w-3xl mx-auto mt-12 p-6 rounded-xl bg-muted/50 border border-border">
              <p className="text-sm text-muted-foreground text-center leading-relaxed">
                <strong className="text-foreground">Disclaimer:</strong> This
                tool is intended for research and educational purposes only. It
                should not be used as a substitute for professional medical
                diagnosis. Always consult a qualified healthcare provider for
                medical advice and diagnosis.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
