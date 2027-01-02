import type { ReactNode } from "react";
import SiteFooter from "./site-footer";
import SiteNavigation from "./site-navigation";

export default function SubpageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-900">
      <header className="bg-[#102641] text-white">
        <SiteNavigation />
      </header>
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
