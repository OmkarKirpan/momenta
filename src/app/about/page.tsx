import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';

export default function AboutPage() {
  const authorImage = PlaceHolderImages.find(p => p.id === 'author-portrait');

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h1 className="font-headline text-5xl md:text-6xl">About The Artist</h1>
          <p className="mt-4 text-lg text-muted-foreground">The story behind the lens.</p>
        </div>
        
        <Card className="overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
                <div className="md:col-span-2 relative min-h-[400px] md:min-h-0">
                    {authorImage && (
                    <Image
                        src={authorImage.imageUrl}
                        alt={authorImage.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 40vw"
                        data-ai-hint={authorImage.imageHint}
                    />
                    )}
                </div>
                <div className="md:col-span-3 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                    <h2 className="font-headline text-3xl md:text-4xl mb-6">Alex Doe</h2>
                    <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
                        <p>
                        From a young age, I was captivated by the power of a single image to tell a complex story. My journey into photography started not with a camera, but with a fascination for the interplay of light, shadow, and emotion in the world around me.
                        </p>
                        <p>
                        PixelPro Folio is the culmination of over a decade of dedication to this craft. It's more than just a collection of pictures; it's a visual diary of my explorations, my encounters, and my perspective on the beauty that often goes unnoticed. My work aims to find the extraordinary in the ordinary, whether in the sprawling chaos of a cityscape or the quiet solitude of nature.
                        </p>
                        <p>
                        I believe that every photograph is a conversation. I invite you to browse my collections and start a dialogue with the moments I've been privileged to capture. Thank you for joining me on this visual journey.
                        </p>
                    </div>
                </div>
            </div>
        </Card>
      </div>
    </div>
  );
}
