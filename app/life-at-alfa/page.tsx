import type { Metadata } from "next";
import { LifeAtAlfaView } from "@/src/views/CampusAndSdgViews";

export const metadata: Metadata = {
  title: "Life at ALFA",
  description:
    "Explore design studios, IT labs, library, culinary kitchens, and campus life at ALFA University College in Subang Jaya.",
};

export default function LifeAtAlfaPage() {
  return <LifeAtAlfaView />;
}
