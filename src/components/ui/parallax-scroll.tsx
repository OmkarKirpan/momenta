"use client";
import { useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { ImagePlaceholder } from "@/lib/placeholder-images";

export const ParallaxScroll = ({
  images,
  className,
}: {
  images: ImagePlaceholder[];
  className?: string;
}) => {
  const gridRef = useRef<any>(null);
  const { scrollYProgress } = useScroll({
    container: gridRef,
    offset: ["start start", "end start"],
  });

  const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

  const openLightbox = (image: ImagePlaceholder) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const translateFirst = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const translateSecond = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const translateThird = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const third = Math.ceil(images.length / 3);

  const firstPart = images.slice(0, third);
  const secondPart = images.slice(third, 2 * third);
  const thirdPart = images.slice(2 * third);

  return (
    <>
      <div
        className={cn("h-[40rem] items-start overflow-y-auto w-full", className)}
        ref={gridRef}
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start  max-w-5xl mx-auto gap-10 py-40 px-10"
          ref={gridRef}
        >
          <div className="grid gap-10">
            {firstPart.map((el, idx) => (
              <motion.div
                style={{ y: translateFirst }}
                key={"grid-1" + idx}
                onClick={() => openLightbox(el)}
                className="cursor-pointer"
                layoutId={`parallax-card-${el.id}`}
              >
                <Image
                  src={el.imageUrl}
                  className="h-80 w-full object-cover object-left-top rounded-lg gap-10 !m-0 !p-0"
                  height="400"
                  width="400"
                  alt={el.description}
                  data-ai-hint={el.imageHint}
                />
              </motion.div>
            ))}
          </div>
          <div className="grid gap-10">
            {secondPart.map((el, idx) => (
              <motion.div 
                style={{ y: translateSecond }} 
                key={"grid-2" + idx}
                onClick={() => openLightbox(el)}
                className="cursor-pointer"
                layoutId={`parallax-card-${el.id}`}
              >
                <Image
                  src={el.imageUrl}
                  className="h-80 w-full object-cover object-left-top rounded-lg gap-10 !m-0 !p-0"
                  height="400"
                  width="400"
                  alt={el.description}
                  data-ai-hint={el.imageHint}
                />
              </motion.div>
            ))}
          </div>
          <div className="grid gap-10">
            {thirdPart.map((el, idx) => (
              <motion.div 
                style={{ y: translateThird }} 
                key={"grid-3" + idx}
                onClick={() => openLightbox(el)}
                className="cursor-pointer"
                layoutId={`parallax-card-${el.id}`}
              >
                <Image
                  src={el.imageUrl}
                  className="h-80 w-full object-cover object-left-top rounded-lg gap-10 !m-0 !p-0"
                  height="400"
                  width="400"
                  alt={el.description}
                  data-ai-hint={el.imageHint}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {selectedImage && (
          <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && closeLightbox()}>
            <DialogContent className="max-w-5xl w-full p-2 bg-transparent border-none shadow-none">
              <motion.div
                layoutId={`parallax-card-${selectedImage.id}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                  <DialogTitle className="sr-only">{selectedImage.description}</DialogTitle>
                  <div className="relative aspect-video w-full">
                    <Image
                      src={selectedImage.imageUrl}
                      alt={selectedImage.description}
                      fill
                      className="object-contain"
                      data-ai-hint={selectedImage.imageHint}
                    />
                  </div>
              </motion.div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
};
