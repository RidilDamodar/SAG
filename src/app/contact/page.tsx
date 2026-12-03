import React from "react";
import type { Metadata } from "next";
import { ContactConsultation } from "@/components/ContactConsultation";

export const metadata: Metadata = {
  title: "Contact & Engineering Consultation | SAG Engineering",
  description:
    "Submit facade engineering specifications, structural glazing inquiries, or schedule an appointment at SAG Engineering HQ in Kidangoor, Kottayam.",
};

export default function ContactPage() {
  return <ContactConsultation />;
}
