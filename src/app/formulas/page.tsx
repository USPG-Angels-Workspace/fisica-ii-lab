import type { Metadata } from "next";
import { HojaFormulas } from "@/components/HojaFormulas";

export const metadata: Metadata = { title: "Hoja de fórmulas · Entiende Física" };

export default function Page() {
  return <HojaFormulas />;
}
