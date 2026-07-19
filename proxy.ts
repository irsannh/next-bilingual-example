import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// createMiddleware bertujuan untuk membaca url yang masuk
// kemudian memutuskan locale yang akan dipakai
export default createMiddleware(routing);

// config untuk menentukan apakah createMiddleware akan dijalankan
// berdasarkan matcher yang dibuat
// ?! menandakan matcher itu akan di-exclude
export const config = {
  matcher: ["/", "/(id|en)/:path", "/((?!api|_next|_vercel|.*\\..*).*)"],
};
