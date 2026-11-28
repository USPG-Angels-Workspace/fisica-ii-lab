"use client";
import { Atom, Check, Cog, House, Mountain, Orbit, Ruler, Scale, Sigma, Timer } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { MODULOS, ORDEN } from "@/content/modulos";
import type { ModuloId } from "@/domain/types";
import { ETAPAS, useProgreso } from "@/store/progreso";
import { useHidratado } from "./Hidratar";

export const ICONOS: Record<ModuloId, ReactNode> = {
  engranajes: <Cog />,
  equilibrio: <Scale />,
  elasticidad: <Ruler />,
  gravitacion: <Mountain />,
  kepler: <Orbit />,
};

export const TITULOS: Record<string, string> = {
  "/": "Inicio",
  "/formulas": "Hoja de fórmulas",
  "/simulacro": "Simulacro del final",
  ...Object.fromEntries(ORDEN.map((m) => [`/modulo/${m}`, MODULOS[m].titulo])),
};

export function AppSidebar() {
  const path = usePathname();
  const hidratado = useHidratado();
  const { modulos, simulacro } = useProgreso();
  const { setOpenMobile } = useSidebar();
  const hechas = ORDEN.reduce((s, m) => s + (modulos[m]?.completadas.length ?? 0), 0);
  const pct = Math.round((hechas / (ORDEN.length * ETAPAS.length)) * 100);

  const enlace = (href: string, titulo: string, icono: ReactNode, extra?: ReactNode) => (
    <SidebarMenuItem key={href}>
      <SidebarMenuButton asChild isActive={path === href} tooltip={titulo}>
        <Link href={href} onClick={() => setOpenMobile(false)}>
          {icono}
          <span>{titulo}</span>
        </Link>
      </SidebarMenuButton>
      {hidratado && extra}
    </SidebarMenuItem>
  );

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/" onClick={() => setOpenMobile(false)}>
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <Atom className="size-4" />
                </div>
                <div className="grid flex-1 text-left leading-tight">
                  <span className="truncate font-semibold">Entiende Física</span>
                  <span className="truncate text-xs text-muted-foreground">Física II · Final</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>{enlace("/", "Inicio", <House />)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Temas (en orden)</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {ORDEN.map((m) => {
                const n = modulos[m]?.completadas.length ?? 0;
                return enlace(
                  `/modulo/${m}`,
                  MODULOS[m].corto,
                  ICONOS[m],
                  <SidebarMenuBadge>{n === ETAPAS.length ? <Check className="size-3.5 text-ok" /> : `${n}/${ETAPAS.length}`}</SidebarMenuBadge>,
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Para el examen</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {enlace("/simulacro", "Simulacro (F·1–F·9)", <Timer />, simulacro ? <SidebarMenuBadge>{`${simulacro.aciertos}/${simulacro.total}`}</SidebarMenuBadge> : null)}
              {enlace("/formulas", "Hoja de fórmulas", <Sigma />)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <div className="space-y-2 rounded-lg border border-sidebar-border bg-background/60 p-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-medium">Avance total</span>
            <Badge variant="secondary">{hidratado ? pct : 0}%</Badge>
          </div>
          <Progress value={hidratado ? pct : 0} />
          <p className="text-muted-foreground">Lleva calculadora y hojas para el procedimiento.</p>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
