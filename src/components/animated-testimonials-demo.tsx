import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export default function AnimatedTestimonialsDemo() {
  const testimonials = [
    {
      quote:
        "The moments captured were beyond our wildest dreams. Every photo tells a beautiful story. We couldn't be happier with the results!",
      name: "Jessica & Mark",
      designation: "Wedding Photography",
      src: "https://images.unsplash.com/photo-1624646803808-9c5a9de7aa3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxoYXBweSUyMGNvdXBsZXxlbnwwfHx8fDE3NTc4NTc0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "happy couple"
    },
    {
      quote:
        "An absolutely professional and enjoyable experience from start to finish. The final portraits are stunning and will be cherished for a lifetime.",
      name: "The Miller Family",
      designation: "Family Portrait Session",
      src: "https://images.unsplash.com/photo-1694113280467-b742509058d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxoYXBweSUyMGZhbWlseXxlbnwwfHx8fDE3NTc4NTc0Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "happy family"
    },
    {
      quote:
        "Creative, patient, and incredibly talented. They have a unique eye for capturing the essence of a moment. Highly recommended!",
      name: "David Chen",
      designation: "Event Photography",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxtYWxlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzU3ODU3NDM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "male portrait"
    },
    {
      quote:
        "The photos for our new product line were exceptional. They understood our brand vision perfectly and delivered high-quality, impactful images.",
      name: "Sophie Turner",
      designation: "Marketing Director, Aura Beauty",
      src: "https://images.unsplash.com/photo-1524255684952-d7185b509571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NTc4NTc0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "female portrait"
    },
    {
      quote:
        "Working with them was a dream. They made me feel completely at ease and the resulting headshots have been a huge boost for my professional profile.",
      name: "Alex Thompson",
      designation: "Corporate Headshots",
      src: "https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwwfHx8fDE3NTc4NTc0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "professional headshot"
    },
  ];
  return <AnimatedTestimonials testimonials={testimonials} autoplay />;
}
