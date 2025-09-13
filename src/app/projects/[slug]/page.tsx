import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import { GalleryGrid } from '@/components/gallery-grid';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const projectImages: ImagePlaceholder[] = project.imageIds
    .map(id => PlaceHolderImages.find(p => p.id === id))
    .filter((p): p is ImagePlaceholder => p !== undefined);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-12">
        <Button asChild variant="ghost" className="mb-8">
            <Link href="/projects">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Projects
            </Link>
        </Button>
        <div className="text-center">
            <h1 className="font-headline text-5xl md:text-6xl">{project.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            {project.description}
            </p>
        </div>
      </div>
      <GalleryGrid images={projectImages} />
    </div>
  );
}
