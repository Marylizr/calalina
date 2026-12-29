import { createElement, type ReactNode } from "react";
import Script from "next/script";
import "./store-motion.css";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return <>{createElement("calalina-motion", {}, children)}
    <Script src="/scripts/store-motion.js" strategy="afterInteractive" />
  </>;
}
