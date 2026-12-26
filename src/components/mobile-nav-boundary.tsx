"use client";

import { usePathname } from "next/navigation";
import { MobileNav } from "./mobile-nav";

export function MobileNavBoundary() {
  const pathname = usePathname();
  return <MobileNav key={pathname} />;
}