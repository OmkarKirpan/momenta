import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ParallaxScroll } from '@/components/ui/parallax-scroll';

export default function GalleryPage() {
  const images = PlaceHolderImages.filter(img => !['hero-1', 'author-portrait'].includes(img.id));
  const imageUrls = images.map(img => img.imageUrl);

  return (
    <div>
      <div className="container mx-auto px-4 pt-16">
        <div className="text-center mb-12">
          <h1 className="font-headline text-5xl md:text-6xl">Gallery</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A curated collection of our finest work. Explore the world through our lens.
          </p>
        </div>
      </div>
      <ParallaxScroll images={imageUrls} />
    </div>
  );
}
