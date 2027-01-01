"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS } from "@/lib/tools";

export default function SiteNav() {
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);

  // En el celular el menú se desliza: deja a la vista la calculadora abierta
  useEffect(() => {
    const activo = menu.current?.querySelector<HTMLElement>("[aria-current]");
    if (menu.current && activo) menu.current.scrollLeft = activo.offsetLeft - 16;
  }, [pathname]);

  return (
    <nav className="site-nav" aria-label="Calculadoras">
      <div className="site-nav-inner">
        <Link href="/" className="site-nav-brand">
          Calculadoras Laborales
        </Link>
        <div className="site-nav-links" ref={menu}>
          {TOOLS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="site-nav-link"
              aria-current={pathname === t.href ? "page" : undefined}
            >
              {t.short}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
