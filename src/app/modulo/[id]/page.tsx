import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModuloView } from "@/components/ModuloView";
import { MODULOS, ORDEN } from "@/content/modulos";
import type { ModuloId } from "@/domain/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return ORDEN.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/modulo/[id]">): Promise<Metadata> {
  const { id } = await params;
  const m = MODULOS[id as ModuloId];
  return m ? { title: `${m.titulo} · Entiende Física`, description: m.resumen } : {};
}

export default async function Page({ params }: PageProps<"/modulo/[id]">) {
  const { id } = await params;
  if (!(id in MODULOS)) notFound();
  return <ModuloView id={id as ModuloId} />;
}
