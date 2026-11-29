import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata, withAbsoluteSocialTitle } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { exploreCategories, site, homeBanners } from "@/lib/site";
import { ProductReviewsPreview } from "@/components/ProductReviewsPreview";
import { TrustBadges } from "@/components/TrustBadges";
import { loadSpiceEntities } from "@/lib/spice-data";
import { getCatalogProducts } from "@/lib/catalog-fallback";
import { faqJsonLd } from "@/lib/seo";
import { featuredBilingualName } from "@/lib/catalogue";
import { spiceStockImagePath } from "@/lib/spice-stock-images";
import { DeferredHomeRfq } from "@/components/DeferredHomeRfq";

const SHOP_TYPE_NOTES = [
  ["Whole Spices", "Cumin, cardamom, cloves, pepper and more, with their aroma intact."],
  ["Ground Spices", "Ready-to-use spices for kitchens that need consistency."],
  ["Blended Masalas", "Garam masala, sambar, chettinad and other traditional blends."],
  ["Herbs & Seasonings", "Including kasuri methi and other dried herbs."],
  ["Seeds & Grains", "Fenugreek, coriander, mustard and similar staples."],
  ["Dried Ingredients", "Dried chillies and other kitchen essentials."],
  ["Premium Range", "Selected spices for buyers looking for something special."],
  ["Bulk Spices", "Larger quantities for commercial supply."],
] as const;

const POPULAR_SPICES = [
  ["Cumin", "Warm and earthy"],
  ["Turmeric", "Available as dried fingers or powder"],
  ["Black Pepper", ""],
  ["Green Cardamom", "Sweet and aromatic"],
  ["Kashmiri Chilli", "Mild heat and deep red colour"],
  ["Clove", ""],
] as const;

const HOME_META_TITLE = "Your Sourcing Partner for Indian Spices | SpicyCenter";
const HOME_META_DESCRIPTION =
  "Share a spice sourcing requirement with SpicyCenter. We identify suitable independent Indian suppliers, compare available quotations and help connect you with the right option.";

export const metadata: Metadata = withAbsoluteSocialTitle(
  pageMetadata({
    title: HOME_META_TITLE,
    description: HOME_META_DESCRIPTION,
    path: "/",
    absoluteTitle: true,
  }),
  HOME_META_TITLE,
);

export const revalidate = 3600;

const BELOW_FOLD = "[content-visibility:auto] [contain-intrinsic-size:auto_28rem]";

/**
 * Subject center (0–1) of each 240×240 category photo, measured from non-background pixels.
 * The circle is the same aspect as the file, so object-position cannot move the subject.
 * These frames shift that subject to the circle center and scale just enough to stay covered.
 * cat-6 (premium) is already centered and keeps the default cover crop.
 */
const CATEGORY_IMAGE_FRAMES: Record<string, { x: number; y: number; scale: number }> = {
  "whole-spices": { x: 0.651, y: 0.48, scale: 1.55 },
  "ground-spices": { x: 0.606, y: 0.469, scale: 1.38 },
  "indian-masalas": { x: 0.596, y: 0.47, scale: 1.34 },
  herbs: { x: 0.586, y: 0.463, scale: 1.32 },
  seeds: { x: 0.586, y: 0.472, scale: 1.32 },
  "indian-chillies": { x: 0.546, y: 0.521, scale: 1.2 },
  "bulk-spices": { x: 0.389, y: 0.507, scale: 1.4 },
};

function categoryImageLayout(slug: string): { left: string; top: string; size: string } | null {
  const frame = CATEGORY_IMAGE_FRAMES[slug];
  if (!frame) return null;
  return {
    size: `${frame.scale * 100}%`,
    left: `${(0.5 - frame.x * frame.scale) * 100}%`,
    top: `${(0.5 - frame.y * frame.scale) * 100}%`,
  };
}

const SHIPPING_BENEFITS = [
  { label: "Worldwide delivery", icon: "globe" },
  { label: "Packaging confirmed per order", icon: "package" },
  { label: "Multiple shipping options", icon: "truck" },
  { label: "Guidance on duties and taxes", icon: "document" },
] as const;

