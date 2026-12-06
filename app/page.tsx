import { cookies } from "next/headers";
import "./calibre.css";
import { CalibreHome } from "@/components/calibre/CalibreHome";
import { DEFAULT_LOCALE, LOCALE_COOKIE, normalizeLocale } from "@/lib/locale";

export default async function HomePage() {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale = normalizeLocale(cookieValue) || DEFAULT_LOCALE;

  return <CalibreHome initialLocale={locale} />;
}
