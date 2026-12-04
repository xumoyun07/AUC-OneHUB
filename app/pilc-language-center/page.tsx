import type { Metadata } from "next";
import { PilcView } from "@/src/views/CampusAndSdgViews";

export const metadata: Metadata = {
  title: "PILC Language Center",
  description:
    "Professional International Language Centre (PILC) at ALFA University College — intensive English and university preparatory courses.",
};

export default function PilcPage() {
  return <PilcView />;
}
