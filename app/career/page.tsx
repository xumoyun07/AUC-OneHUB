import type { Metadata } from "next";
import { CareerView } from "@/src/views/LeadershipAndAboutView";

export const metadata: Metadata = {
  title: "Careers at ALFA",
  description:
    "Academic and administrative career opportunities at ALFA University College.",
};

export default function CareerPage() {
  return <CareerView />;
}
