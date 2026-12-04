import type { Metadata } from "next";
import { NewsIndexView } from "@/src/views/NewsViews";

export const metadata: Metadata = {
  title: "News, Events & Highlights",
  description:
    "Latest campus news, academic events, SDG initiatives, and international highlights at ALFA University College.",
};

export default function NewsPage() {
  return <NewsIndexView />;
}
