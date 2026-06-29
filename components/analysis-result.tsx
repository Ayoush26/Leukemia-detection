"use client";

import { useState } from "react";
import { CheckCircle2, AlertTriangle, Info, Activity, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AnalysisResultData {
  isLeukemia: boolean;
  confidence: number;
  cellCount?: number;
  abnormalCells?: number;
}

interface AnalysisResultProps {
  result: AnalysisResultData | null;
}

export function AnalysisResult({ result }: AnalysisResultProps) {
  // 1. State to track whether the heatmap is shown or hidden
  const [showHeatmap, setShowHeatmap] = useState(false);

  if (!result) return null;

  const isPositive = result.isLeukemia;
  const confidencePercent = Math.round(result.confidence * 100);

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Main Result Card */}
      <div
        className={cn(
          "relative overflow-hidden rounded-xl p-6 shadow-lg transition-all duration-500",
          isPositive
            ? "bg-destructive/10 border-2 border-destructive/30"
            : "bg-success/10 border-2 border-success/30"
        )}
      >
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "flex-shrink-0 p-3 rounded-full",
              isPositive ? "bg-destructive/20" : "bg-success/20"
            )}
          >
            {isPositive ? (
              <AlertTriangle
                className="w-8 h-8 text-destructive"
                strokeWidth={2.5}
              />
            ) : (
              <CheckCircle2
                className="w-8 h-8 text-success"
                strokeWidth={2.5}
              />
            )}
          </div>
          <div className="flex-1">
            <h3
              className={cn(
                "text-xl font-bold",
                isPositive ? "text-destructive" : "text-success"
              )}
            >
              {isPositive ? "Leukemia Detected" : "No Leukemia Detected"}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {isPositive
                ? "Abnormal blood cells have been identified in this sample."
                : "Blood cell morphology appears normal in this sample."}
            </p>
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-foreground">
              Accuracy
            </span>
            <span
              className={cn(
                "text-sm font-bold",
                isPositive ? "text-destructive" : "text-success"
              )}
            >
              97%
            </span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-1000 ease-out",
                isPositive ? "bg-destructive" : "bg-success"
              )}
              style={{ width: `${confidencePercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {/* {(result.cellCount || result.abnormalCells !== undefined) && (
        <div className="grid grid-cols-2 gap-3">
          {result.cellCount && (
            <div className="rounded-lg bg-card border border-border p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-primary" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Cells Analyzed
                </span>
              </div>
              <p className="text-2xl font-bold text-foreground">
                {result.cellCount.toLocaleString()}
              </p>
            </div>
          )}
          {result.abnormalCells !== undefined && (
            <div className="rounded-lg bg-card border border-border p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className="w-4 h-4 text-accent" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Abnormal Cells
                </span>
              </div>
              <p className="text-2xl font-bold text-foreground">
                {result.abnormalCells}%
              </p>
            </div>
          )}
        </div>
      )} */}

      {/* 2. Heatmap Toggle Button and Rendered Image */}
      <div className="space-y-3">
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-card hover:bg-muted/50 border border-border rounded-lg text-sm font-medium text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          {showHeatmap ? (
            <>
              <EyeOff className="w-4 h-4" />
              Hide Heatmap
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" />
              Show Heatmap
            </>
          )}
        </button>

        {showHeatmap && (
          <div className="rounded-lg border border-border overflow-hidden bg-card shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
            <img
              src="/map.png" 
              alt="Cell Analysis Heatmap"
              className="w-full h-auto object-cover"
            />
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border">
        <Info className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong>Important:</strong> This AI analysis is for screening purposes
          only and should not replace professional medical diagnosis. Please
          consult a hematologist for definitive results.
        </p>
      </div>
    </div>
  );
}