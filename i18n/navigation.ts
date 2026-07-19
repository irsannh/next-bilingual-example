import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// file ini bertujuan untuk membuat navigasi Link, router, dsb otomatis mengikuti locale.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
