import type { Metadata } from "next";
import { SchoolsIndexView } from "@/src/views/SchoolsView";

export const metadata: Metadata = {
  title: "Schools & Faculties",
  description:
    "Discover the 8 specialised schools and faculties at ALFA University College.",
};

export default function SchoolsPage() {
  return <SchoolsIndexView />;
}
