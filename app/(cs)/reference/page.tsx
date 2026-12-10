import type { Metadata } from "next";
import Content from "./Content";
import { languageAlternates } from "@/lib/localization";

export const metadata: Metadata = {
  title: "Reference: tetovačky s logem pro firmy",
  description:
    "Reálné zakázky pro got2b, MOREAU AGRI, NaZemi nebo Ekocentrum Vydra. Fotky hotových tetovaček, přebalů a tiskovin na míru.",
  alternates: {
    canonical: "/reference",
    languages: languageAlternates("/reference"),
  },
  openGraph: {
    title: "Reference: tetovačky s logem pro firmy | Make the Moment",
    description:
      "Reálné zakázky pro got2b, MOREAU AGRI, NaZemi nebo Ekocentrum Vydra. Fotky hotových tetovaček, přebalů a tiskovin na míru.",
    url: "/reference",
    images: [
      {
        url: "/og-make-the-moment.jpg",
        width: 1200,
        height: 630,
        alt: "Make the Moment, dočasné tetovačky a promo materiály na míru",
      },
    ],
  },
};


const referenceBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Domů",
      "item": "https://www.makethemoment.cz/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Reference",
      "item": "https://www.makethemoment.cz/reference"
    }
  ]
};


const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Reference klientů Make the Moment",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Review",
        "reviewBody": "Spolupráce byla od začátku do konce naprosto profesionální – trpělivost při zapracování připomínek, ochota i rychlá komunikace. Spolehlivého partnera pro zakázková dočasná tetování můžeme s čistým svědomím doporučit.",
        "author": {
          "@type": "Person",
          "name": "Mgr. Alena Dolinová"
        },
        "itemReviewed": {
          "@id": "https://www.makethemoment.cz/#organizace"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Gepard Express, SE"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Review",
        "reviewBody": "Realizace byla velmi rychlá a tetovačky dorazily už nastříhané – to nám při krátkém termínu výrazně usnadnilo práci. Krásné syté barvy, kvalitní pigment, skvělá aplikace. Rádi si objednáme znovu.",
        "author": {
          "@type": "Person",
          "name": "Mgr. Alena Ryšavá, MBA"
        },
        "itemReviewed": {
          "@id": "https://www.makethemoment.cz/#organizace"
        },
        "publisher": {
          "@type": "Organization",
          "name": "HK Mladí Draci Šumperk"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "Review",
        "reviewBody": "V neuvěřitelně krátkém čase nám báječné ženy z PartySkin.cz připravily a dodaly dočasné tetovačky s obrázky našich stálých obyvatel, které jsou opravdu krásné a skvěle drží!",
        "author": {
          "@type": "Person",
          "name": "Záchranná stanice Vydra Třeboň"
        },
        "itemReviewed": {
          "@id": "https://www.makethemoment.cz/#organizace"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Ekocentrum Vydra"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 4,
      "item": {
        "@type": "Review",
        "reviewBody": "Jsme moc spokojení, rádi využijeme vašich služeb znovu.",
        "author": {
          "@type": "Person",
          "name": "Mgr. Anna Lazorová"
        },
        "itemReviewed": {
          "@id": "https://www.makethemoment.cz/#organizace"
        },
        "publisher": {
          "@type": "Organization",
          "name": "NaZemi"
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 5,
      "item": {
        "@type": "Review",
        "reviewBody": "S PartySkin jsme spolupracovali zatím na jedné z našich akcí a byli jsme maximálně spokojeni. Komunikace byla od začátku super, na zprávy reagovali obratem a ochotně vyšli vstříc všem přáním, která jsme měli my i náš klient. Tetovačky na akci fungovaly výborně a návštěvníci z nich byli nadšení. Rádi PartySkin doporučíme dál.",
        "author": {
          "@type": "Person",
          "name": "Aneta Petrlíková"
        },
        "itemReviewed": {
          "@id": "https://www.makethemoment.cz/#organizace"
        },
        "publisher": {
          "@type": "Organization",
          "name": "EVENT ARENA s.r.o."
        }
      }
    }
  ]
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(referenceBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />
      <Content />
    </>
  );
}