function ShippingBenefitIcon({
  name,
  className = "h-5 w-5",
}: {
  name: (typeof SHIPPING_BENEFITS)[number]["icon"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} text-nav shrink-0`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      {name === "globe" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" d="M3 12h18" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
        </>
      ) : null}
      {name === "package" ? (
        <>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.5 12 3.5 3 8.5l9 5 9-5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.5v7l9 5 9-5v-7" />
          <path strokeLinecap="round" d="M12 13.5v7" />
        </>
      ) : null}
      {name === "truck" ? (
        <>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v10H3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h3.5L21 13.5V17h-7" />
          <circle cx="7" cy="18" r="1.4" />
          <circle cx="17" cy="18" r="1.4" />
        </>
      ) : null}
      {name === "document" ? (
        <>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l5 5v13H7V3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5" />
          <path strokeLinecap="round" d="M9 13h6M9 17h4" />
        </>
      ) : null}
    </svg>
  );
}

function ShippingBenefitList({
  className,
  itemClassName = "",
  stacked = false,
  circled = false,
}: {
  className?: string;
  itemClassName?: string;
  stacked?: boolean;
  circled?: boolean;
}) {
  return (
    <ul className={className}>
      {SHIPPING_BENEFITS.map((item) => (
        <li
          key={item.label}
          className={
            stacked
              ? `flex flex-col items-center gap-1 md:gap-1.5 min-w-0 text-center ${itemClassName}`
              : `flex items-start gap-2 min-w-0 ${itemClassName}`
          }
        >
          {circled ? (
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-nav/70">
              <ShippingBenefitIcon name={item.icon} className="h-[1.15rem] w-[1.15rem]" />
            </span>
          ) : (
            <ShippingBenefitIcon name={item.icon} />
          )}
          <span
            className={
              circled
                ? "text-[11px] font-semibold text-primary leading-tight"
                : "text-xs font-semibold text-primary leading-snug"
            }
          >
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default async function HomePage() {
  const spices = loadSpiceEntities();
  const featured = spices.filter((s) => s.featured || s.featuredKnowledge).slice(0, 10);
  const products = getCatalogProducts();
  const productCount = products.length;
  const homeFaqs = [
    {
      q: "What does SpicyCenter sell?",
      a: productCount > 0
        ? `Spices and masalas are the main catalogue: ${productCount} products, from whole and ground spices to traditional blended masalas. Rice and other food-ingredient enquiries may be discussed separately, subject to availability, and are not part of that catalogue.`
        : "Spices and masalas are the main catalogue, from whole and ground spices to traditional blended masalas. Rice and other food-ingredient enquiries may be discussed separately, subject to availability, and are not part of that catalogue.",
    },
    {
      q: "Who can buy from SpicyCenter?",
      a: "Businesses can send an enquiry. The form asks for your name, a way to reply, the product and the destination.",
    },
    {
      q: "Why don’t you show prices on the website?",
      a: "Because the right price depends on the grade, crop, packaging, quantity and destination. A fixed price on a page rarely matches a real order. Send an enquiry and we will give you a quote based on what you actually need.",
    },
    {
      q: "What quantities can I order?",
      a: "Packaging size will be as per your requirement and availability.",
    },
    {
      q: "Do you deliver to the UK and Europe?",
      a: "Yes. We deliver to the UK, Europe, the Middle East and other countries worldwide. Delivery timing and shipping cost are confirmed in your quote.",
    },
    {
      q: "Who pays customs duties and import taxes?",
      a: "Duties and taxes depend on your country and the type of product. We guide you through them when we send your quote.",
    },
    {
      q: "How are single spices and blends described?",
      a: "A single spice is sold as that spice. A blend is named as a blend.",
    },
    {
      q: "Where do your spices come from?",
      a: "Our spices are sourced from India. Where a lot supports it, we mention the growing region in the spice guides.",
    },
    {
      q: "Do you sell masala blends as well as single spices?",
      a: "Yes. Along with single spices, we supply traditional blends such as garam masala, sambar masala and chettinad masala.",
    },
    {
      q: "How do I request a quote?",
      a: `Fill out the enquiry form with the spices, quantity and destination, or message us on WhatsApp or at ${site.contactEmail}. Our team will reply with availability and details.`,
    },
  ];

  return (
    <div>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      <section className="border-b border-[#e6d5bc] bg-cream lg:flex lg:h-[calc(100dvh-11rem)] lg:max-h-[calc(100dvh-11rem)] lg:min-h-0 lg:overflow-hidden">
        <div className="grid w-full items-center lg:h-full lg:min-h-0 lg:grid-cols-2 lg:gap-8 lg:px-8 xl:px-12">
          <div className="order-2 flex flex-col justify-center px-4 py-6 sm:px-6 sm:py-8 lg:order-1 lg:max-h-full lg:overflow-y-auto lg:px-4 lg:py-4">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-nav">Independent Indian spice sourcing</p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.45rem] leading-[1.15] text-primary">
              Your Sourcing Partner for Indian Spices
            </h1>
            <p className="mt-3 text-base leading-relaxed text-earth sm:text-lg">
              Share your requirements, discover suitable Indian spice suppliers, compare available quotations and connect with the right sourcing partners.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              SpicyCenter does not manufacture spices or hold them as its own stock. Availability, specifications, certificates and prices are confirmed with the selected supplier.
            </p>
            <div className="mt-4 flex flex-col flex-wrap gap-3 sm:flex-row">
              <a href="#requirement" className="btn-primary w-full justify-center bg-nav px-5 py-3 text-sm font-semibold sm:!w-auto">Submit Your Requirement</a>
              <Link href="/spices" className="inline-flex w-full items-center justify-center rounded-lg border border-primary/30 bg-paper px-5 py-3 text-sm font-semibold text-primary hover:border-nav hover:text-nav sm:w-auto">Explore Our Products</Link>
            </div>
            <div className="mt-4 rounded-2xl border border-[#e6d5bc] bg-paper p-4 shadow-card">
              <p className="font-serif text-xl text-primary">What you can expect</p>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-earth">
                <li>A written requirement, not a published list price.</li>
                <li>Supplier options compared only where quotations exist.</li>
                <li>Unknown details marked as pending confirmation.</li>
              </ul>
            </div>
          </div>
          <div className="order-1 flex items-center bg-[#2c1810] lg:hidden">
            <Image
              src={homeBanners[0].src}
              alt={homeBanners[0].alt}
              width={1024}
              height={384}
              priority
              sizes="100vw"
              quality={75}
              className="h-auto w-full object-contain object-center"
            />
          </div>
          <div className="hidden h-full min-h-0 min-w-0 items-center justify-center lg:order-2 lg:flex">
            <Image
              src="/images/banner-desktop.jpg"
              alt={homeBanners[0].alt}
              width={935}
              height={1024}
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={75}
              className="h-auto max-h-full w-auto max-w-full rounded-2xl object-contain object-center shadow-card"
            />
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-12">
        <h2 className="font-serif text-2xl sm:text-3xl text-primary">How sourcing works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {[
            ["1", "Share Your Requirement", "Tell us the product, quantity and specification."],
            ["2", "Confirm Specifications", "We clarify grade, quality, packaging and destination."],
            ["3", "Find Suitable Vendors", "We look for relevant independent suppliers."],
            ["4", "Compare Available Quotations", "We compare price, MOQ, specifications and timelines that suppliers actually provide."],
            ["5", "Connect and Coordinate", "We connect you with the selected vendor and coordinate only the agreed scope."],
          ].map(([step, title, text]) => (
            <li key={step} className="card-spice p-4">
              <p className="font-serif text-2xl text-nav">{step}</p>
              <h3 className="mt-2 font-semibold text-primary">{title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="requirement" className="bg-beige/60 border-y border-[#e6d5bc]">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h2 className="font-serif text-2xl sm:text-3xl text-primary">Submit your requirement</h2>
          <p className="mt-3 text-muted leading-relaxed">Tell us the product and how to reach you. Packaging size will be as per your requirement and availability.</p>
          <div className="mt-6">
            <DeferredHomeRfq products={spices.map((spice) => spice.canonicalName)} />
          </div>
        </div>
      </section>

      <section className={`border-b border-[#e6d5bc] bg-beige/70 ${BELOW_FOLD}`}>
        <div className="w-full px-4 py-6 md:py-8 grid md:grid-cols-2 gap-6 md:gap-10">
          <div>
            <h2 className="font-serif text-[1.35rem] sm:text-[1.5rem] md:text-[1.7rem] text-primary leading-snug">
              Single Spices and Traditional Blends
            </h2>
            <p className="mt-3 text-sm md:text-base text-primary leading-relaxed">
              When you buy a single spice from us, it is that spice and nothing else. We do not describe a blend as a single spice. Traditional blends, such as garam masala, are named and sold as blends. Spices in the catalogue are sourced from India.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-[1.35rem] sm:text-[1.5rem] md:text-[1.7rem] text-primary leading-snug">
              Packaging
            </h2>
            <p className="mt-3 text-sm md:text-base text-primary leading-relaxed">
              Packaging size will be as per your requirement and availability.
            </p>
          </div>
        </div>
      </section>

      <section className={`w-full px-4 py-10 md:py-14 ${BELOW_FOLD}`}>
        <div className="text-center mb-8">
          <p className="spice-kicker">Spice-market collection</p>
          <h2 className="font-serif text-[1.35rem] sm:text-[1.5rem] md:text-[1.7rem] text-primary mt-2 leading-snug">Shop by Spice Type</h2>
          <p className="mt-3 text-sm md:text-base text-muted leading-relaxed">
            {productCount > 0
              ? `Browse ${productCount} spices by category.`
              : "Browse the catalogue by category."}
          </p>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2 sm:gap-4">
          {exploreCategories.map((c) => {
            const frame = categoryImageLayout(c.slug);
            return (
            <Link key={c.slug} href={c.href} className="flex flex-col items-center text-center group min-w-0">
              <span className="relative h-14 w-14 sm:h-[4.25rem] sm:w-[4.25rem] md:h-24 md:w-24 rounded-full overflow-hidden border-[3px] border-paper shadow-card ring-1 ring-[#e6d5bc] group-hover:ring-nav">
                {frame ? (
                  <Image
                    src={c.image}
                    alt=""
                    width={240}
                    height={240}
                    sizes="96px"
                    className="absolute max-w-none"
                    style={{ width: frame.size, height: frame.size, left: frame.left, top: frame.top }}
                  />
                ) : (
                  <Image src={c.image} alt="" fill className="object-cover" sizes="96px" />
                )}
              </span>
              <span className="mt-2 text-[11px] md:text-xs font-semibold text-primary leading-tight break-words">{c.name}</span>
            </Link>
            );
          })}
        </div>
        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SHOP_TYPE_NOTES.map(([name, text]) => (
            <li key={name} className="min-w-0 rounded-lg border border-[#e6d5bc] bg-[#fbf6ee] px-3 py-3 sm:px-4 sm:py-4">
              <h3 className="font-serif text-base text-primary leading-snug">{name}</h3>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <h3 className="font-serif text-xl sm:text-2xl text-primary leading-snug">Popular Spices</h3>
          <ul className="mt-4 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
            {POPULAR_SPICES.map(([name, note]) => (
              <li key={name} className="min-w-0 rounded-lg border border-[#e6d5bc] bg-beige/50 px-3 py-2.5 text-sm leading-snug text-primary">
                <span className="font-semibold">{name}</span>
                {note ? <span className="text-muted"> — {note}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`bg-beige/50 border-y border-[#e6d5bc] ${BELOW_FOLD}`}>
        <div className="w-full px-4 py-14">
        <h2 className="font-serif text-[1.35rem] sm:text-[1.5rem] md:text-[1.7rem] text-primary text-center mb-8 leading-snug">
          Indian masalas, bulk packs and recipes
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
        {[
          { href: "/spices/indian-masalas", img: "/images/promo-masalas.jpg", title: "Indian masalas", text: "Traditional blends for authentic taste.", cta: "Shop masalas →" },
          { href: "/enquiry", img: "/images/promo-bulk.jpg", title: "Enquire for bulk packs", text: "For restaurants, importers, distributors and commercial kitchens.", cta: "Enquire Now →" },
          { href: "/recipes", img: "/images/promo-recipes.jpg", title: "Recipes with spices", text: "Turn everyday meals into something special.", cta: "View recipes →" },
        ].map((card) => (
          <Link key={card.href} href={card.href} className="card-spice overflow-hidden group">
            <span className="relative block h-44 sm:h-56">
              <Image src={card.img} alt="" fill quality={55} className="object-cover group-hover:scale-[1.03] transition" sizes="(max-width: 768px) 100vw, 33vw" />
              <span className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
              <h3 className="absolute bottom-3 left-4 right-4 font-serif text-2xl font-normal text-paper">{card.title}</h3>
            </span>
            <span className="block p-5">
              <span className="text-sm text-muted block">{card.text}</span>
              <span className="text-nav font-semibold text-sm mt-3 inline-block">{card.cta}</span>
            </span>
          </Link>
        ))}
        </div>
        </div>
      </section>

      <section className={`w-full px-4 py-14 ${BELOW_FOLD}`}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-3">
          <div>
            <p className="spice-kicker">From the spice kitchen</p>
            <h2 className="spice-heading text-[1.35rem] sm:text-[1.5rem] md:text-[1.7rem] mt-2 leading-snug">
              {productCount > 0
                ? `Explore ${productCount} Indian spice products`
                : "Explore Indian spices"}
            </h2>
          </div>
          <Link href="/spices" className="text-nav font-semibold shrink-0">View catalogue →</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((s) => {
            const bilingual = featuredBilingualName(s.canonicalName, s.slug);
            return (
            <Link key={s.id} href={`/spices/${s.slug}`} className="card-spice overflow-hidden">
              <span className="relative block aspect-[4/3] w-full bg-beige">
                <Image
                  src={spiceStockImagePath(`${s.slug} ${s.canonicalName}`)}
                  alt={s.canonicalName}
                  fill
                  quality={60}
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </span>
              <span className="block p-5">
              <h3 className="font-serif text-xl font-normal text-primary">{s.canonicalName}</h3>
              {bilingual ? (
                <p className="text-sm text-muted" lang="ar" dir="rtl">
                  {bilingual.english} — {bilingual.arabic}
                </p>
              ) : null}
              <p className="text-sm text-muted">{s.hindiName} {s.botanicalName ? `· ${s.botanicalName}` : ""}</p>
              <p className="mt-2 text-sm">{s.shortDescription}</p>
              <p className="mt-2 text-xs text-muted">Origin: India</p>
              </span>
            </Link>
            );
          })}
        </div>
      </section>

      <section className={`w-full px-4 py-14 ${BELOW_FOLD}`}>
        <h2 className="spice-heading text-[1.35rem] sm:text-[1.5rem] md:text-[1.7rem] mt-2 mb-3 leading-snug">Why Buyers Enquire with Us</h2>
        <p className="text-muted mb-6">
          Most spice websites show one price for one pack size and leave you to guess the rest. We do it differently, because real wholesale does not work that way.
        </p>
        <TrustBadges className="mb-8" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            ["Tell us your quantity", "Say how much you need in the enquiry. We reply with the options for that order."],
            ["Your price is for your order", "Grade, crop, packaging and destination all change the final number, so we confirm it in our reply instead of showing a list price that will not match your lot."],
            ["We know who we are talking to", "The enquiry asks for your company and the type of request — a commercial order, a sample request or a generic product enquiry — so the reply fits that enquiry."],
            ["Whole spices and masalas, one catalogue", "Single spices and traditional blends sit together, each with its own photograph."],
            ["Delivery is planned with you", "We do not print a delivery date on a product page. Timing is confirmed in your quote, for whichever country you name."],
          ].map(([t, d]) => (
            <div key={t} className="card-spice p-5">
              <h3 className="font-semibold text-primary">{t}</h3>
              <p className="text-sm text-muted mt-2">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`w-full px-4 py-6 md:py-8 ${BELOW_FOLD}`}>
        <div className="card-spice relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 z-0 md:hidden" aria-hidden="true">
            <Image
              src="/images/global-shipping-banner.jpg"
              alt=""
              fill
              quality={45}
              className="object-cover object-[82%_center]"
              sizes="100vw"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-[#fbf6ee] from-[40%] via-[#fbf6ee]/88 via-[62%] to-transparent to-[78%]" />
          </div>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] items-stretch">
            <div className="relative z-10 flex flex-col justify-center bg-transparent md:bg-[#fbf6ee] px-4 pt-5 pb-4 sm:px-5 sm:py-5 md:px-8 md:py-6 min-w-0">
              <p className="spice-kicker text-[11px] tracking-[0.16em] sm:tracking-[0.16em] flex items-center gap-3">
                Shipping & Delivery
                <span className="block h-px w-12 md:w-10 bg-nav" aria-hidden="true" />
              </p>
              <h2 className="font-serif text-[1.7rem] sm:text-[1.8rem] md:text-[1.5rem] text-primary mt-2 leading-[1.12] md:leading-snug max-w-[13.5rem] md:max-w-none">
                Global Shipping, Made Simple
              </h2>
              <p className="mt-3 md:mt-2.5 text-[0.92rem] md:text-[0.98rem] leading-[1.55] md:leading-relaxed text-primary max-w-[13.75rem] md:max-w-xl">
                We deliver spices, masalas and herbs to customers across India, the UK, Europe and worldwide.
              </p>
              <p className="mt-2.5 md:mt-2 text-[0.92rem] md:text-[0.98rem] leading-[1.55] md:leading-relaxed text-primary max-w-[13.75rem] md:max-w-xl">
                Shipping charges depend on your order quantity, destination and shipping method. Packaging options are confirmed according to the product and the order requirements. With your quote, our team will confirm the available options, the rates, and any duties or taxes that may apply.
              </p>
              <ShippingBenefitList stacked className="hidden md:grid grid-cols-4 gap-3 mt-4" />
              <ShippingBenefitList
                stacked
                circled
                itemClassName="border-r border-[#e6d5bc] last:border-r-0 px-0.5"
                className="grid grid-cols-4 gap-0 mt-4 w-[74%] md:hidden"
              />
            </div>
            <div className="relative hidden md:block md:h-auto md:min-h-[14rem] lg:min-h-[16rem] overflow-hidden bg-[#fbf6ee]">
              <Image
                src="/images/global-shipping-banner.jpg"
                alt=""
                fill
                quality={45}
                className="object-cover object-[68%_center]"
                sizes="45vw"
              />
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-[38%] bg-gradient-to-r from-[#fbf6ee] via-[#fbf6ee]/50 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

      </section>

      <section className={`w-full px-4 py-6 md:py-8 ${BELOW_FOLD}`}>
        <div className="card-spice overflow-hidden">
          <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:grid-cols-2 items-stretch">
            <div className="relative z-10 flex flex-col items-start justify-center bg-[#fbf6ee] px-4 py-4 sm:px-5 sm:py-5 md:px-8 md:py-6 min-w-0">
              <h2 className="spice-heading text-[1.2rem] sm:text-[1.35rem] md:text-[1.5rem] leading-snug">Ready to Order? Tell Us What You Need</h2>
              <p className="mt-2.5 text-[0.9rem] md:text-[0.98rem] leading-[1.5] md:leading-relaxed text-primary">
                Send us your requirements: the spices you want, the quantity, and where it needs to go. Our team will get back to you with availability and details.
              </p>
              <Link href="/enquiry" className="btn-primary mt-3 md:mt-4 !w-auto px-4 py-2 md:px-5 md:py-2.5 text-sm font-semibold">Request a Wholesale Quote →</Link>
            </div>
            <div className="relative min-h-[11rem] md:min-h-[13.5rem] lg:min-h-[15rem] overflow-hidden bg-[#fbf6ee]">
              <Image
                src="/images/tell-us-what-you-need-spices.png"
                alt=""
                fill
                quality={60}
                className="object-cover object-[80%_center] md:object-[82%_center]"
                sizes="(max-width: 768px) 45vw, 50vw"
              />
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-[#fbf6ee] via-[#fbf6ee]/70 to-transparent md:hidden"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-[42%] bg-gradient-to-r from-[#fbf6ee] via-[#fbf6ee]/55 to-transparent md:block"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={`w-full px-4 py-14 ${BELOW_FOLD}`}>
        <h2 className="spice-heading text-[1.35rem] sm:text-[1.5rem] md:text-[1.7rem] leading-snug">Frequently Asked Questions</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {homeFaqs.map((faq) => (
            <div key={faq.q} className="card-spice p-5">
              <h3 className="font-semibold text-primary">{faq.q}</h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`w-full px-4 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-14 ${BELOW_FOLD}`}>
        <h2 className="spice-heading text-2xl sm:text-3xl mb-4">Customer reviews</h2>
        <ProductReviewsPreview />
      </section>
    </div>
  );
}
