"use client";

import React from "react"

import { useCallback, useState } from "react";
import { Upload, X, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onImageSelect: (file: File, preview: string) => void;
  onClear: () => void;
  preview: string | null;
  isAnalyzing: boolean;
}

export function ImageUpload({
  onImageSelect,
  onClear,
  preview,
  isAnalyzing,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          onImageSelect(file, reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    [onImageSelect]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          onImageSelect(file, reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
    [onImageSelect]
  );

  if (preview) {
    return (
      <div className="relative w-full aspect-square max-w-md mx-auto rounded-xl overflow-hidden border-2 border-border bg-card shadow-lg">
        <img
          src={preview || "/placeholder.svg"}
          alt="Blood smear preview"
          className="w-full h-full object-cover"
        />
        {!isAnalyzing && (
          <button
            type="button"
            onClick={onClear}
            className="absolute top-3 right-3 p-2 rounded-full bg-foreground/80 text-background hover:bg-foreground transition-colors"
            aria-label="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        {isAnalyzing && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              </div>
              <p className="text-foreground font-medium">Analyzing image...</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <label
      className={cn(
        "relative flex flex-col items-center justify-center w-full aspect-square max-w-md mx-auto rounded-xl border-2 border-dashed cursor-pointer transition-all duration-300",
        isDragging
          ? "border-primary bg-primary/5 scale-[1.02]"
          : "border-border bg-card hover:border-primary/50 hover:bg-muted/50"
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="sr-only"
      />
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        <div
          className={cn(
            "p-4 rounded-full transition-colors",
            isDragging ? "bg-primary/10" : "bg-muted"
          )}
        >
          {isDragging ? (
            <ImageIcon className="w-10 h-10 text-primary" />
          ) : (
            <Upload className="w-10 h-10 text-muted-foreground" />
          )}
        </div>
        <div>
          <p className="text-lg font-semibold text-foreground">
            {isDragging ? "Drop your image here" : "Upload Blood Smear Image"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Drag and drop or click to browse
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          Supports: JPG, PNG, WEBP (Max 10MB)
        </p>
      </div>
    </label>
  );
}
