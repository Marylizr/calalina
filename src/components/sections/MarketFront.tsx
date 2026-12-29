import Image from "next/image";
import "./market-front.css";

import { market } from "@/data/market";
import type { Locale } from "@/data/site";
import { getCatalogPath } from "@/lib/products";

import { LatinVideo } from "./LatinVideo";

export function MarketFront({ locale }: { locale: Locale }) {
  const copy = market[locale];
  const latinPath = `/${locale}/rincon-latino`;
  const categories = [
    [copy.categories[0], "fruita", getCatalogPath(locale)],
    [copy.categories[1], "verdures", `/${locale}/${copy.vegetables}`],
    [copy.categories[2], "rebost-venezola", latinPath],
  ];
  return <>
    <section className="market-hero" id="inici">
      <div className="market-scene" aria-hidden="true">
        <picture><source media="(max-width: 600px)" srcSet="/images/portada/fruiter-mobil.webp" />
          <img className="market-still" src="/images/portada/fruiter.webp" alt="" width="1536" height="1024" fetchPriority="high" />
        </picture>
        <div className="berry-cascade">
          {["raspberry", "blueberry", "blueberry", "raspberry", "blueberry", "raspberry", "blueberry"].map((kind, index) => (
            <i key={index} className={`berry ${kind}`} />
          ))}
        </div>
      </div>
      <div className="market-sprigs" aria-hidden="true" />
      <div className="market-hero-copy"><h1>{copy.headline[0]}<br/>{copy.headline[1]}</h1>
      <p>{copy.intro}</p>
      <div className="market-actions"><a className="market-button" href="#botiga">{copy.shop}</a></div></div>
    </section>
    <section className="market-about" id="botiga">
      <Image src="/images/portada/facana.webp" alt={copy.storefront} width={709} height={784}/>
      <div><h2>{copy.about}</h2><p>{copy.story}</p><a href={`/${locale}/consells/fruita-de-temporada-que-mengem-cada-mes`}>{copy.meet}</a></div>
    </section>
    <section className="market-categories" id="seleccio"><h2>{copy.assortment}</h2>
      <div>{categories.map(([label, image, href]) => <a key={image} href={href}><Image src={'/images/portada/'+image+'.webp'} width={268} height={255} alt=""/><h3>{label}</h3><span>{copy.discover}</span></a>)}
      </div>
    </section>
    <section id="raco-llati" className="market-latin"><div><h2>{copy.latin[0]}<br/><em>{copy.latin[1]}</em></h2><p>{copy.latinIntro[0]}<br/>{copy.latinIntro[1]}</p><a className="market-button" href={latinPath}>{copy.explore}</a></div><LatinVideo className="market-products-film" label={copy.categories[2]} /></section>
  </>;
}
