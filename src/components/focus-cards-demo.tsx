import { FocusCards } from "@/components/ui/focus-cards";

export default function FocusCardsDemo() {
  const cards = [
    {
      title: "City Lights",
      src: "https://images.unsplash.com/photo-1535332371920-3b954c2415a7?q=80&w=3425&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      dataAiHint: "city night",
    },
    {
      title: "Mountain Majesty",
      src: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      dataAiHint: "mountain landscape",
    },
    {
      title: "Coastal Serenity",
      src: "https://images.unsplash.com/photo-1509358271058-d22cc427d182?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      dataAiHint: "beach sunset",
    },
    {
      title: "Desert Dunes",
      src: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      dataAiHint: "desert sand",
    },
    {
      title: "Forest Path",
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=3271&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      dataAiHint: "forest path",
    },
    {
      title: "Architectural Lines",
      src: "https://images.unsplash.com/photo-1581351639996-3a71b88a1a3a?q=80&w=3270&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      dataAiHint: "modern architecture",
    },
  ];

  return <FocusCards cards={cards} />;
}
