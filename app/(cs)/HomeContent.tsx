"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Star,
  ChevronRight,
  Building2,
  PartyPopper,
  Heart,
  Music,
  GraduationCap,
  Store,
  Gift,
  Infinity,
  RefreshCw,
  Clock,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import FloatingStars from "@/components/FloatingStars";
import { BUSINESS } from "@/lib/siteConfig";
import { submitInquiry } from "@/lib/inquiry";
import { trackEvent } from "@/lib/analytics";

const UTM_B2C = "?utm_source=makethemoment&utm_medium=referral&utm_campaign=b2c";

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const { t, lang } = useLanguage();
  const href = (path: string) => lang === "cs" ? path : `/${lang}${path}`;
  // Recenze na homepage se posouvají po jedné, šipka reaguje na najetí kurzorem i na klik.
  const [recenzeOd, setRecenzeOd] = useState(0);

  const products = [
    {
      id: "tetovacky",
      title: lang === "cs" ? "Dočasné tetovačky" : lang === "en" ? "Temporary Tattoos" : "Dočasné tetovačky",
      subtitle: lang === "cs" ? "Nalepovací, transfer" : lang === "en" ? "Stick-on transfer" : "Nalepovací, transfer",
      description: lang === "cs"
        ? "Vaše logo, motiv nebo design na kůži zákazníků. Certifikovaná výroba, bezpečné pro děti i dospělé."
        : lang === "en"
        ? "Your logo, motif or design on customers' skin. Certified production, safe for children and adults."
        : "Vaše logo, motív alebo dizajn na koži zákazníkov. Certifikovaná výroba, bezpečné pre deti aj dospelých.",
      price: lang === "en" ? "from €0.30 / pc" : `od ${BUSINESS.pricesCzk.tattoos} Kč / ks`,
      minQty: t("usp.3.title"),
      image: "/detske-tetovacky-archy.jpg",
      href: "/produkty#tetovacky",
    },
    {
      id: "samolepky",
      title: lang === "cs" ? "Samolepky na míru" : lang === "en" ? "Custom Stickers" : "Samolepky na mieru",
      subtitle: lang === "cs" ? "Vlastní tvar & materiál" : lang === "en" ? "Custom shape & material" : "Vlastný tvar & materiál",
      description: lang === "cs"
        ? "Tvarové samolepky pro branding, packaging a merch. Voděodolné, UV odolné materiály."
        : lang === "en"
        ? "Die-cut stickers for branding, packaging and merch. Waterproof, UV-resistant materials."
        : "Tvarové samolepky pre branding, packaging a merch. Vodoodolné, UV odolné materiály.",
      price: lang === "en" ? "from €0.12 / pc" : `od ${BUSINESS.pricesCzk.stickers} Kč / ks`,
      minQty: t("usp.3.title"),
      image: "/realizace-papirovy-prebal.jpg",
      href: "/produkty#samolepky",
    },
    {
      id: "pohlednice",
      title: lang === "cs" ? "Tiskoviny na míru" : lang === "en" ? "Custom Print" : "Tlačoviny na mieru",
      subtitle: lang === "cs" ? "Pohlednice, pozvánky, vizitky" : lang === "en" ? "Postcards, invitations, cards" : "Pohľadnice, pozvánky, vizitky",
      description: lang === "cs"
        ? "Pohlednice, přání, pozvánky i vizitky s vlastním potiskem nebo podle našeho návrhu. Tiskneme už od jednoho kusu."
        : lang === "en"
        ? "Postcards, greeting cards, invitations and business cards with your own artwork or based on our design. We print from a single piece."
        : "Pohľadnice, priania, pozvánky aj vizitky s vlastným potiskom alebo podľa nášho návrhu. Tlačíme už od jedného kusu.",
      price: lang === "en" ? "from €0.32 / pc" : `od ${BUSINESS.pricesCzk.print} Kč / ks`,
      minQty: t("usp.3.title"),
      image: "/realizace-prebal-a5.jpg",
      href: "/produkty#pohlednice",
    },
    {
      id: "pexeso",
      title: lang === "cs" ? "Pexeso na míru" : lang === "en" ? "Custom Memory Game" : "Pexeso na mieru",
      subtitle: lang === "cs" ? "Firemní merch s vašimi fotkami" : lang === "en" ? "Branded merch with your photos" : "Firemný merch s vašimi fotkami",
      description: lang === "cs"
        ? "Vaše produkty, tým nebo značka na kartičkách 6 × 6 cm v krabičce. Dárek, který si lidé nechají a vrací se k němu."
        : lang === "en"
        ? "Your products, team or brand on 6 × 6 cm cards in a box. A gift people keep and come back to."
        : "Vaše produkty, tím alebo značka na kartičkách 6 × 6 cm v krabičke. Darček, ktorý si ľudia nechajú a vracajú sa k nemu.",
      price: lang === "en" ? "from €18.50 / set" : lang === "sk" ? "od 18,50 € / sada" : "od 449 Kč / sada",
      minQty: lang === "cs" ? "Už od 1 sady" : lang === "en" ? "From 1 set" : "Už od 1 sady",
      image: "/pexeso-karticky.jpg",
      href: "/produkty#pexeso",
    },
    {
      id: "kompletni",
      title: lang === "cs" ? "Kompletní řešení" : lang === "en" ? "Complete Solution" : "Kompletné riešenie",
      subtitle: lang === "cs" ? "Na klíč pro váš event" : lang === "en" ? "Turnkey for your event" : "Na kľúč pre váš event",
      description: lang === "cs"
        ? "Balíčky pro firemní eventy, teambuildingy, svatby nebo festivaly. Jeden dodavatel, vše vyřešeno."
        : lang === "en"
        ? "Packages for corporate events, team buildings, weddings or festivals. One supplier, everything sorted."
        : "Balíčky pre firemné eventy, teambuildingy, svadby alebo festivaly. Jeden dodávateľ, všetko vyriešené.",
      price: lang === "en" ? "Individual price" : "Individuální cena",
      minQty: lang === "cs" ? "Dle rozsahu" : lang === "en" ? "By scope" : "Podľa rozsahu",
      image: "/svatebni-tetovaci-koutek.jpg",
      href: "/produkty#kompletni",
    },
  ];

  const usps = [
    { icon: Package, title: t("usp.1.title"), desc: t("usp.1.desc") },
    { icon: Gift, title: t("usp.2.title"), desc: t("usp.2.desc") },
    { icon: Infinity, title: t("usp.3.title"), desc: t("usp.3.desc") },
    { icon: RefreshCw, title: t("usp.4.title"), desc: t("usp.4.desc") },
    { icon: Clock, title: t("usp.5.title"), desc: t("usp.5.desc") },
  ];

  const segments = [
    {
      icon: Building2,
      title: lang === "cs" ? "Firmy a značky" : lang === "en" ? "Companies & brands" : "Firmy a značky",
      desc: lang === "cs"
        ? "Firemní merch, promo kampaně, veletrhy a konference. Váš brand přesně tam, kde ho zákazníci uvidí."
        : lang === "en"
        ? "Corporate merch, promo campaigns, trade fairs and conferences. Your brand exactly where customers see it."
        : "Firemný merch, promo kampane, veľtrhy a konferencie. Váš brand presne tam, kde ho zákazníci uvidia.",
      cta: lang === "en" ? "Explore" : lang === "sk" ? "Preskúmať" : "Prozkoumat",
      href: "/tetovacky-na-firemni-event",
      color: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      icon: PartyPopper,
      title: lang === "cs" ? "Firemní večírky" : lang === "en" ? "Company parties" : "Firemné večierky",
      desc: lang === "cs"
        ? "Vánoční párty, teambuilding, oslava výročí. Zábava, kterou nemusí nikdo moderovat ani organizovat."
        : lang === "en"
        ? "Christmas parties, team dinners, anniversary celebrations. Entertainment nobody has to host or organise."
        : "Vianočné párty, teambuilding, oslava výročia. Zábava, ktorú nemusí nikto moderovať ani organizovať.",
      cta: lang === "en" ? "Explore" : lang === "sk" ? "Preskúmať" : "Prozkoumat",
      href: "/tetovacky-na-firemni-vecirek",
      color: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      icon: Heart,
      title: lang === "cs" ? "Svatby a oslavy" : lang === "en" ? "Weddings & celebrations" : "Svadby a oslavy",
      desc: lang === "cs"
        ? "Personalizované tetovačky pro hosty, samolepky na přání, tematické doplňky pro nezapomenutelný den."
        : lang === "en"
        ? "Personalised tattoos for guests, custom stickers, themed accessories for an unforgettable day."
        : "Personalizované tetovačky pre hostí, samolepky na prianie, tematické doplnky pre nezabudnuteľný deň.",
      cta: lang === "en" ? "Shop now" : lang === "sk" ? "Nakúpiť online" : "Nakoupit online",
      href:
        lang === "sk"
          ? `https://www.partyskin.sk${UTM_B2C}`
          : `https://www.partyskin.cz/docasne-svatebni-tetovani/${UTM_B2C}`,
      external: true,
      color: "bg-pink-50",
      iconColor: "text-brand-primary",
    },
    {
      icon: Music,
      title: lang === "cs" ? "Festivaly a akce" : lang === "en" ? "Festivals & events" : "Festivaly a akcie",
      desc: lang === "cs"
        ? "Merch pro promotéry, brandingové materiály, tetovačky jako zábava pro návštěvníky."
        : lang === "en"
        ? "Merch for promoters, branding materials, tattoos as entertainment for visitors."
        : "Merch pre promotorov, brandingové materiály, tetovačky ako zábava pre návštevníkov.",
      cta: lang === "en" ? "Explore" : lang === "sk" ? "Preskúmať" : "Prozkoumat",
      href: "/tetovacky-na-festival",
      color: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      icon: GraduationCap,
      title: lang === "cs" ? "Školy a děti" : lang === "en" ? "Schools & children" : "Školy a deti",
      desc: lang === "cs"
        ? "Bezpečné certifikované tetovačky pro školy v přírodě, dětské slavnosti a párty."
        : lang === "en"
        ? "Safe certified tattoos for outdoor schools, children's celebrations and parties."
        : "Bezpečné certifikované tetovačky pre školy v prírode, detské slávnosti a párty.",
      cta: lang === "en" ? "Explore" : lang === "sk" ? "Preskúmať" : "Prozkoumat",
      href: "/tetovacky-pro-skoly",
      color: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      icon: Store,
      title: lang === "cs" ? "Velkoobchod" : lang === "en" ? "Wholesale" : "Veľkoobchod",
      desc: lang === "cs"
        ? "Pravidelné dodávky pro maloobchodní řetězce, e-shopy a prodejny hraček."
        : lang === "en"
        ? "Regular deliveries for retail chains, e-shops and toy stores."
        : "Pravidelné dodávky pre maloobchodné reťazce, e-shopy a predajne hračiek.",
      cta: lang === "en" ? "Explore" : lang === "sk" ? "Preskúmať" : "Prozkoumat",
      href: "/produkty#obchody",
      color: "bg-orange-50",
      iconColor: "text-orange-600",
    },
  ];

  const testimonials = [
    {
      text: "S PartySkin spolupracujeme na výrobě všech našich dočasných tetovaček a jsme moc spokojení. Výsledek je pokaždé HOT AF®. Skvělá kvalita, easy komunikace a tým, se kterým je radost spolupracovat. Těšíme se na všechno, co spolu ještě vymyslíme.",
      author: "Tým FURIOSA®",
      org: "FURIOSA®",
      orgFull: "FURIOSA®, řada HOT AF®",
      website: "https://furiosa.cz",
      logo: "/logo-furiosa.png",
      initials: "F®",
      rating: 5,
    },
    {
      text: "S PartySkin jsme spolupracovali zatím na jedné z našich akcí a byli jsme maximálně spokojeni. Komunikace byla od začátku super, na zprávy reagovali obratem a ochotně vyšli vstříc všem přáním, která jsme měli my i náš klient. Tetovačky na akci fungovaly výborně a návštěvníci z nich byli nadšení. Rádi PartySkin doporučíme dál.",
      author: "Aneta Petrlíková",
      org: "EVENT ARENA",
      orgFull: "EVENT ARENA, eventová agentura, Praha",
      website: "https://www.eventarena.cz",
      logo: "/logo-event-arena.png",
      initials: "EA",
      rating: 5,
    },
    {
      text: "Teď jsme zkoušeli tetovačky na kůži a vypadají fakt naprosto skvěle!",
      author: "Tereza Johnová",
      org: "Ababu",
      orgFull: "Ababu, tetovačky Kamarádové",
      website: "https://www.ababu.cz",
      logo: "/logo-ababu.png",
      initials: "AB",
      rating: 5,
    },
    {
      text: "S dočasnými tetováními jsme opravdu moc spokojení. Jsou krásná, skvěle vypadají a jejich aplikace je naprosto jednoduchá. Děti z nich mají radost a nás těší, že nejen krásně drží, ale také vydrží opravdu dlouho. Za nás super produkt a skvělá zkušenost.",
      author: "Dominika Viltová",
      org: "Aquacentrum Teplice",
      orgFull: "Aquacentrum Teplice, tetovačky pro děti na akcích",
      website: "https://www.aquacentrum-teplice.cz",
      logo: "/logo-aquacentrum.png",
      initials: "AT",
      rating: 5,
    },
    {
      text: "Tetovačky sú kvalitne spracované a výsledok na koži vyzerá super, prenášajú sa veľmi ľahko a pohodlne a držia výborne. Komunikácia je od začiatku veľmi zrozumiteľná, rýchla a príjemná. Oceňujem aj ekologické balenie zásielky a expresné dodanie. Nemám čo vytknúť, určite sa k PartySkin vrátim, odporúčam všetkými desiatimi.",
      author: "Dominika Šikulíncová",
      org: "Triple Fingers",
      orgFull: "Triple Fingers, archy A5 s vlastní grafikou, Slovensko",
      website: "https://triplefingers.sk",
      logo: "/logo-triple-fingers.png",
      initials: "TF",
      rating: 5,
    },
    {
      text: "Spolupráce byla od začátku do konce naprosto profesionální – trpělivost při zapracování připomínek, ochota i rychlá komunikace. Spolehlivého partnera pro zakázková dočasná tetování můžeme s čistým svědomím doporučit.",
      author: "Mgr. Alena Dolinová",
      org: "Gepard Express, SE",
      orgFull: "Gepard Express / Úzkokolejka Jindřichův Hradec",
      website: "https://uzkokolejky.cz",
      logo: "/logo-uzkokolejky.png",
      initials: "GE",
      rating: 5,
    },
    {
      text: "Realizace byla velmi rychlá a tetovačky dorazily už nastříhané – to nám při krátkém termínu výrazně usnadnilo práci. Krásné syté barvy, kvalitní pigment, skvělá aplikace. Rádi si objednáme znovu.",
      author: "Mgr. Alena Ryšavá, MBA",
      org: "HK Mladí Draci Šumperk",
      orgFull: "HK Mladí Draci Šumperk",
      website: "https://www.hkmdsumperk.cz",
      logo: "/logo-hk-mladi-draci.png",
      initials: "HK",
      rating: 5,
    },
    {
      text: "V neuvěřitelně krátkém čase nám báječné ženy z PartySkin.cz připravily a dodaly dočasné tetovačky s obrázky našich stálých obyvatel, které jsou opravdu krásné a skvěle drží! Dělají tak radost malým návštěvníkům naší Expozice zvířat s příběhem, kteří se nákupem téhle drobnosti rozhodnou podpořit péči o živočichy v naší záchranné stanici. Děkujeme týmu PartySkin.cz za super spolupráci a podporu!",
      author: lang === "en" ? "Záchranná stanice Vydra Třeboň" : "Záchranná stanice Vydra Třeboň",
      org: "Ekocentrum Vydra",
      orgFull: "Záchranná stanice Vydra, Třeboň",
      website: "https://www.ekocentrumvydra.cz",
      logo: "/logo-ekocentrum-vydra.png",
      initials: "EV",
      rating: 5,
    },
    {
      text: "Jsme moc spokojení, rádi využijeme vašich služeb znovu.",
      author: "Mgr. Anna Lazorová",
      org: "NaZemi",
      orgFull: "NaZemi",
      website: "https://nazemi.cz",
      logo: "/logo-nazemi.jpg",
      initials: "NZ",
      rating: 5,
    },
  ];

  const eventTypes = lang === "en"
    ? ["Corporate event", "Team building", "Festival", "Trade fair", "Conference", "Wedding", "Brand launch", "Children's party", "Sports event"]
    : lang === "sk"
    ? ["Firemný event", "Teambuilding", "Festival", "Veľtrh", "Konferencia", "Svadba", "Brand launch", "Detská párty", "Športová akcia"]
    : ["Firemní event", "Teambuilding", "Festival", "Veletrh", "Konference", "Svatba", "Brand launch", "Dětská party", "Sportovní akce"];

  // Běhy, které podporujeme. Až budou k dispozici loga, stačí doplnit cestu
  // do pole logo a místo textového zápisu se vykreslí obrázek.
  const behy = [
    {
      name: "Li.t.r. Lipno.trail.run",
      wordmark: "Li.t.r.",
      barva: "#8E58FF",
      logo: "",
      url: "https://www.lipnotrailrun.cz",
      popis:
        lang === "en"
          ? "Trail festival around Lipno, 111 km"
          : lang === "sk"
          ? "Trailový festival okolo Lipna, 111 km"
          : "Trailový festival kolem Lipna, 111 km",
    },
    {
      name: "Běh pro Kleofáše",
      wordmark: "Běh pro Kleofáše",
      barva: "#F2EBE9",
      logo: "",
      url: "https://behyprohospice.cz",
      popis:
        lang === "en"
          ? "Charity run for the sv. Kleofáš hospice"
          : lang === "sk"
          ? "Charitatívny beh pre hospic sv. Kleofáša"
          : "Charitativní běh pro Hospicovou péči sv. Kleofáše",
    },
    {
      name: "Když se tělo chvěje",
      wordmark: "Když se tělo chvěje",
      barva: "#F2EBE9",
      logo: "",
      url: "https://pyselskykopecek.cz/24-hodinovka/",
      popis:
        lang === "en"
          ? "24 hour charity challenge for epilepsy awareness"
          : lang === "sk"
          ? "24 hodinová charitatívna výzva pre osvetu o epilepsii"
          : "24hodinová charitativní výzva pro osvětu o epilepsii",
    },
  ];

  const clientLogos = [
    { name: "FURIOSA®", url: "https://furiosa.cz" },
    { name: "EVENT ARENA", url: "https://www.eventarena.cz" },
    { name: "Ababu", url: "https://www.ababu.cz" },
    { name: "Aquacentrum Teplice", url: "https://www.aquacentrum-teplice.cz" },
    { name: "Triple Fingers", url: "https://triplefingers.sk" },
    { name: "Dětská akademie Madlenka", url: "https://www.centrum-madlenka.cz" },
    { name: "Gepard Express", url: "https://uzkokolejky.cz" },
    { name: "HK Mladí Draci Šumperk", url: "https://www.hkmdsumperk.cz" },
    { name: "Záchranná stanice Vydra", url: "https://www.ekocentrumvydra.cz" },
    { name: "NaZemi", url: "https://nazemi.cz" },
    { name: "MOREAU AGRI", url: "https://www.moreauagri.cz" },
    { name: "Hospicová péče sv. Kleofáše", url: "https://behyprohospice.cz" },
  ];

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-[640px] lg:min-h-[86vh] flex items-center overflow-hidden bg-brand-light pt-20">
        {/* Subtle dot texture on light background */}
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <FloatingStars variant="light" className="lg:right-[58%]" />

        {/* Right-side photo */}
        <div className="absolute right-0 top-0 bottom-0 hidden lg:block lg:w-[58%] pointer-events-none">
          <Image
            src="/realizace-prebal-b2b-a5.jpg"
            alt="Archy dočasných tetovaček s potiskem značky got2b a přebal na míru"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Blend left edge into brand-light */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-light via-brand-light/35 to-transparent" />
          {/* Teplý nádech jen nepatrně, ať barvy archu nezešednou */}
          <div className="absolute inset-0 bg-brand-primary/[0.04]" />
        </div>


        {/* Left-side content */}
        <div className="relative z-10 container-pad w-full pt-6 lg:pt-28 pb-14 md:pb-20">
          <div className="max-w-xl lg:max-w-[46%]">
            {/* Na mobilu se fotka vykreslí nad nadpisem. Dřív byla schovaná
                za hidden lg:block, takže první obrazovka na telefonu byla
                jen text na béžové ploše. */}
            <motion.div
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="lg:hidden relative aspect-[5/4] overflow-hidden mb-7 -mx-5 w-[calc(100%+2.5rem)] sm:-mx-6 sm:w-[calc(100%+3rem)]"
            >
              <Image
                src="/realizace-prebal-b2b-a5.jpg"
                alt="Archy dočasných tetovaček s potiskem značky got2b a přebal na míru"
                fill
                className="object-cover object-center"
                sizes="100vw"
                priority
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-brand-primary font-semibold text-sm uppercase tracking-widest mb-5"
            >
              Make the Moment
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2rem] sm:text-4xl lg:text-5xl font-display font-extrabold text-brand-secondary mb-5 md:mb-7 max-w-[15ch]"
            >
              {t("hero.h1a")}{" "}
              <span className="text-brand-primary">{t("hero.h1b")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-base md:text-lg text-brand-secondary/75 mb-7 md:mb-10 leading-relaxed"
            >
              {t("hero.sub")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href={href("/kontakt")} onClick={() => trackEvent("cta_clicked", { location: "hero", lang })} className="btn-primary text-base px-8 py-4 gap-2">
                {t("hero.cta.primary")}
                <ArrowRight size={18} />
              </Link>
              <Link href={href("/produkty")} className="btn-outline text-base px-8 py-4">
                {t("hero.cta.secondary")}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 mt-8 md:mt-12"
            >
              {[t("hero.badge.1"), t("hero.badge.2"), t("hero.badge.3")].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-brand-secondary/60 text-sm">
                  <CheckCircle2 size={15} className="text-brand-primary shrink-0" />
                  {badge}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="text-brand-secondary/30 text-xs uppercase tracking-widest">{t("hero.scroll")}</span>
          <div className="w-px h-8 bg-gradient-to-b from-brand-secondary/30 to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* ═══ USP ═══ */}
      <section className="py-14 md:py-20 bg-brand-secondary overflow-hidden relative">
        <FloatingStars variant="dark" density={0.5} />
        {/* subtle background texture */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "60px 60px"}} />
        <div className="container-pad relative">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 rounded-3xl overflow-hidden">
            {usps.map((usp, i) => (
              <FadeUp key={usp.title} delay={i * 0.1}>
                <div className="group flex flex-col gap-4 p-6 lg:p-10 bg-brand-secondary hover:bg-brand-primary transition-colors duration-300 h-full">
                  <div className="w-11 h-11 lg:w-14 lg:h-14 rounded-2xl bg-brand-primary/20 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                    <usp.icon size={26} className="text-brand-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display font-bold text-white text-lg leading-tight">{usp.title}</h3>
                    <p className="text-white/60 group-hover:text-white/90 text-sm leading-relaxed transition-colors duration-300">{usp.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STORYTELLING ═══ */}
      <section className="section-pad bg-white relative overflow-hidden">
        {/* Na širokých displejích fotka vyplní celou výšku pásu a sahá
            až k pravé hraně okna. Levý okraj se rozmazává do pozadí. */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block">
          <Image
            src="/realizace-litr-aplikace.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="50vw"
          />
          <div className="absolute inset-y-0 left-0 w-1/3 backdrop-blur-md [mask-image:linear-gradient(to_right,black,transparent)]" />
          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white via-white/70 to-transparent" />
        </div>

        <div className="container-pad relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <FadeUp delay={0.1}>
              <span className="tag mb-4">{t("story.tag")}</span>
              <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-secondary mt-3 mb-5 leading-tight">
                {t("story.h2a")}{" "}
                <span className="text-brand-primary">{t("story.h2b")}</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{t("story.p1")}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {eventTypes.map((type) => (
                  <span
                    key={type}
                    className="px-3 py-1.5 rounded-full bg-brand-light text-brand-secondary text-xs font-semibold border border-brand-primary/15"
                  >
                    {type}
                  </span>
                ))}
              </div>

              <div className="space-y-3">
                {[t("story.check.1"), t("story.check.2"), t("story.check.3"), t("story.check.4")].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-brand-primary flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.2} className="lg:hidden">
              <div className="relative aspect-[4/3] overflow-hidden -mx-5 w-[calc(100%+2.5rem)] sm:mx-0 sm:w-full">
                <Image
                  src="/realizace-litr-aplikace.jpg"
                  alt="Nalepení dočasné tetovačky s logem v zázemí akce"
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ═══ PRODUKTY GRID ═══ */}
      <section className="section-pad bg-[#F7F2F0]">
        <div className="container-pad">
          <FadeUp className="text-center mb-14">
            <span className="tag mb-4">{t("products.tag")}</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-secondary mt-3 mb-4">
              {t("products.h2")}
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">{t("products.sub")}</p>
          </FadeUp>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {products.map((product, i) => (
              <FadeUp key={product.id} delay={i * 0.1}>
                <Link href={product.href} className="group block">
                  <div className="bg-white overflow-hidden card-hover border border-gray-100 h-full flex flex-col">
                    <div className="relative h-52 overflow-hidden">
                      <Image src={product.image} alt={product.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{product.subtitle}</p>
                      <h3 className="font-display font-bold text-brand-secondary text-lg mb-2">{product.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">{product.description}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div>
                          <p className="text-brand-primary font-bold text-base">{product.price}</p>
                          <p className="text-gray-400 text-xs">{product.minQty}</p>
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-brand-light flex items-center justify-center group-hover:bg-brand-primary transition-colors duration-200">
                          <ChevronRight size={18} className="text-brand-primary group-hover:text-white transition-colors" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="text-center mt-10">
            <Link href={href("/produkty")} className="btn-ghost">
              {t("products.cta")}
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ═══ PRŮVODCE OBJEDNÁVKOU ═══ */}
      <section className="section-pad bg-brand-light/45">
        <div className="container-pad">
          <FadeUp className="mb-16 max-w-3xl">
            <span className="tag mb-5 block">
              {lang === "en" ? "Before you order" : lang === "sk" ? "Pred objednávkou" : "Před objednávkou"}
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-secondary mb-6 max-w-[14ch]">
              {lang === "en" ? "Not sure where to start?" : lang === "sk" ? "Neviete, kde začať?" : "Nevíte, kde začít?"}
            </h2>
            <p className="lead max-w-[56ch]">
              {lang === "en"
                ? "Send us a logo, a rough idea or just the date of your event. We will recommend the format, quantity and next step."
                : lang === "sk"
                ? "Pošlite nám logo, hrubý nápad alebo len termín akcie. Odporučíme formát, množstvo aj ďalší krok."
                : "Pošlete nám logo, hrubý nápad nebo jen termín akce. Doporučíme formát, množství i další krok."}
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-0">
            {[
              {
                number: "01",
                title: lang === "en" ? "How many pieces?" : lang === "sk" ? "Koľko kusov?" : "Kolik kusů?",
                body: lang === "en" ? "One sheet for a small celebration or thousands for a campaign, both are possible." : lang === "sk" ? "Jeden arch na malú oslavu alebo tisíce kusov na kampaň, zvládneme oboje." : "Jeden arch na malou oslavu nebo tisíce kusů na kampaň, zvládneme obojí.",
                link: href("/cenik"),
                cta: lang === "en" ? "See indicative prices" : lang === "sk" ? "Pozrieť orientačné ceny" : "Podívat se na orientační ceny",
              },
              {
                number: "02",
                title: lang === "en" ? "No finished artwork?" : lang === "sk" ? "Nemáte hotový dizajn?" : "Nemáte hotovou grafiku?",
                body: lang === "en" ? "No problem. Send a logo, sketch or photo. We will prepare a visual proof before production." : lang === "sk" ? "Nevadí. Pošlite logo, náčrt alebo fotku. Pred výrobou pripravíme vizualizáciu na schválenie." : "Nevadí. Pošlete logo, náčrt nebo fotku. Před výrobou připravíme vizualizaci ke schválení.",
                link: href("/poradna/jak-pripravit-podklady-pro-tisk-tetovacek"),
                cta: lang === "en" ? "How to prepare artwork" : lang === "sk" ? "Ako pripraviť grafiku" : "Jak připravit grafiku",
              },
              {
                number: "03",
                title: lang === "en" ? "Want to try first?" : lang === "sk" ? "Chcete najprv skúsiť vzorku?" : "Chcete si nejdřív sáhnout na kvalitu?",
                body: lang === "en" ? "Ask for samples before ordering. No commitment, just a calm way to decide." : lang === "sk" ? "Vyžiadajte si vzorky pred objednávkou. Bez záväzkov, jednoducho sa rozhodnete v pokoji." : "Požádejte o vzorky před objednávkou. Bez závazků, rozhodnete se v klidu.",
                link: href("/kontakt"),
                cta: lang === "en" ? "Ask for samples" : lang === "sk" ? "Požiadať o vzorky" : "Požádat o vzorky",
              },
            ].map((guide, i) => (
              <FadeUp key={guide.number} delay={i * 0.1}>
                <div className="border-t border-brand-secondary/20 pt-7 pb-10 h-full flex flex-col">
                  <span className="num text-6xl opacity-25 mb-7">{guide.number}</span>
                  <h3 className="font-display font-extrabold text-brand-secondary text-2xl mb-4 max-w-[16ch]">{guide.title}</h3>
                  <p className="text-[#3F4A55] leading-relaxed flex-1 mb-7">{guide.body}</p>
                  <Link href={guide.link} className="inline-flex items-center gap-1.5 self-start text-sm text-brand-primary border-b border-brand-primary/40 pb-1 hover:border-brand-primary transition-colors">
                    {guide.cta}<ChevronRight size={15} />
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SEGMENTY ═══ */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <FadeUp className="text-center mb-14">
            <span className="tag mb-4">{t("segments.tag")}</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-secondary mt-3 mb-4">
              {t("segments.h2")}
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">{t("segments.sub")}</p>
          </FadeUp>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {segments.map((seg, i) => {
              const cardInner = (
                <div className={`${seg.color} rounded-2xl p-7 card-hover h-full flex flex-col`}>
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-5 ">
                    <seg.icon size={24} className={seg.iconColor} />
                  </div>
                  <h3 className="font-display font-bold text-brand-secondary text-xl mb-2">{seg.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5">{seg.desc}</p>
                  <div className="flex items-center text-sm font-semibold text-brand-primary gap-1 group-hover:gap-2 transition-all">
                    {seg.cta}
                    <ChevronRight size={16} />
                  </div>
                </div>
              );
              return (
                <FadeUp key={seg.title} delay={i * 0.08}>
                  {seg.external ? (
                    <a href={seg.href} target="_blank" rel="noopener noreferrer" className="group block">
                      {cardInner}
                    </a>
                  ) : (
                    <Link href={seg.href} className="group block">
                      {cardInner}
                    </Link>
                  )}
                </FadeUp>
              );
            })}
          </div>

          {/* B2C e-shop banner */}
          <FadeUp className="mt-8">
            <div className="rounded-2xl bg-gradient-to-r from-brand-light to-pink-50 border border-brand-primary/15 overflow-hidden flex flex-col sm:flex-row items-stretch">
              {/* Image */}
              <div className="relative w-full sm:w-52 h-40 sm:h-auto flex-shrink-0">
                <Image
                  src="/eshop-nahled.jpg"
                  alt="Tetovačky pro každou oslavu"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Text + CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-5 px-8 py-6 flex-1">
                <div>
                  <p className="font-display font-bold text-brand-secondary text-lg leading-snug mb-2">
                    {lang === "en"
                      ? "Tattoos for every celebration"
                      : lang === "sk"
                      ? "Tetovačky pre každú oslavu"
                      : "Tetovačky pro každou oslavu"}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                    {lang === "en"
                      ? "Small quantities, quick ordering and hundreds of ready-made designs. Pick your favourite directly in our e-shop."
                      : lang === "sk"
                      ? "Malé množstvo, rýchle objednanie a stovky hotových motívov. Vyberte si svoje obľúbené priamo v našom e-shope."
                      : "Malé množství, rychlé objednání a stovky hotových motivů. Vyberte si své oblíbené přímo v našem e-shopu."}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <a
                    href={lang === "sk" ? "https://www.partyskin.sk" : "https://www.partyskin.cz"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-sm px-5 py-2.5 whitespace-nowrap"
                  >
                    {lang === "en"
                      ? "Choose your tattoos"
                      : lang === "sk"
                      ? "Vybrať si tetovačky"
                      : "Vybrat si tetovačky"}
                    <ArrowRight size={15} className="ml-1.5" />
                  </a>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ═══ PROCES ═══ */}
      <section className="section-pad bg-brand-secondary relative overflow-hidden">
        <FloatingStars variant="dark" />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-brand-primary/5 blur-3xl" />

        <div className="relative z-10 container-pad">
          <FadeUp className="text-center mb-14">
            <span className="tag bg-white/10 text-white border border-white/20 mb-4">{t("process.tag")}</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mt-3 mb-4">{t("process.h2")}</h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto">{t("process.sub")}</p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[calc(16.66%+1.5rem)] right-[calc(16.66%+1.5rem)] h-px bg-gradient-to-r from-transparent via-brand-primary/40 to-transparent" />
            {(["1", "2", "3"] as const).map((num, i) => (
              <FadeUp key={num} delay={i * 0.15}>
                <div className="relative text-center">
                  <div className="w-24 h-24 rounded-full bg-brand-primary/10 border border-brand-primary/30 flex flex-col items-center justify-center mx-auto mb-6">
                    <span className="text-xs text-brand-primary/60 font-semibold tracking-widest uppercase">{t("process.step")}</span>
                    <span className="text-3xl font-display font-extrabold text-brand-primary leading-none">0{num}</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-xl mb-3">{t(`process.${num}.title`)}</h3>
                  <p className="text-white/55 text-sm leading-relaxed max-w-xs mx-auto">{t(`process.${num}.desc`)}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="text-center mt-12">
            <Link href={href("/jak-to-funguje")} className="btn-primary">
              {t("process.cta")}
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="section-pad bg-brand-light/40">
        <div className="container-pad">
          <FadeUp className="text-center mb-14">
            <span className="tag mb-4">{t("testimonials.tag")}</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-secondary mt-3 mb-4">
              {t("testimonials.h2")}
            </h2>
          </FadeUp>

          <div className="overflow-hidden mb-16">
            <div
              className="flex w-[calc(var(--pocet)*100%)] md:w-[calc(var(--pocet)*50%)] transition-transform duration-700 ease-out"
              style={{
                ["--pocet" as string]: testimonials.length,
                transform: `translateX(calc(-1 * ${recenzeOd} * 100% / ${testimonials.length}))`,
              }}
            >
            {testimonials.map((testimonial, i) => (
              <div key={testimonial.org} className="w-[calc(100%/var(--pocet))] shrink-0 px-3 first:pl-0 last:pr-0">
                <div className="bg-white rounded-2xl border border-brand-primary/20 h-full flex flex-col overflow-hidden hover: transition-shadow">
                  {/* top accent bar */}
                  <div className="h-1 bg-gradient-to-r from-brand-primary to-brand-secondary" />
                  <div className="p-7 flex flex-col flex-1">
                    {/* logo + stars */}
                    <div className="flex items-center gap-4 mb-5">
                      {testimonial.logo ? (
                        <div className="h-12 min-w-[3rem] max-w-[8.5rem] rounded-xl border border-gray-100 flex-shrink-0 bg-white flex items-center justify-center px-2 py-1.5">
                          <Image src={testimonial.logo} alt={testimonial.org} width={520} height={200} className="object-contain max-h-full w-auto" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-display font-extrabold text-sm">{testimonial.initials}</span>
                        </div>
                      )}
                      <div>
                        <p className="font-display font-bold text-brand-secondary text-sm leading-tight">{testimonial.org}</p>
                        <div className="flex gap-0.5 mt-1">
                          {[...Array(testimonial.rating)].map((_, j) => (
                            <Star key={j} size={13} className="fill-brand-gold text-brand-gold" />
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* quote */}
                    <div className="relative flex-1 mb-5">
                      <span className="absolute -top-2 -left-1 text-5xl font-display text-brand-primary/20 leading-none select-none">&ldquo;</span>
                      <p className="text-gray-700 text-sm leading-relaxed pl-5 italic">{testimonial.text}</p>
                    </div>
                    {/* author */}
                    <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-brand-secondary text-sm">{testimonial.author}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{testimonial.orgFull}</p>
                      </div>
                      {testimonial.website && (
                        <a
                          href={testimonial.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-primary text-xs hover:underline flex-shrink-0 ml-3"
                        >
                          {testimonial.website.replace("https://www.", "").replace("https://", "")}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>

          {/* Posun na další recenze. Reaguje na najetí kurzorem, klik je
              tu kvůli dotykovým displejům a ovládání z klávesnice. */}
          <div className="flex items-center justify-end gap-4 -mt-10 mb-16">
            <span className="text-brand-secondary/40 text-xs uppercase tracking-[0.18em]">
              {lang === "en" ? "More references" : lang === "sk" ? "Ďalšie referencie" : "Další reference"}
            </span>
            <button
              type="button"
              onMouseEnter={() => setRecenzeOd((n) => (n + 1 > testimonials.length - 2 ? 0 : n + 1))}
              onClick={() => setRecenzeOd((n) => (n + 1 > testimonials.length - 2 ? 0 : n + 1))}
              aria-label={lang === "en" ? "Show more references" : lang === "sk" ? "Zobraziť ďalšie referencie" : "Zobrazit další reference"}
              className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-brand-secondary/30 text-brand-secondary transition-colors hover:border-brand-primary hover:bg-brand-primary hover:text-white"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <FadeUp>
            <div className="border-t border-brand-secondary/20 pt-12">
              <p className="tag mb-9 block">
                {lang === "en" ? "We have worked with" : lang === "sk" ? "Spolupracovali sme s" : "Spolupracovali jsme s"}
              </p>
              <div className="flex flex-wrap items-center gap-x-10 gap-y-5">
                {clientLogos.map((logo) =>
                  logo.url ? (
                    <a
                      key={logo.name}
                      href={logo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display font-bold text-lg text-brand-secondary/35 hover:text-brand-primary transition-colors"
                    >
                      {logo.name}
                    </a>
                  ) : (
                    <div
                      key={logo.name}
                      className="font-display font-bold text-lg text-brand-secondary/35"
                    >
                      {logo.name}
                    </div>
                  )
                )}
              </div>

              {/* Jediná reference s konkrétními čísly je případovka Li.t.r.
                  Dřív se k ní dalo dostat jen přes segmentovou stránku. */}
              <Link
                href={href("/tetovacky-na-festival")}
                className="inline-flex items-center gap-2 mt-8 text-sm text-brand-primary border-b border-brand-primary/40 pb-1 hover:border-brand-primary transition-colors"
              >
                {lang === "en"
                  ? "Case study: over 1 000 tattoos for the Li.t.r. trail race"
                  : lang === "sk"
                  ? "Prípadová štúdia: vyše 1 000 tetovačiek pre trailový pretek Li.t.r."
                  : "Případová studie: přes 1 000 tetovaček pro trailový závod Li.t.r."}
                <ArrowRight size={14} />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ═══ GALERIE ═══ */}
      <section className="section-pad bg-[#F7F2F0]">
        <div className="container-pad">
          <FadeUp className="mb-14 max-w-3xl">
            <span className="tag mb-5 block">{t("gallery.tag")}</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold text-brand-secondary max-w-[16ch]">
              {t("gallery.h2")}
            </h2>
          </FadeUp>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              // Osm různých fotek, mix produktových záběrů a reálných akcí.
              { url: "/realizace-litr-motiv.jpg", alt: "Tetovačka s obrysem Lipna a názvem závodu Li.t.r. na předloktí běžkyně" },
              { url: "/realizace-prebal-b2b-a5.jpg", alt: "got2b brandované tetovačky A5" },
              { url: "/kleofas-aplikace-houbickou.jpg", alt: "Nanášení tetovačky houbičkou na Běhu pro Kleofáše" },
              { url: "/realizace-detske-prebal-a6.jpg", alt: "Dětské tetovačky A6 kolekce" },
              { url: "/svatebni-tetovaci-koutek.jpg", alt: "Svatební tetovací koutek se zrcadlem a archy tetovaček" },
              { url: "/kleofas-tetovacka-na-tvari.jpg", alt: "Tetovačka na tváři běžkyně na Běhu pro Kleofáše" },
              { url: "/nanaseni-tetovacky.jpg", alt: "Nanášení dočasné tetovačky na zápěstí" },
              { url: "/kleofas-strihani-archu.jpg", alt: "Stříhání archu tetovaček na stanovišti Běhu pro Kleofáše" },
            ].map((img, i) => (
              <FadeUp key={i} delay={i * 0.05}>
                <div className="relative aspect-square overflow-hidden group">
                  <Image src={img.url} alt={img.alt} fill className="object-cover object-center transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
                  <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/20 transition-all duration-300" />
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp className="mt-12">
            <Link href={href("/reference")} className="btn-ghost">
              {t("gallery.cta")}
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ═══ PODZIMNÍ BĚHY ═══ */}
      <section className="relative overflow-hidden bg-brand-secondary text-brand-light py-10 md:py-14">
        <div className="container-pad">
          <div className="flex items-center justify-center gap-3 sm:gap-6 md:gap-9">
            {/* Vyříznutá běžecká tetovačka, levá strana. Běží doleva, pryč od claimu.
                Zrcadlení musí být na vnitřním divu, animace framer-motion totiž
                přepisuje inline transform a třídu scale-x by přebila. */}
            <motion.div
              className="flex-shrink-0 w-11 sm:w-14 md:w-[72px]"
              animate={{ y: [0, -7, -1, -9, 0], x: [0, -3, 0, -2, 0], rotate: [-5, -9, -3, -7, -5] }}
              transition={{ duration: 3.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] }}
              aria-hidden="true"
            >
              <Image src="/bezec-zirafa-light.png" alt="" width={188} height={305} className="w-full h-auto" />
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
              <span className="font-display font-extrabold text-xl md:text-[26px] leading-none">Make the Moment</span>
              <Heart size={20} className="fill-brand-primary text-brand-primary flex-shrink-0" aria-hidden="true" />
              <span className="font-display font-extrabold text-xl md:text-[26px] leading-none">
                {lang === "en" ? "autumn races" : lang === "sk" ? "jesenné behy" : "podzimní běhy"}
              </span>
            </div>

            {/* Druhá tetovačka, opravdu zrcadlená, běží doprava. Jiný rytmus,
                aby to nevypadalo jako jedna animace puštěná dvakrát. */}
            <motion.div
              className="flex-shrink-0 w-11 sm:w-14 md:w-[72px]"
              animate={{ y: [0, -9, -2, -6, 0], x: [0, 3, 0, 2, 0], rotate: [5, 8, 2, 9, 5] }}
              transition={{ duration: 3.9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1], delay: 0.45 }}
              aria-hidden="true"
            >
              <div className="scale-x-[-1]">
                <Image src="/bezec-zirafa-light.png" alt="" width={188} height={305} className="w-full h-auto" />
              </div>
            </motion.div>
          </div>

          <div className="mt-8 flex flex-wrap items-stretch justify-center gap-3">
            {behy.map((b, i) => (
              <motion.a
                key={b.name}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 border border-brand-light/20 px-5 py-3.5 hover:border-brand-light/60 transition-colors"
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 5.5 + i * 0.9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: i * 0.5 }}
              >
                {b.logo ? (
                  <Image src={b.logo} alt={b.name} width={320} height={120} className="h-7 w-auto object-contain opacity-85 group-hover:opacity-100 transition-opacity" />
                ) : (
                  <span className="font-display font-bold text-sm md:text-base leading-none whitespace-nowrap" style={{ color: b.barva }}>
                    {b.wordmark}
                  </span>
                )}
                <ArrowRight size={14} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="bg-brand-primary px-7 py-16 md:px-16 md:py-24 relative overflow-hidden">
            <FloatingStars variant="warm" />
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-20 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div className="max-w-lg">
                <h2 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-4 leading-tight">{t("cta.h2")}</h2>
                <p className="text-white/80 text-lg leading-relaxed mb-6">{t("cta.p")}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  {[t("cta.badge.1"), t("cta.badge.2"), t("cta.badge.3")].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/80 text-sm">
                      <CheckCircle2 size={16} className="text-white/60 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-8 pt-8 border-t border-white/20">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border-2 border-white/40">
                    <Image src="/jana-budinova.jpg" alt="Jana Budínová, Make the Moment" fill sizes="80px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-white/90 text-sm leading-relaxed">
                      {lang === "en"
                        ? "We handle every inquiry personally, from the first email to delivery."
                        : lang === "sk"
                        ? "Každý dopyt vybavujeme osobne, od prvého e-mailu po doručenie."
                        : "Každou poptávku vyřizujeme osobně, od prvního e-mailu po dodání."}
                    </p>
                    <p className="text-white font-display font-bold text-sm mt-1">Jana Budínová</p>
                    <p className="text-white/60 text-xs">Make the Moment</p>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-auto lg:min-w-[340px] bg-white rounded-2xl p-6 shadow-2xl">
                <QuickContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className="py-12 bg-brand-secondary relative overflow-hidden">
        <FloatingStars variant="dark" density={0.5} />
        <div className="relative z-10 container-pad">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {(["1", "2", "3", "4"] as const).map((num, i) => (
              <FadeUp key={num} delay={i * 0.08}>
                <div className="text-center">
                  <p className="text-4xl font-display font-extrabold text-brand-primary mb-1">{t(`stats.${num}.value`)}</p>
                  <p className="text-white/50 text-sm">{t(`stats.${num}.label`)}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function QuickContactForm() {
  const { t, lang } = useLanguage();
  const href = (path: string) => (lang === "cs" ? path : `/${lang}${path}`);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formStartedRef = useRef(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await submitInquiry(form, lang, "homepage_quick_form");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="py-8 text-center" role="status">
        <CheckCircle2 size={36} className="text-green-600 mx-auto mb-3" />
        <p className="font-display font-bold text-brand-secondary text-lg">{t("form.success")}</p>
        <p className="text-sm text-gray-500 mt-2">{lang === "en" ? "Your request has been delivered." : lang === "sk" ? "Váš dopyt bol doručený." : "Vaše poptávka byla doručena."}</p>
      </div>
    );
  }
  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => {
        if (!formStartedRef.current) {
          formStartedRef.current = true;
          trackEvent("inquiry_form_started", { source: "homepage", lang });
        }
      }}
      className="flex flex-col gap-3"
    >
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
      <p className="font-display font-bold text-brand-secondary text-lg mb-1">{t("form.title")}</p>
      <label className="sr-only" htmlFor="quick-name">{t("form.name")}</label>
      <input id="quick-name" name="Jmeno a firma" type="text" placeholder={t("form.name")} required className="input-field text-sm" />
      <label className="sr-only" htmlFor="quick-email">{t("form.email")}</label>
      <input id="quick-email" name="email" type="email" placeholder={t("form.email")} required className="input-field text-sm" />
      <label className="sr-only" htmlFor="quick-phone">{t("form.phone")}</label>
      <input id="quick-phone" name="Telefon" type="tel" placeholder={t("form.phone")} className="input-field text-sm" />

      {/* Počet kusů a termín: bez nich se na každou poptávku musí doptávat
          e-mailem a slib nabídky do 24 hodin se protáhne na několik dní. */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1" htmlFor="quick-qty">
            {t("form.quantity")}
          </label>
          <select id="quick-qty" name="Pocet kusu" defaultValue="" className="input-field text-sm w-full">
            <option value="">{t("form.quantity")}</option>
            <option value="do 100 ks">do 100 ks</option>
            <option value="100 az 500 ks">100 až 500 ks</option>
            <option value="500 az 2000 ks">500 až 2 000 ks</option>
            <option value="nad 2000 ks">nad 2 000 ks</option>
            <option value="zatim nevim">{t("form.quantity.unknown")}</option>
          </select>
        </div>
        <div>
          {/* Datum potřebuje viditelný popisek, placeholder se u type="date" nezobrazí */}
          <label className="block text-[11px] uppercase tracking-wider text-gray-400 mb-1" htmlFor="quick-deadline">
            {t("form.deadline")}
          </label>
          <input
            id="quick-deadline"
            name="Termin akce"
            type="date"
            aria-label={t("form.deadline")}
            placeholder={t("form.deadline")}
            className="input-field text-sm w-full"
          />
        </div>
      </div>

      <label className="sr-only" htmlFor="quick-message">{t("form.message")}</label>
      {/* Odkaz na podklady: tiskova data byvaji desitky MB, takze se nenahravaji, posila se odkaz. */}
      <input id="quick-artwork" name="Odkaz na podklady" type="text" inputMode="url" placeholder={t("form.artwork")} className="input-field text-sm" />

      <textarea id="quick-message" name="Popis zameru" placeholder={t("form.message")} rows={3} required className="input-field text-sm resize-none" />
      <p className="text-gray-400 text-xs -mt-1">{t("form.message.hint")}</p>

      <label className="flex items-start gap-2 text-xs text-gray-500 leading-snug">
        <input type="checkbox" name="Souhlas se zpracovanim" value="ano" required className="mt-0.5 shrink-0 accent-brand-primary" />
        <span>
          {t("form.consent")}{" "}
          <Link href={href("/ochrana-osobnich-udaju")} className="underline hover:text-brand-primary">
            {t("form.consent.link")}
          </Link>
        </span>
      </label>
      {status === "error" && <p className="text-sm text-red-700" role="alert">{lang === "en" ? "Sending failed. Please email us at objednavky@partyskin.cz." : lang === "sk" ? "Odoslanie zlyhalo. Napíšte na objednavky@partyskin.cz." : "Odeslání se nezdařilo. Napište na objednavky@partyskin.cz."}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full mt-1 disabled:opacity-60">
        {status === "sending" ? (lang === "en" ? "Sending…" : lang === "sk" ? "Odosielam…" : "Odesílám…") : t("form.submit")}
        <ArrowRight size={16} className="ml-2" />
      </button>
      <p className="text-gray-400 text-xs text-center">{t("form.note")}</p>
    </form>
  );
}
