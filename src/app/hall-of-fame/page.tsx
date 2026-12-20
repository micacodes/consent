import type { Metadata } from "next";
import HallOfFame from "@/components/HallOfFame";

export const metadata: Metadata = {
  title: "Class of 2026 Hall of Fame | THE CONSENT_KE",
  description:
    "Celebrating Excellence. Honouring Legacy. Honoring The Consent_KE Kenyatta University Class of 2026 graduands.",
};

export default function HallOfFamePage() {
  return <HallOfFame />;
}
