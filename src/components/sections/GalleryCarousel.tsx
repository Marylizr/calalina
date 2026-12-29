import { createElement } from "react";
import Image from "next/image";
import Script from "next/script";
import { market } from "@/data/market";
import type { Locale } from "@/data/site";
import type { PublicGalleryImage } from "@/lib/gallery";

type Props = { locale: Locale; label: string; title: string; items: PublicGalleryImage[] };

export function GalleryCarousel({ locale, title, items }: Props) {
  const active = Math.min(2, items.length - 1);
  const viewer = <>
    <div className="market-stage">
      {items.map((item, index) => {
        const half = Math.floor(items.length / 2);
        const position = (index - active + items.length + half) % items.length - half;
        return <div key={item.id} className="market-slide" data-position={position} aria-hidden={position !== 0}>
          <Image src={item.image} alt={item.alt || item.title} width={480} height={600}
            sizes="(max-width: 650px) 55vw, 320px" draggable={false} />
        </div>;
      })}
    </div>
    {items.length > 1 && <>
      <button className="market-prev" data-step="-1" aria-label={market[locale].previous}>‹</button>
      <button className="market-next" data-step="1" aria-label={market[locale].next}>›</button>
      <div className="market-dots">{items.map((item,i) =>
        <button key={item.id} data-index={i} aria-label={item.title} aria-current={i === active || undefined} />
      )}</div>
    </>}
  </>;
  return <><h2>{title}</h2>
    {createElement("calalina-gallery", {role:"group", "aria-label":title, "data-active":active, tabIndex:0}, viewer)}
    <Script src="/scripts/market-gallery.js" strategy="afterInteractive" />
  </>;
}
