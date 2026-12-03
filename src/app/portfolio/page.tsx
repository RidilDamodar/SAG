import React from "react";
import type { Metadata } from "next";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";

export const metadata: Metadata = {
  title: "Portfolio & Technical Specifications | SAG Engineering",
  description:
    "Explore SAG Engineering landmark commercial, residential, and bespoke architectural glazing projects with full structural specification sheets.",
};

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const params = await searchParams;
  return <PortfolioShowcase initialProjectId={params.project} />;
}
