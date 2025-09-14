import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export default function AnimatedTestimonialsDemo() {
  const testimonials = [
    {
      quote:
        "The moments captured were beyond our wildest dreams. Every photo tells a beautiful story. We couldn't be happier with the results!",
      name: "Jessica & Mark",
      designation: "Wedding Photography",
      src: "https://images.unsplash.com/photo-1572417937344-9037c9a93247?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3",
      dataAiHint: "happy couple"
    },
    {
      quote:
        "An absolutely professional and enjoyable experience from start to finish. The final portraits are stunning and will be cherished for a lifetime.",
      name: "The Miller Family",
      designation: "Family Portrait Session",
      src: "https://images.unsplash.com/photo-1541316553534-4c54093c045b?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
      dataAiHint: "happy family"
    },
    {
      quote:
        "Creative, patient, and incredibly talented. They have a unique eye for capturing the essence of a moment. Highly recommended!",
      name: "David Chen",
      designation: "Event Photography",
      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3",
      dataAiHint: "male portrait"
    },
    {
      quote:
        "The photos for our new product line were exceptional. They understood our brand vision perfectly and delivered high-quality, impactful images.",
      name: "Sophie Turner",
      designation: "Marketing Director, Aura Beauty",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
      dataAiHint: "female portrait"
    },
    {
      quote:
        "Working with them was a dream. They made me feel completely at ease and the resulting headshots have been a huge boost for my professional profile.",
      name: "Alex Thompson",
      designation: "Corporate Headshots",
      src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3",
      dataAiHint: "professional headshot"
    },
  ];
  return <AnimatedTestimonials testimonials={testimonials} autoplay />;
}
