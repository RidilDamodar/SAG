import React from "react";
import type { Metadata } from "next";
import { GalleryArchive } from "@/components/GalleryArchive";

export const metadata: Metadata = {
  title: "Gallery & Client Reviews | SAG Engineering",
  description:
    "Architectural field milestones, client handovers, and verified testimonials for SAG Specialized Aluminium Glazing & Steel Engineering.",
};

export default function GalleryPage() {
  return <GalleryArchive />;
}
