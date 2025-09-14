'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { projects } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import FocusCardsDemo from '@/components/focus-cards-demo';
import AnimatedTestimonialsDemo from '@/components/animated-testimonials-demo';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');
  const featuredProjects = projects.slice(0, 3);

  const getImage = (id: string): ImagePlaceholder | undefined => {
    return PlaceHolderImages.find(p => p.id === id);
  }
  
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col">
      <section className="relative h-[80vh] w-full flex items-center justify-center text-center text-white overflow-hidden">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <motion.div 
          className="relative z-10 flex flex-col items-center max-w-4xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tight text-balance">
            The Momenta Photography
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl text-balance">
            Capturing the world's beauty, one frame at a time. A professional portfolio showcasing moments frozen in time.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/80 text-accent-foreground">
            <Link href="/gallery">
              Explore Gallery
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-headline text-4xl md:text-5xl">Featured Projects</h2>
            <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
              A glimpse into our curated collections, each telling a unique story.
            </p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
          >
            {featuredProjects.map((project) => {
              const coverImage = getImage(project.coverImageId);
              return (
                <motion.div key={project.slug} variants={cardVariants}>
                  <Link href={`/projects/${project.slug}`}>
                    <Card className="overflow-hidden group transition-shadow duration-300 ease-in-out hover:shadow-2xl">
                      <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                        <CardContent className="p-0">
                          <div className="relative h-64 w-full">
                            {coverImage && (
                              <Image
                                src={coverImage.imageUrl}
                                alt={coverImage.description}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                data-ai-hint={coverImage.imageHint}
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-0 left-0 p-4">
                              <h3 className="font-headline text-2xl text-white">{project.title}</h3>
                            </div>
                          </div>
                        </CardContent>
                      </motion.div>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
           <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/projects">View All Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="py-12">
        <div className="container mx-auto">
            <Separator />
        </div>
      </div>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-headline text-4xl md:text-5xl">More to Explore</h2>
            <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
              Hover over the cards to see the magic.
            </p>
          </motion.div>
          <FocusCardsDemo />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-headline text-4xl md:text-5xl">What Our Clients Say</h2>
            <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
              Kind words from happy clients.
            </p>
          </motion.div>
          <AnimatedTestimonialsDemo />
        </div>
      </section>

    </div>
  );
}
