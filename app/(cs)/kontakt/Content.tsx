"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Building2,
  Heart,
  Music,
  GraduationCap,
  Store,
  Send,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { submitInquiry, MAX_PRILOHA_MB, PRILOHA_PRILIS_VELKA } from "@/lib/inquiry";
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
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────
export default function KontaktPage() {
  const { t, lang } = useLanguage();
  const formStartedRef = useRef(false);

  // ─── Data arrays (inside component to access lang) ───
  const productTypes = [
    lang === "en" ? "Temporary tattoos" : "Dočasné tetovačky",
    lang === "en" ? "Stickers" : lang === "sk" ? "Samolepky" : "Samolepky",
    lang === "en" ? "Print (postcards, invitations, cards)" : lang === "sk" ? "Tlačoviny (pohľadnice, pozvánky, vizitky)" : "Tiskoviny (pohlednice, pozvánky, vizitky)",
    lang === "en"
      ? "Complete solution"
      : lang === "sk"
      ? "Kompletné riešenie"
      : "Kompletní řešení",
  ];

  const segmentTypes = [
    {
      label: lang === "en" ? "Company" : lang === "sk" ? "Firma" : "Firma",
      icon: Building2,
    },
    {
      label: lang === "en" ? "Event" : lang === "sk" ? "Event" : "Event",
      icon: Music,
    },
    {
      label: lang === "en" ? "Wedding" : lang === "sk" ? "Svadba" : "Svatba",
      icon: Heart,
    },
    {
      label: lang === "en" ? "Festival" : lang === "sk" ? "Festival" : "Festival",
      icon: Music,
    },
    {
      label: lang === "en" ? "School" : lang === "sk" ? "Škola" : "Škola",
      icon: GraduationCap,
    },
    {
      label: lang === "en" ? "Other" : lang === "sk" ? "Iné" : "Jiné",
      icon: Store,
    },
  ];

  const contactInfo = [
    {
      icon: Mail,
      label: "E-mail",
      value: "objednavky@partyskin.cz",
      href: "mailto:objednavky@partyskin.cz",
    },
    {
      icon: MapPin,
      label:
        lang === "en"
          ? "Headquarters"
          : lang === "sk"
          ? "Sídlo"
          : "Sídlo",
      value:
        lang === "en"
          ? "Prague & Třeboň, Czech Republic"
          : lang === "sk"
          ? "Praha a Třeboň, Česká republika"
          : "Praha a Třeboň, Česká republika",
      href: null,
    },
    {
      icon: Clock,
      label:
        lang === "en"
          ? "Business hours"
          : lang === "sk"
          ? "Pracovná doba"
          : "Pracovní doba",
      value:
        lang === "en"
          ? "Mon to Fri: 9:00 to 17:00"
          : lang === "sk"
          ? "Po až Pia: 9:00 až 17:00"
          : "Po až Pá: 9:00 až 17:00",
      href: null,
    },
  ];

  const whyUsItems =
    lang === "en"
      ? [
          "No minimum order quantity",
          "Czech brand with a personal approach",
          "Artwork check before production",
          "Certified and safe materials",
          "Full-colour print including white ink",
          "Fast production and delivery times",
        ]
      : lang === "sk"
      ? [
          "Tetovačky bez minimálneho množstva",
          "Česká značka s osobným prístupom",
          "Kontrola podkladov pred výrobou",
          "Certifikované a bezpečné materiály",
          "Plnofarebná tlač vrátane bielej farby",
          "Rýchle termíny výroby a doručenia",
        ]
      : [
          "Tetovačky bez minimálního množství",
          "Česká značka s osobním přístupem",
          "Kontrola podkladů před výrobou",
          "Certifikované a bezpečné materiály",
          "Plnobarevný tisk včetně bílé barvy",
          "Rychlé termíny výroby a dodání",
        ];

  // ─── Inline form component (defined inside page to access lang) ───
  function ContactForm() {
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
    const [selectedSegment, setSelectedSegment] = useState<string | null>(null);

    const toggleProduct = (p: string) => {
      setSelectedProducts((prev) =>
        prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
      );
    };

    const errorText =
      lang === "en"
        ? "The inquiry could not be sent. Please write to us directly at objednavky@partyskin.cz."
        : lang === "sk"
        ? "Dopyt sa nepodarilo odoslať. Napíšte nám prosím priamo na objednavky@partyskin.cz."
        : "Poptávku se nepodařilo odeslat. Napište nám prosím přímo na objednavky@partyskin.cz.";

    const tooBigText =
      lang === "en"
        ? `The file is larger than ${MAX_PRILOHA_MB} MB. Paste a link to it in the artwork field instead, or email it to objednavky@partyskin.cz.`
        : lang === "sk"
        ? `Súbor je väčší než ${MAX_PRILOHA_MB} MB. Vložte naň radšej odkaz do poľa s podkladmi alebo ho pošlite na objednavky@partyskin.cz.`
        : `Soubor je větší než ${MAX_PRILOHA_MB} MB. Vložte na něj raději odkaz do pole s podklady nebo ho pošlete na objednavky@partyskin.cz.`;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      setError(null);
      setSending(true);
      try {
        await submitInquiry(form, lang, "contact_page", {
          Segment: selectedSegment ?? "neuvedeno",
          Produkty: selectedProducts.length ? selectedProducts.join(", ") : "neuvedeno",
        });
        form.reset();
        setSelectedProducts([]);
        setSelectedSegment(null);
        setSubmitted(true);
      } catch (err) {
        console.error("Contact form submit failed:", err);
        const velky = err instanceof Error && err.message === PRILOHA_PRILIS_VELKA;
        setError(velky ? tooBigText : errorText);
      } finally {
        setSending(false);
      }
    };

    if (submitted) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center text-center py-16 px-8"
        >
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
            <CheckCircle2 size={40} className="text-green-600" />
          </div>
          <h3 className="text-2xl font-display font-bold text-brand-secondary mb-3">
            {lang === "en"
              ? "Inquiry sent!"
              : lang === "sk"
              ? "Dopyt odoslaný!"
              : "Poptávka odeslána!"}
          </h3>
          <p className="text-gray-500 leading-relaxed max-w-sm">
            {lang === "en" ? (
              <>
                Thank you for your interest. We will get back to you within{" "}
                <strong>24 hours</strong> with a custom offer for your event.
              </>
            ) : lang === "sk" ? (
              <>
                Ďakujeme za záujem. Ozveme sa vám do{" "}
                <strong>24 hodín</strong> s ponukou priamo na mieru vašej akcie.
              </>
            ) : (
              <>
                Děkujeme za zájem. Ozveme se vám do{" "}
                <strong>24 hodin</strong> s nabídkou přímo na míru vaší akce.
              </>
            )}
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-8 text-brand-primary text-sm font-medium hover:underline"
          >
            {lang === "en"
              ? "Send another inquiry"
              : lang === "sk"
              ? "Odoslať ďalší dopyt"
              : "Odeslat další poptávku"}
          </button>
        </motion.div>
      );
    }

    return (
      <form
        onSubmit={handleSubmit}
        onFocus={() => {
          if (!formStartedRef.current) {
            formStartedRef.current = true;
            trackEvent("inquiry_form_started", { source: "contact_page", lang });
          }
        }}
        className="space-y-6"
      >
        {/* honeypot, hidden from users, filled only by bots */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />
        {/* Contact details */}
        <div>
          <h3 className="font-display font-bold text-brand-secondary text-lg mb-4">
            {lang === "en"
              ? "Contact details"
              : lang === "sk"
              ? "Kontaktné údaje"
              : "Kontaktní údaje"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1.5">
                {lang === "en"
                  ? "Full name"
                  : lang === "sk"
                  ? "Meno a priezvisko"
                  : "Jméno a příjmení"}{" "}
                <span className="text-brand-primary">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="Jmeno a prijmeni"
                required
                placeholder={
                  lang === "en"
                    ? "John Smith"
                    : lang === "sk"
                    ? "Ján Novák"
                    : "Jan Novák"
                }
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="contact-company" className="block text-sm font-medium text-gray-700 mb-1.5">
                {lang === "en"
                  ? "Company name"
                  : lang === "sk"
                  ? "Názov firmy"
                  : "Název firmy"}
              </label>
              <input
                id="contact-company"
                type="text"
                name="Firma"
                placeholder={
                  lang === "en"
                    ? "TechCorp Ltd."
                    : lang === "sk"
                    ? "TechCorp s.r.o."
                    : "TechCorp s.r.o."
                }
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1.5">
                {lang === "en"
                  ? "Email address"
                  : lang === "sk"
                  ? "E-mailová adresa"
                  : "E-mailová adresa"}{" "}
                <span className="text-brand-primary">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                placeholder={
                  lang === "en"
                    ? "john@company.com"
                    : lang === "sk"
                    ? "jan@firma.sk"
                    : "jan@firma.cz"
                }
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                {lang === "en"
                  ? "Phone"
                  : lang === "sk"
                  ? "Telefón"
                  : "Telefon"}
              </label>
              <input
                id="contact-phone"
                type="tel"
                name="Telefon"
                placeholder="+420 600 000 000"
                className="input-field"
              />
            </div>
          </div>
        </div>

        {/* Segment */}
        <div>
          <h3 className="font-display font-bold text-brand-secondary text-lg mb-4">
            {lang === "en"
              ? "I am a..."
              : lang === "sk"
              ? "Som..."
              : "Jsem..."}
          </h3>
          <div className="flex flex-wrap gap-2">
            {segmentTypes.map((seg) => (
              <button
                key={seg.label}
                type="button"
                aria-pressed={selectedSegment === seg.label}
                onClick={() =>
                  setSelectedSegment(
                    seg.label === selectedSegment ? null : seg.label
                  )
                }
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                  selectedSegment === seg.label
                    ? "border-brand-primary bg-brand-light text-brand-primary"
                    : "border-gray-200 text-gray-600 hover:border-brand-primary/40"
                }`}
              >
                <seg.icon size={16} />
                {seg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="font-display font-bold text-brand-secondary text-lg mb-4">
            {lang === "en"
              ? "Which products are you interested in?"
              : lang === "sk"
              ? "O aký produkt máte záujem?"
              : "O jaký produkt máte zájem?"}{" "}
            <span className="text-sm font-normal text-gray-400">
              {lang === "en"
                ? "(multiple allowed)"
                : lang === "sk"
                ? "(možno vybrať viac)"
                : "(lze vybrat více)"}
            </span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {productTypes.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={selectedProducts.includes(p)}
                onClick={() => toggleProduct(p)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                  selectedProducts.includes(p)
                    ? "border-brand-primary bg-brand-light text-brand-primary"
                    : "border-gray-200 text-gray-600 hover:border-brand-primary/40"
                }`}
              >
                {selectedProducts.includes(p) && (
                  <CheckCircle2 size={14} className="inline mr-1.5" />
                )}
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Order details */}
        <div>
          <h3 className="font-display font-bold text-brand-secondary text-lg mb-4">
            {lang === "en"
              ? "Order details"
              : lang === "sk"
              ? "Detaily objednávky"
              : "Detaily objednávky"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="contact-quantity" className="block text-sm font-medium text-gray-700 mb-1.5">
                {lang === "en"
                  ? "Estimated quantity"
                  : lang === "sk"
                  ? "Odhadované množstvo"
                  : "Odhadované množství"}
              </label>
              <select id="contact-quantity" name="Mnozstvi" className="input-field">
                <option value="">
                  {lang === "en" ? "Select..." : "Vyberte..."}
                </option>
                <option>1 {lang === "en" ? "to" : "až"} 10 {lang === "en" ? "pcs" : "ks"}</option>
                <option>10 {lang === "en" ? "to" : "až"} 50 {lang === "en" ? "pcs" : "ks"}</option>
                <option>50 {lang === "en" ? "to" : "až"} 100 {lang === "en" ? "pcs" : "ks"}</option>
                <option>100 {lang === "en" ? "to" : "až"} 500 {lang === "en" ? "pcs" : "ks"}</option>
                <option>500 {lang === "en" ? "to" : "až"} 1 000 {lang === "en" ? "pcs" : "ks"}</option>
                <option>1 000 {lang === "en" ? "to" : "až"} 5 000 {lang === "en" ? "pcs" : "ks"}</option>
                <option>5 000+ {lang === "en" ? "pcs" : "ks"}</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact-date" className="block text-sm font-medium text-gray-700 mb-1.5">
                {lang === "en"
                  ? "Event date"
                  : lang === "sk"
                  ? "Termín akcie"
                  : "Termín akce"}
              </label>
              <input
                id="contact-date"
                type="date"
                name="Termin akce"
                className="input-field"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="contact-artwork" className="block text-sm font-medium text-gray-700 mb-1.5">
              {lang === "en"
                ? "Link to your artwork"
                : lang === "sk"
                ? "Odkaz na podklady"
                : "Odkaz na podklady"}
            </label>
            <input
              id="contact-artwork"
              type="text"
              inputMode="url"
              name="Odkaz na podklady"
              placeholder={
                lang === "en"
                  ? "Google Drive, WeTransfer, Dropbox…"
                  : "Úschovna, Google Drive, WeTransfer…"
              }
              className="input-field"
            />
            <p className="text-gray-400 text-xs mt-1.5">
              {lang === "en"
                ? "You can also email files to objednavky@partyskin.cz, we will match them to your inquiry."
                : lang === "sk"
                ? "Súbory môžete poslať aj e-mailom na objednavky@partyskin.cz, priradíme ich k vášmu dopytu."
                : "Soubory můžete poslat i e-mailem na objednavky@partyskin.cz, přiřadíme je k vaší poptávce."}
            </p>
          </div>

          {/* Příloha: jeden soubor do 5 MB, což je strop Web3Forms. Na tisková data je pole s odkazem výš. */}
          <div className="mb-4">
            <label htmlFor="contact-file" className="block text-sm font-medium text-gray-700 mb-1.5">
              {lang === "en"
                ? "Or attach a file"
                : lang === "sk"
                ? "Alebo priložte súbor"
                : "Nebo přiložte soubor"}
            </label>
            <input
              id="contact-file"
              type="file"
              name="attachment"
              accept=".pdf,.png,.jpg,.jpeg,.svg,.ai,.eps,.zip"
              className="input-field file:mr-3 file:rounded-md file:border-0 file:bg-brand-light file:px-3 file:py-1.5 file:text-sm file:text-brand-secondary"
            />
            <p className="text-gray-400 text-xs mt-1.5">
              {lang === "en"
                ? `One file up to ${MAX_PRILOHA_MB} MB, for example a logo or a PDF. For print data use the link field above.`
                : lang === "sk"
                ? `Jeden súbor do ${MAX_PRILOHA_MB} MB, napríklad logo alebo PDF. Na tlačové dáta použite pole s odkazom vyššie.`
                : `Jeden soubor do ${MAX_PRILOHA_MB} MB, třeba logo nebo PDF. Na tisková data použijte pole s odkazem výš.`}
            </p>
          </div>

          <div>
            <label htmlFor="contact-description" className="block text-sm font-medium text-gray-700 mb-1.5">
              {lang === "en"
                ? "Project description"
                : lang === "sk"
                ? "Popis zámeru"
                : "Popis záměru"}{" "}
              <span className="text-brand-primary">*</span>
            </label>
            <textarea
              id="contact-description"
              name="Popis zameru"
              required
              rows={5}
              placeholder={
                lang === "en"
                  ? "Describe your event and we'll get back to you within 24 hours with a custom quote."
                  : lang === "sk"
                  ? "Opíšte nám vašu akciu a ozveme sa do 24 hodín s ponukou na mieru."
                  : "Popište nám vaší akci..."
              }
              className="input-field resize-none"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
            {lang === "en" ? "By submitting you agree to our " : lang === "sk" ? "Odoslaním súhlasíte s našimi " : "Odesláním souhlasíte s našimi "}
            <Link href="/ochrana-osobnich-udaju" className="underline hover:text-brand-primary">
              {lang === "en" ? "privacy terms" : lang === "sk" ? "podmienkami ochrany osobných údajov" : "podmínkami ochrany osobních údajů"}
            </Link>.{" "}
            {lang === "en"
              ? "We'll respond within 24 hours."
              : lang === "sk"
              ? "Ozveme sa do 24 hodín."
              : "Ozveme se do 24 hodin."}
          </p>
          <button
            type="submit"
            disabled={sending}
            className="btn-primary whitespace-nowrap gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Send size={16} />
            {sending
              ? lang === "en"
                ? "Sending…"
                : lang === "sk"
                ? "Odosielam…"
                : "Odesílám…"
              : lang === "en"
              ? "Send inquiry"
              : lang === "sk"
              ? "Odoslať dopyt"
              : "Odeslat poptávku"}
          </button>
        </div>

        {error && (
          <p
            role="alert"
            className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
          >
            {error}
          </p>
        )}
      </form>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gray-50">
        <div className="container-pad">
          <FadeUp className="max-w-2xl">
            <span className="tag mb-4">
              {lang === "en" ? "Get in touch" : lang === "sk" ? "Napíšte nám" : "Napište nám"}
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-extrabold text-brand-secondary mt-3 mb-5 leading-tight">
              {lang === "en"
                ? "Get your no-obligation quote"
                : lang === "sk"
                ? "Nechajte si pripraviť nezáväznú ponuku"
                : "Nechte si připravit nezávaznou nabídku"}
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed">
              {lang === "en"
                ? "Send us your logo, artwork or just a rough idea. We'll prepare a format recommendation, quote and production timeline. We usually reply within 24 hours."
                : lang === "sk"
                ? "Pošlite nám logo, grafiku alebo len stručnú predstavu. Pripravíme odporúčanie formátu, kalkuláciu aj termín výroby. Odpovedáme spravidla do 24 hodín."
                : "Pošlete nám logo, grafiku nebo jen stručnou představu. Připravíme doporučení formátu, kalkulaci i termín výroby. Odpovídáme zpravidla do 24 hodin."}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Main content */}
      <section className="section-pad bg-white">
        <div className="container-pad">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <FadeUp className="lg:col-span-2" delay={0.1}>
              <div className="bg-white border border-gray-100 rounded-2xl p-8 ">
                <div className="mb-6">
                  <span className="tag mb-2">
                    {lang === "en"
                      ? "Contact"
                      : lang === "sk"
                      ? "Kontakt"
                      : "Kontakt"}
                  </span>
                  <h2 className="text-2xl font-display font-bold text-brand-secondary mt-2">
                    {lang === "en"
                      ? "Request a quote"
                      : lang === "sk"
                      ? "Dopytujte výrobu"
                      : "Poptejte výrobu"}
                  </h2>
                </div>
                <ContactForm />
              </div>

              <div className="mt-6 bg-brand-light border border-brand-primary/20 rounded-2xl p-6">
                <h3 className="font-display font-bold text-brand-secondary text-base mb-2">
                  {lang === "en"
                    ? "Ordering just a few pieces for yourself?"
                    : lang === "sk"
                    ? "Objednávate len pár kusov pre seba?"
                    : "Objednáváte jen pár kusů pro sebe?"}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {lang === "en"
                    ? "You don't have to wait for a quote. Pick a ready-made design or upload your own photo or logo in our consumer e-shop and order straight away."
                    : lang === "sk"
                    ? "Nemusíte čakať na ponuku. Vyberte si hotový motív alebo nahrajte vlastnú fotku či logo v našom e-shope a objednajte ihneď."
                    : "Nemusíte čekat na nabídku. Vyberte si hotový motiv nebo nahrajte vlastní fotku či logo v našem e-shopu a objednejte hned."}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  <a
                    href={
                      lang === "sk"
                        ? `https://www.partyskin.sk${UTM_B2C}`
                        : `https://www.partyskin.cz${UTM_B2C}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-primary hover:underline"
                  >
                    {lang === "en"
                      ? "Ready-made designs →"
                      : lang === "sk"
                      ? "Hotové motívy →"
                      : "Hotové motivy →"}
                  </a>
                  <a
                    href={
                      lang === "sk"
                        ? `https://www.partyskin.sk${UTM_B2C}`
                        : `https://www.partyskin.cz/tetovani-na-miru-z-fotky-a-loga/${UTM_B2C}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-primary hover:underline"
                  >
                    {lang === "en"
                      ? "Tattoos from your own photo or logo →"
                      : lang === "sk"
                      ? "Tetovačky z vlastnej fotky či loga →"
                      : "Tetovačky z vlastní fotky nebo loga →"}
                  </a>
                </div>
              </div>
            </FadeUp>

            {/* Sidebar */}
            <FadeUp delay={0.2} className="space-y-6">
              {/* Team contact card */}
              <div className="rounded-2xl bg-brand-secondary p-6 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0 border-2 border-brand-primary/60">
                    <Image src="/jana-budinova.jpg" alt="Jana Budínová, Make the Moment" fill sizes="96px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-base leading-tight">Jana Budínová</p>
                    <p className="text-white/60 text-xs mt-0.5">Make the Moment</p>
                  </div>
                </div>
                <p className="text-white/75 text-sm leading-relaxed mb-4">
                  {lang === "en"
                    ? "Our team takes care of every inquiry personally. Don't hesitate to write, even with just a rough idea. We'll get back to you within 24 hours."
                    : lang === "sk"
                    ? "Každý dopyt vybavujeme osobne. Neváhajte napísať, aj keď máte zatiaľ len hrubú predstavu. Ozveme sa do 24 hodín."
                    : "Každou poptávku vyřizujeme osobně. Neváhejte napsat, i s jen hrubou představou. Ozveme se do 24 hodin."}
                </p>
                <a
                  href="mailto:objednavky@partyskin.cz"
                  className="inline-flex items-center gap-2 bg-brand-primary text-white font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-brand-primary/90 transition-colors w-full justify-center"
                >
                  <Mail size={15} />
                  objednavky@partyskin.cz
                </a>
              </div>

              {/* Contact info */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-display font-bold text-brand-secondary text-lg mb-5">
                  {lang === "en"
                    ? "Contact information"
                    : lang === "sk"
                    ? "Kontaktné údaje"
                    : "Kontaktní údaje"}
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((info) => (
                    <div key={info.label} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-brand-primary/10 flex items-center justify-center flex-shrink-0">
                        <info.icon size={17} className="text-brand-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-0.5">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-sm font-medium text-brand-secondary hover:text-brand-primary transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-brand-secondary">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why us */}
              <div className="bg-brand-secondary rounded-2xl p-6 text-white">
                <h3 className="font-display font-bold text-white text-lg mb-4">
                  {lang === "en"
                    ? "Why customers choose us"
                    : lang === "sk"
                    ? "Prečo si nás zákazníci vyberajú"
                    : "Proč si nás zákazníci vybírají"}
                </h3>
                <div className="space-y-3">
                  {whyUsItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-white/75"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-brand-primary flex-shrink-0"
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick note */}
              <div className="border-2 border-brand-primary/20 rounded-2xl p-6 bg-brand-light">
                <p className="text-sm text-brand-secondary leading-relaxed">
                  <strong className="text-brand-primary">
                    {lang === "en" ? "Tip:" : lang === "sk" ? "Tip:" : "Tip:"}
                  </strong>{" "}
                  {lang === "en"
                    ? "The more you tell us in the first message, the more accurate offer you'll get. Don't be afraid to just share an idea, we'll help."
                    : lang === "sk"
                    ? "Čím viac nám poviete v prvom e-maile, tým presnejšiu ponuku dostanete. Nebojte sa napísať len nápad, poradíme."
                    : "Čím více nám toho sdělíte v prvním emailu, tím přesnější nabídku dostanete. Nebojte se napsat i jen nápad, poradíme."}
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Alternative contact */}
      <section className="py-16 bg-gray-50">
        <div className="container-pad">
          <FadeUp className="text-center">
            <p className="text-gray-400 text-sm mb-6">
              {lang === "en"
                ? "Prefer to call or write directly?"
                : lang === "sk"
                ? "Radšej voláte alebo píšete priamo?"
                : "Raději voláte nebo píšete přímo?"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:objednavky@partyskin.cz" className="btn-primary gap-2">
                <Mail size={18} />
                objednavky@partyskin.cz
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
