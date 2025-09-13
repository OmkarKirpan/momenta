import { GalleryGrid } from '@/components/gallery-grid';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function GalleryPage() {
  const images = PlaceHolderImages.filter(img => !['hero-1', 'author-portrait'].includes(img.id));

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl">Gallery</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          A curated collection of our finest work. Explore the world through our lens.
        </p>
      </div>
      <GalleryGrid images={images} />
    </div>
  );
}
