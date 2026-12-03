"use client";

import React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

import { Img } from "@/components/general/BaseComponents";
import { Dialog, DialogOverlay, DialogPortal } from "@/components/ui/dialog";

export interface ProductLightboxModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  images: string[];
  initialIndex?: number;
  altTitle: string;
}

const MIN_ZOOM = 100;
const MAX_ZOOM = 300;
const ZOOM_STEP = 25;

export const ProductLightboxModal: React.FC<ProductLightboxModalProps> = ({
  open,
  onOpenChange,
  images,
  initialIndex = 0,
  altTitle,
}) => {
  const safeImages = images.length > 0 ? images : ["/assets/favicon.svg"];
  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);
  const [zoom, setZoom] = React.useState(MIN_ZOOM);

  React.useEffect(() => {
    if (open) {
      const clamped = Math.min(
        Math.max(0, initialIndex),
        safeImages.length - 1
      );
      setCurrentIndex(clamped);
      setZoom(MIN_ZOOM);
    }
  }, [open, initialIndex, safeImages.length]);

  const handlePrev = React.useCallback(() => {
    if (safeImages.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  }, [safeImages.length]);

  const handleNext = React.useCallback(() => {
    if (safeImages.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % safeImages.length);
  }, [safeImages.length]);

  const handleZoomIn = React.useCallback(() => {
    setZoom((prev) => Math.min(MAX_ZOOM, prev + ZOOM_STEP));
  }, []);

  const handleZoomOut = React.useCallback(() => {
    setZoom((prev) => Math.max(MIN_ZOOM, prev - ZOOM_STEP));
  }, []);

  const handleFit = React.useCallback(() => {
    setZoom(MIN_ZOOM);
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === "-") {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === "0") {
        e.preventDefault();
        handleFit();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, handlePrev, handleNext, handleZoomIn, handleZoomOut, handleFit]);

  const activeSrc = safeImages[currentIndex] ?? safeImages[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed top-[50%] left-[50%] z-50 w-[min(920px,calc(100%-2rem))] translate-x-[-50%] translate-y-[-50%] rounded-[6px] bg-cream text-ink border border-border-cream p-5 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto focus:outline-hidden"
        >
          <div className="mb-2">
            <DialogPrimitive.Close
              aria-label="Close closer look"
              className="w-7 h-7 rounded-[3px] border border-border-strong bg-white/80 hover:bg-white text-ink text-xs font-medium inline-flex items-center justify-center cursor-pointer transition-colors"
            >
              ×
            </DialogPrimitive.Close>
          </div>

          <DialogPrimitive.Title className="text-2xl sm:text-4xl font-bold tracking-tight text-ink mb-4">
            A closer look
          </DialogPrimitive.Title>

          {/* Controls Toolbar */}
          <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous photo"
                disabled={safeImages.length <= 1}
                onClick={handlePrev}
                className="w-10 h-9 rounded-[3px] border border-border-cream bg-white/80 hover:bg-white text-ink text-sm inline-flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next photo"
                disabled={safeImages.length <= 1}
                onClick={handleNext}
                className="w-10 h-9 rounded-[3px] border border-border-cream bg-white/80 hover:bg-white text-ink text-sm inline-flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                →
              </button>
            </div>

            <div className="font-mono text-xs text-ink">
              {currentIndex + 1} / {safeImages.length} · {zoom}%
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= MIN_ZOOM}
                onClick={handleZoomOut}
                className="w-9 h-9 rounded-[3px] border border-border-cream bg-white/80 hover:bg-white text-ink text-sm font-medium inline-flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                -
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                disabled={zoom >= MAX_ZOOM}
                onClick={handleZoomIn}
                className="w-9 h-9 rounded-[3px] border border-border-cream bg-white/80 hover:bg-white text-ink text-sm font-medium inline-flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                +
              </button>
              <button
                type="button"
                onClick={handleFit}
                className="h-9 px-3 rounded-[3px] border border-border-cream bg-white/80 hover:bg-white text-ink text-xs font-semibold inline-flex items-center justify-center cursor-pointer transition-colors"
              >
                Fit
              </button>
            </div>
          </div>

          {/* Scrollable Zoom Viewport */}
          <div className="bg-[#eff3e8] border border-border-subtle rounded-[3px] h-[340px] sm:h-[440px] overflow-auto">
            <div
              className="flex items-center justify-center p-4 transition-[width,height] duration-150"
              style={{
                width: `${zoom}%`,
                height: `${zoom}%`,
                minWidth: "100%",
                minHeight: "100%",
              }}
            >
              <Img
                src={activeSrc}
                alt={`${altTitle} — view ${currentIndex + 1}`}
                className="max-w-full max-h-full w-full h-full object-contain select-none"
              />
            </div>
          </div>

          <p className="text-[11px] text-olive mt-3">The details, up close.</p>
          <p className="text-[11px] text-olive mt-1">
            Use + to look closer, then scroll to explore. Arrow keys change photos.
          </p>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
};

export default ProductLightboxModal;
