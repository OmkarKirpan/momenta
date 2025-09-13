import { FocusCards } from "@/components/ui/focus-cards";

export default function FocusCardsDemo() {
  const cards = [
    {
      title: "City Lights",
      src: "https://images.unsplash.com/photo-1504326008149-71dbc00aa3ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8Y2l0eSUyMG5pZ2h0fGVufDB8fHx8MTc1NzY4ODEwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "city night",
    },
    {
      title: "Mountain Majesty",
      src: "https://images.unsplash.com/photo-1478088913771-e3a36f50bb63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwwfHx8fDE3NTc3ODA5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "mountain landscape",
    },
    {
      title: "Coastal Serenity",
      src: "https://images.unsplash.com/photo-1518022525094-218670c9b745?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxiZWFjaCUyMHN1bnNldHxlbnwwfHx8fDE3NTc3ODA5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "beach sunset",
    },
    {
      title: "Desert Dunes",
      src: "https://images.unsplash.com/photo-1585402210468-66f32841af08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8ZGVzZXJ0JTIwc2FuZHxlbnwwfHx8fDE3NTc3ODA5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "desert sand",
    },
    {
      title: "Forest Path",
      src: "https://images.unsplash.com/photo-1579551049826-7c13b6bc241c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8Zm9yZXN0JTIwcGF0aHxlbnwwfHx8fDE3NTc3ODA5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "forest path",
    },
    {
      title: "Architectural Lines",
      src: "https://images.unsplash.com/photo-1614595737683-1740e41bfaac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmV8ZW58MHx8fHwxNzU3NzgwOTI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      dataAiHint: "modern architecture",
    },
  ];

  return <FocusCards cards={cards} />;
}
