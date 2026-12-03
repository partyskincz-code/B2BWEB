import type { Metadata } from "next";
import PrilezitostPage, { type Prilezitost } from "@/components/PrilezitostPage";

export const metadata: Metadata = {
  title: "Tetovačky pro dětské herny, kavárny a centra, k prodeji i jako odměna",
  description:
    "Archy tetovaček pro dětské herny, kavárny a rodinná centra. K prodeji u recepce i jako odměna pro děti z kurzů. Bez minimálního odběru, potisk zadní strany v ceně.",
  alternates: { canonical: "/tetovacky-pro-detske-herny" },
  openGraph: {
    title: "Tetovačky pro dětské herny, kavárny a centra | Make the Moment",
    description:
      "Archy tetovaček k prodeji u recepce i jako odměna pro děti z kurzů. Bez minimálního odběru, potisk zadní strany v ceně.",
    url: "/tetovacky-pro-detske-herny",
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

const data: Prilezitost = {
  "tag": "Herny, kavárny a dětská centra",
  "h1": "Tetovačky pro dětské herny, kavárny a centra",
  "perex": "Jeden odběr, dvojí užitek. Archy tetovaček se u vás prodávají na pultu a zároveň slouží jako odměna pro děti z kurzů nebo jako drobnost k narozeninové oslavě. Certifikované, bezpečné pro děti od tří let, bez minimálního odběrového množství.",
  "produkty": [
    {
      "title": "Archy k prodeji u recepce",
      "text": "Hotové motivy i vlastní grafika s vaším logem. Formát A7 a A6 jde na pultu nejlíp, je to cenově dostupná drobnost, kterou rodič koupí bez rozmýšlení."
    },
    {
      "title": "Odměny do kurzů a na oslavy",
      "text": "Tetovačka funguje jako odměna líp než samolepka nebo diplom. Vydrží na kůži několik dní, takže dítě chodí ukazovat, kde ji dostalo."
    },
    {
      "title": "Sezónní edice",
      "text": "Mikuláš, Vánoce, Velikonoce, karneval nebo konec školního roku. Sezónní motivy se prodávají ve vlnách, tak je dobré je objednat s předstihem."
    }
  ],
  "duvody": [
    "Bez minimálního odběrového množství, můžete začít v malém a přiobjednat podle toho, jak se prodává",
    "Potisk zadní strany archu máme v základní ceně, takže tam můžete mít své logo, adresu nebo QR kód",
    "Certifikované materiály, bezpečné pro děti od 3 let",
    "Výdrž 3 až 7 dní, odměna z kurzu vydrží dítěti do víkendu",
    "Cena za arch klesá s rostoucím nákladem, u opakovaných odběrů se to pozná",
    "Celofánový obal je volitelný, neplatíte za něj, když ho nechcete"
  ],
  "foto": {
    "src": "/realizace-detske-prebal-a6.jpg",
    "alt": "Dětské tetovačky formátu A6 v papírovém přebalu, připravené k prodeji"
  },
  "fotoPopis": "Arch A6 v přebalu, na kterém může být vaše logo i adresa. Tohle je ta podoba, ve které se tetovačky prodávají u recepce: rodič vidí motivy, dítě vidí, co dostane.",
  "ceny": [
    {
      "format": "A7 (nejmenší)",
      "cena": "10 až 12 Kč",
      "pozn": "při 100 až 499 arších"
    },
    {
      "format": "A6",
      "cena": "19 až 25 Kč",
      "pozn": "při 100 až 499 arších, od 500 archů 17 až 22 Kč"
    },
    {
      "format": "A5",
      "cena": "32 až 39 Kč",
      "pozn": "při 100 až 499 arších"
    },
    {
      "format": "Samolepky",
      "cena": "od 2 Kč",
      "pozn": "papír A4 za 24,90 Kč, 12 kusů na archu"
    }
  ],
  "faq": [
    {
      "q": "Máte minimální odběrové množství?",
      "a": "Nemáme. Vyrobíme i malou sérii na vyzkoušení a až uvidíte, jak se prodává, přiobjednáte. Cena za arch přitom klesá s rostoucím nákladem, takže se větší odběr vyplatí."
    },
    {
      "q": "Můžeme mít na archu vlastní logo?",
      "a": "Ano, a doporučujeme to. Potisk zadní strany máme v základní ceně, takže se tam vejde logo, adresa, otevírací doba i QR kód na vaše kurzy. Z tetovačky se tím stane i vizitka, kterou si dítě odnese domů."
    },
    {
      "q": "Jsou tetovačky bezpečné pro malé děti?",
      "a": "Ano. Jsou certifikované pro použití dětmi od 3 let a materiály neobsahují škodlivé látky. Sundají se vodou a mýdlem, u odolnějších motivů dětským olejem."
    },
    {
      "q": "Jaký formát se u pultu prodává nejlíp?",
      "a": "A7 a A6. Jsou to cenově dostupné drobnosti, u kterých rodič neřeší, jestli je koupí. A5 dává smysl spíš jako dárek k narozeninové oslavě nebo jako odměna za absolvovaný kurz."
    },
    {
      "q": "Stihnete to do konkrétního termínu?",
      "a": "Napište nám datum, do kdy to potřebujete, a potvrdíme, jestli ho stihneme. U sezónních edic, tedy Mikuláše, Vánoc nebo Velikonoc, se vyplatí ozvat se s předstihem, protože tehdy vyrábíme pro víc klientů najednou."
    }
  ],
  "ctaTitul": "Chcete tetovačky na pult?",
  "ctaText": "Napište nám, kolik dětí k vám chodí a jestli chcete vlastní motivy nebo hotové. Připravíme návrh i kalkulaci do 24 hodin.",
  "souvisejici": [
    {
      "href": "/tetovacky-pro-skoly",
      "label": "Tetovačky pro školy a dětské akce"
    },
    {
      "href": "/velkoobjemova-vyroba-tetovacek",
      "label": "Velkoobjemová výroba"
    },
    {
      "href": "/reference",
      "label": "Reference klientů"
    },
    {
      "href": "/poradna/jak-dlouho-vydrzi-docasne-tetovacky",
      "label": "Jak dlouho tetovačky vydrží"
    },
    {
      "href": "/poradna/jaky-format-tetovacek-zvolit",
      "label": "Jaký formát zvolit"
    },
    {
      "href": "/cenik",
      "label": "Ceník tetovaček"
    },
    {
      "href": "/kontakt",
      "label": "Nezávazná poptávka"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": data.faq.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": f.a
    }
  }))
};

const breadcrumbSchema = {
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
      "name": "Herny, kavárny a dětská centra",
      "item": "https://www.makethemoment.cz/tetovacky-pro-detske-herny"
    }
  ]
};

const sluzbaSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Tetovačky pro dětské herny, kavárny a centra",
  "serviceType": "Výroba promo materiálů na míru",
  "provider": {
    "@id": "https://www.makethemoment.cz/#organizace"
  },
  "description": "Archy dočasných tetovaček pro dětské herny, kavárny a rodinná centra, k prodeji u recepce i jako odměna pro děti z kurzů. Bez minimálního odběru.",
  "areaServed": [
    {
      "@type": "Country",
      "name": "Česko"
    },
    {
      "@type": "Country",
      "name": "Slovensko"
    }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(sluzbaSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PrilezitostPage data={data} />
    </>
  );
}
