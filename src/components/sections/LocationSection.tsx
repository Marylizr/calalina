import { market } from "@/data/market";
import type { Locale } from "@/data/site";
import { getOpeningHours } from "@/lib/googlePlaces";

type LocationSectionProps = {
  locale: Locale;
  content: {
    label: string;
    title: string;
    storeName: string;
    addressLabel: string;
    address: string;
    scheduleLabel: string;
    schedule: string;
    phoneLabel: string;
    phone: string;
    websiteLabel: string;
    website: string;
    plusCodeLabel: string;
    plusCode: string;
    emailLabel: string;
    email: string;
    services: string;
    mapLabel: string;
    mapUrl: string;
    mapEmbedUrl: string;
    googlePlaceId: string;
    useGoogleHours: boolean;
    googleHoursUpdatedText: string;
    openStatusText: string;
    closedStatusText: string;
    hours: { day: string; time: string }[];
    visitTitle: string;
    visitText: string;
    specialNotice: string;
    cta: string;
    social: string[];
  };
};

export async function LocationSection({ locale, content }: LocationSectionProps) {
  const openingHours = await getOpeningHours({
    locale,
    useGoogleHours: content.useGoogleHours,
    googlePlaceId: content.googlePlaceId,
    manualHours: content.hours,
  });

  const rows = openingHours.weeklyHours;
  return <section id="ubicacio" className="market-location">
    <h2>{content.title}</h2>
    <div className="market-contact">
      <address><h3>{content.storeName}</h3>
        <p><span aria-hidden="true">⌖</span>Passeig de Sant Joan, 195<br/>08037 Barcelona</p>
        <p><span aria-hidden="true">✉</span><a href={`mailto:${content.email}`}>{content.email}</a></p>
        <p><span aria-hidden="true">☎</span><a href={`tel:${content.phone.replaceAll(" ", "")}`}>{content.phone}</a></p>
      </address>
      <div className="market-map">
        <iframe title={content.mapLabel} src={`${content.mapEmbedUrl}&hl=${locale}`} loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" />
        <a href={content.mapUrl} target="_blank" rel="noreferrer">↗　{market[locale].map}</a>
      </div>
      <div className="market-hours"><h3>{content.visitTitle}</h3><dl>{rows.map(row =>
        <div key={row.day}><dt>{row.day}</dt><dd> · {row.time}</dd></div>
      )}</dl><a className="market-button" href={content.mapUrl}>{content.cta} →</a></div>
    </div>
  </section>;
}
