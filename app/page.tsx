import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CheckCircle2,
  Clock3,
  Facebook,
  Info,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Shirt,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Timer,
  Wind,
  Zap,
} from "lucide-react";
import { MobileNav } from "@/components/mobile-nav";
import { BackToTop } from "@/components/back-to-top";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice, fullServiceRates, selfServiceRates, serviceSurcharges } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const business = {
  name: "NTA Lavamos Laundry Shop",
  address: "9968+PPX, Poblacion Road, Bato, Camarines Sur, Philippines",
  phone: "+63 905 563 0585",
  phoneHref: "tel:+639055630585",
  hours: "Daily, 7:00 AM – 7:00 PM",
  facebook: "https://www.facebook.com/profile.php?id=100090370825470",
};

const serviceHighlights = [
  {
    title: "Wash, Dry & Fold",
    description: "Complete drop-off laundry care with detergent and fabcon options.",
    icon: Shirt,
  },
  {
    title: "Self-Service",
    description: "Use our commercial washers and dryers at your own pace.",
    icon: SlidersHorizontal,
  },
  {
    title: "Heavy & Comforters",
    description: "Dedicated loads for denim, towels, curtains, and comforters.",
    icon: BedDouble,
  },
  {
    title: "Rush Service",
    description: "Priority queue processing available for +₱50 per load.",
    icon: Timer,
  },
] as const;

const howItWorksSteps = [
  {
    step: "1",
    title: "Visit or Call Ahead",
    description: "Drop by Poblacion Road or call us to check machine availability.",
  },
  {
    step: "2",
    title: "Drop Off or Self-Serve",
    description: "Choose full-service wash, dry & fold or run the machines yourself.",
  },
  {
    step: "3",
    title: "Get Fresh Clothes",
    description: "Pick up clean, fresh, and neatly folded laundry ready to wear.",
  },
] as const;

const whyChoosePoints = [
  "Full-service drop-off & self-service options",
  "Clean commercial washers and dryers",
  "Transparent per-load pricing with no hidden fees",
  "Convenient Poblacion Road location in Bato",
] as const;

const loadCapacities = [
  {
    title: "Light load",
    capacity: "8 kg",
    description: "T-shirts, shorts, underwear, thin pajamas, blouses and other lightweight garments.",
    icon: Wind,
    accent: "bg-brand-blue-soft text-primary",
  },
  {
    title: "Standard mixed load",
    capacity: "7 kg",
    description: "A combination of light and regular garments such as shirts, pants and pajamas.",
    icon: Shirt,
    accent: "bg-brand-blue-soft text-primary",
  },
  {
    title: "Heavy load",
    capacity: "7 kg",
    description: "Jeans, denim clothing, towels, curtains, hoodies, sweatshirts and jackets.",
    icon: Layers,
    accent: "bg-brand-red-soft text-brand-red",
  },
  {
    title: "Comforter",
    capacity: "1 piece",
    description: "One comforter per load for thorough washing and drying.",
    icon: BedDouble,
    accent: "bg-brand-blue-soft text-primary",
  },
] as const;

const mapQuery = encodeURIComponent(business.name + ", " + business.address);
const mapEmbed = "https://www.google.com/maps?q=" + mapQuery + "&t=k&z=18&output=embed";
const mapLink = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(business.name + ", " + business.address);

export default function Home() {
  return (
    <main id="top" className="overflow-x-clip bg-white">
      <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-white/95 backdrop-blur-md">
        <div className="container relative flex h-[76px] items-center justify-between gap-4">
          <Link href="#top" className="flex items-center gap-2.5 rounded-xl" aria-label="NTA Lavamos home">
            <Image
              src="/lavamos%20logo.jpg"
              alt="NTA Lavamos Laundry Shop logo"
              width={96}
              height={54}
              priority
              className="h-11 w-auto rounded-lg object-contain"
            />
            <span className="hidden leading-tight sm:block">
              <strong className="block text-base font-extrabold tracking-tight text-brand-deep">NTA Lavamos</strong>
              <span className="block text-[11px] font-semibold text-muted-foreground">Laundry Shop · Bato</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 text-sm font-semibold text-brand-deep lg:flex">
            <Link className="rounded-full px-3.5 py-2 transition-colors hover:bg-brand-blue-soft/70 hover:text-primary" href="#top">
              Home
            </Link>
            <Link className="rounded-full px-3.5 py-2 transition-colors hover:bg-brand-blue-soft/70 hover:text-primary" href="#services">
              Services
            </Link>
            <Link className="rounded-full px-3.5 py-2 transition-colors hover:bg-brand-blue-soft/70 hover:text-primary" href="#pricing">
              Pricing
            </Link>
            <Link className="rounded-full px-3.5 py-2 transition-colors hover:bg-brand-blue-soft/70 hover:text-primary" href="#about">
              Our Shop
            </Link>
            <Link className="rounded-full px-3.5 py-2 transition-colors hover:bg-brand-blue-soft/70 hover:text-primary" href="#visit">
              Location
            </Link>
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={business.phoneHref}
              className={buttonVariants({ variant: "default", size: "sm" })}
            >
              Call the Shop
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <MobileNav facebookHref={business.facebook} phoneHref={business.phoneHref} />
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#E8F2FF] via-[#F5FAFF] to-[#DCEBFF] pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28">
        <div className="container relative z-10 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-[590px]">
            <Badge variant="secondary" className="shadow-sm">
              Clean Clothes. Lighter Days.
            </Badge>

            <h1 className="mt-5 text-[clamp(2rem,7.6vw,4.15rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-brand-deep sm:mt-6">
              Fresh, Clean Laundry{" "}
              <span className="block text-primary">in Bato, Cam.&nbsp;Sur</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:mt-5 sm:text-base sm:leading-7">
              Fresh, clean, and neatly folded clothes — with full-service drop-off and self-service machines along Poblacion Road.
            </p>

            <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={business.phoneHref}
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "w-full shadow-soft sm:w-auto")}
              >
                Call the Shop
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <Link
                href="#pricing"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "w-full sm:w-auto")}
              >
                View Pricing
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3.5 border-t border-border/70 pt-6 sm:mt-10 sm:max-w-lg sm:grid-cols-3 sm:gap-5">
              <div className="flex items-center gap-2.5 sm:items-start">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-blue-soft text-primary sm:mt-0.5 sm:h-7 sm:w-7">
                  <Zap size={14} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-brand-deep">Fast Service</p>
                  <p className="text-xs text-muted-foreground sm:text-[11px]">Regular &amp; Rush</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:items-start">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-blue-soft text-primary sm:mt-0.5 sm:h-7 sm:w-7">
                  <ShieldCheck size={14} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-brand-deep">Clean Care</p>
                  <p className="text-xs text-muted-foreground sm:text-[11px]">Wash · Dry · Fold</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 sm:items-start">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-blue-soft text-primary sm:mt-0.5 sm:h-7 sm:w-7">
                  <Smile size={14} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-brand-deep">Affordable</p>
                  <p className="text-xs text-muted-foreground sm:text-[11px]">From ₱10 – ₱190</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="mb-3 flex items-center justify-center gap-2 sm:justify-end sm:pr-2">
              <Sparkles size={18} className="shrink-0 text-primary/70" aria-hidden="true" />
              <p className="font-hand -rotate-1 text-center text-xl font-bold text-brand-navy sm:-rotate-2 sm:text-right sm:text-2xl">
                We do the laundry, so you don&apos;t have to!
              </p>
            </div>
            <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-soft">
              <Image
                src="/lavamos%20shop.jpg"
                alt="Commercial washer and dryer machines inside NTA Lavamos Laundry Shop"
                width={1024}
                height={1365}
                priority
                sizes="(max-width: 1023px) calc(100vw - 2.5rem), 520px"
                className="h-[290px] w-full object-cover sm:h-[370px] lg:h-[420px]"
              />
              <div className="absolute bottom-3 left-3 right-3 flex flex-col items-start gap-1 rounded-2xl bg-white/95 px-4 py-2.5 shadow-card backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-deep">
                  <MapPin size={14} className="shrink-0 text-primary" aria-hidden="true" />
                  <span>Poblacion Road, Bato</span>
                </div>
                <span className="text-[11px] font-semibold text-primary">{business.hours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none" aria-hidden="true">
          <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-8 w-full sm:h-12" preserveAspectRatio="none">
            <path d="M0 40C240 80 480 0 720 32C960 64 1200 12 1440 42V72H0V40Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      <section id="services" className="bg-white py-14 sm:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary">Our Services</Badge>
            <h2 className="mt-3.5 text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Comprehensive Laundry Services
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              From everyday clothes to comforters and rush loads, we&apos;ve got you covered.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviceHighlights.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.title} className="rounded-2xl border border-border/70 bg-white p-6 text-center shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-soft">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-blue-soft text-primary">
                    <Icon size={26} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-brand-deep">{service.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                    {service.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl border border-[#CFE3FF] bg-[#E8F2FF] px-6 py-10 sm:mt-14 sm:px-10 sm:py-12">
            <div className="text-center">
              <h3 className="text-2xl font-extrabold tracking-tight text-brand-deep sm:text-3xl">How It Works</h3>
              <p className="mt-1.5 text-sm font-medium text-muted-foreground">It&apos;s quick and easy!</p>
            </div>

            <div className="mt-8 grid items-start gap-8 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4">
              {howItWorksSteps.map((item, index) => (
                <div key={item.step} className="contents">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-extrabold text-white shadow-sm">
                        {item.step}
                      </span>
                      <h4 className="text-base font-extrabold text-brand-deep">{item.title}</h4>
                    </div>
                    <p className="mt-2 max-w-[230px] text-xs leading-5 text-muted-foreground sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                  {index < howItWorksSteps.length - 1 && (
                    <div className="hidden items-center justify-center pt-1 text-primary/40 md:flex" aria-hidden="true">
                      <ArrowRight size={22} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="border-y border-[#DCE8F7] bg-[#EDF4FC] py-14 sm:py-20">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary">Transparent Rates</Badge>
            <h2 className="mt-3.5 text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
              Simple, Affordable Pricing
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              Choose full-service drop-off or self-service machines with clear per-load rates.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Card className="flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-white shadow-card">
              <div className="flex items-center justify-between gap-4 bg-brand-red px-6 py-5 text-white">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">Full-service</h3>
                  <p className="mt-0.5 text-sm text-white/90">Wash, dry and fold</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/15">
                  <Sparkles size={20} aria-hidden="true" />
                </span>
              </div>
              <CardContent className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <ul className="divide-y divide-border/80">
                  {fullServiceRates.map((rate) => (
                    <li key={rate.id} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                      <span className="font-semibold text-brand-deep">{rate.label}</span>
                      <strong className="whitespace-nowrap text-lg font-extrabold tabular-nums text-brand-red">
                        {formatPrice(rate.price)}
                      </strong>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-brand-red-soft p-3.5 text-xs leading-5 text-brand-red">
                  <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>For detergent and fabcon add-ons, refer to the shop&apos;s price list.</span>
                </p>
              </CardContent>
            </Card>

            <Card className="flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-white shadow-card">
              <div className="flex items-center justify-between gap-4 bg-primary px-6 py-5 text-white">
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">Self-service</h3>
                  <p className="mt-0.5 text-sm text-white/90">Select the machine service you need</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/15">
                  <SlidersHorizontal size={20} aria-hidden="true" />
                </span>
              </div>
              <CardContent className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <ul className="divide-y divide-border/80">
                  {selfServiceRates.map((rate) => (
                    <li key={rate.id} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                      <span className="font-semibold text-brand-deep">{rate.label}</span>
                      <strong className="whitespace-nowrap text-lg font-extrabold tabular-nums text-primary">
                        {formatPrice(rate.price)}
                      </strong>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-brand-blue-soft p-3.5 text-xs leading-5 text-brand-deep">
                  <Info size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>Available upon request and subject to machine availability and laundry volume.</span>
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="rounded-3xl border border-border/70 bg-white shadow-card">
              <CardContent className="p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Service turnaround</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-primary/15 bg-brand-blue-soft/60 p-5">
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-primary shadow-sm">
                        <Clock3 size={16} aria-hidden="true" />
                      </span>
                      <h3 className="font-bold text-brand-deep">Regular service</h3>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold text-primary">No extra fee</p>
                    <p className="mt-2.5 text-xs leading-5 text-muted-foreground">
                      Processed according to the regular queue. Same-day service may be available when daily capacity allows. During peak periods, orders may be scheduled for next-day or later pickup.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-brand-red/15 bg-brand-red-soft p-5">
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-brand-red shadow-sm">
                        <Zap size={16} aria-hidden="true" />
                      </span>
                      <h3 className="font-bold text-brand-deep">Rush service</h3>
                    </div>
                    <p className="mt-3 text-2xl font-extrabold tabular-nums text-brand-red">
                      +{formatPrice(serviceSurcharges.rush.amount)} / {serviceSurcharges.rush.unit}
                    </p>
                    <p className="mt-2.5 text-xs leading-5 text-muted-foreground">
                      {serviceSurcharges.rush.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-border/70 bg-white shadow-card">
              <CardContent className="p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Laundry load capacity</p>
                <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {loadCapacities.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="rounded-2xl border border-border/80 bg-[#F9FCFF] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-brand-deep">{item.title}</p>
                          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${item.accent}`}>
                            <Icon size={16} aria-hidden="true" />
                          </span>
                        </div>
                        <p className="mt-1.5 text-2xl font-extrabold tabular-nums text-primary">{item.capacity}</p>
                        <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{item.description}</p>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-muted-foreground">
                  <Info size={14} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    <strong className="text-brand-deep">Important:</strong> Load capacity may be reduced depending on size, thickness, weight and type of laundry to ensure proper washing and drying.
                  </span>
                </p>
              </CardContent>
            </Card>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-muted-foreground">
            Please contact NTA Lavamos to confirm availability and any current price-list updates before visiting.
          </p>
        </div>
      </section>

      <section id="about" className="bg-white py-14 sm:py-20">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-white shadow-card">
              <Image
                src="/lavamos%20shop%201.jpg"
                alt="Laundry machines, customer weighing scale and shop interior at NTA Lavamos Laundry Shop"
                width={1400}
                height={1050}
                sizes="(max-width: 1023px) calc(100vw - 2.5rem), 560px"
                className="h-[280px] w-full object-cover sm:h-[360px]"
              />
            </div>

            <div>
              <Badge variant="secondary">Why Choose NTA Lavamos?</Badge>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
                More Than Just Laundry
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                We keep your everyday clothes, towels, and comforters fresh and clean with dependable machines and friendly neighborhood service.
              </p>

              <ul className="mt-6 space-y-3.5">
                {whyChoosePoints.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm font-semibold text-brand-deep sm:text-base">
                    <CheckCircle2 size={20} className="shrink-0 text-primary" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0C3B75] via-[#0F498F] to-[#155DB5] px-6 py-8 text-white shadow-soft sm:px-10 sm:py-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <div className="hidden h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-white/25 bg-white/10 sm:block">
                  <Image
                    src="/lavamos%20shop.jpg"
                    alt=""
                    width={160}
                    height={160}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Ready for fresher clothes?</h3>
                  <p className="mt-1.5 max-w-xl text-sm text-white/85 sm:text-base">
                    Visit NTA Lavamos on Poblacion Road today or call ahead at {business.phone}.
                  </p>
                </div>
              </div>

              <a
                href={business.phoneHref}
                className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-7 text-sm font-bold text-[#0C3B75] shadow-sm transition-all duration-150 hover:bg-[#E8F2FF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C3B75] md:w-auto"
              >
                Call the Shop
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="visit" className="border-t border-[#DCE8F7] bg-[#EDF4FC] py-14 sm:py-20">
        <div className="container">
          <div className="grid overflow-hidden rounded-3xl border border-border/80 bg-white shadow-card lg:grid-cols-[0.82fr_1.18fr]">
            <div className="p-6 sm:p-10 lg:p-12">
              <Badge variant="secondary">Find the Shop</Badge>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
                Visit <span className="text-primary">NTA Lavamos.</span>
              </h2>
              <div className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-blue-soft text-primary">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="block text-sm text-brand-deep">Address</strong>
                    <span className="mt-0.5 block text-sm leading-6 text-muted-foreground">{business.address}</span>
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-blue-soft text-primary">
                    <Clock3 size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="block text-sm text-brand-deep">Opening hours</strong>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{business.hours}</span>
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-blue-soft text-primary">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="block text-sm text-brand-deep">Phone</strong>
                    <a className="mt-0.5 inline-block text-sm font-bold text-primary hover:underline" href={business.phoneHref}>
                      {business.phone}
                    </a>
                  </span>
                </div>
              </div>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "mt-8 w-full sm:w-auto")}
              >
                Open in Google Maps
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="h-[300px] bg-brand-blue-soft sm:h-[380px] lg:h-auto lg:min-h-[440px]">
              <iframe
                title="Interactive Google Map showing NTA Lavamos Laundry Shop in Bato, Camarines Sur"
                src={mapEmbed}
                width="100%"
                height="100%"
                className="h-full min-h-[300px] w-full border-0 sm:min-h-[380px] lg:min-h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B2545] text-white">
        <div className="container py-12 pb-20 sm:py-14 sm:pb-14">
          <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr] lg:gap-12">
            <div>
              <Link
                href="#top"
                className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545]"
                aria-label="NTA Lavamos home"
              >
                <Image
                  src="/lavamos%20logo.jpg"
                  alt="NTA Lavamos Laundry Shop logo"
                  width={96}
                  height={54}
                  className="h-11 w-auto rounded-lg object-contain"
                />
                <span className="leading-tight">
                  <strong className="block text-base font-extrabold tracking-tight text-white">NTA Lavamos</strong>
                  <span className="block text-[11px] font-semibold text-white/70">Laundry Shop · Bato</span>
                </span>
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
                Your neighborhood laundry shop in Bato, Camarines Sur. Full-service wash, dry &amp; fold and self-service machines.
              </p>
              <a
                href={business.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit NTA Lavamos on Facebook"
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-bold text-white transition hover:border-brand-cyan/60 hover:bg-white/15 hover:text-brand-cyan"
              >
                <Facebook size={15} aria-hidden="true" />
                Follow us on Facebook
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <nav aria-label="Footer navigation">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC0FF]">Explore</h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-white/80">
                <li>
                  <Link className="transition-colors hover:text-[#7CC0FF]" href="#top">Home</Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#7CC0FF]" href="#services">Services</Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#7CC0FF]" href="#pricing">Pricing</Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#7CC0FF]" href="#about">Our Shop</Link>
                </li>
                <li>
                  <Link className="transition-colors hover:text-[#7CC0FF]" href="#visit">Location</Link>
                </li>
              </ul>
            </nav>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#7CC0FF]">Visit or Contact</h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-[#7CC0FF]" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold text-white">Address</span>
                    <a
                      href={mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block leading-6 text-white/75 transition-colors hover:text-[#7CC0FF]"
                    >
                      Poblacion Road, Bato, Camarines Sur
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={17} className="mt-0.5 shrink-0 text-[#7CC0FF]" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold text-white">Phone</span>
                    <a
                      href={business.phoneHref}
                      className="mt-0.5 inline-block text-white/75 transition-colors hover:text-[#7CC0FF]"
                    >
                      {business.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock3 size={17} className="mt-0.5 shrink-0 text-[#7CC0FF]" aria-hidden="true" />
                  <div>
                    <span className="block font-semibold text-white">Opening hours</span>
                    <span className="mt-0.5 block text-white/75">{business.hours}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} NTA Lavamos Laundry Shop. All rights reserved.</p>
            <p className="font-semibold text-white/85">Clean Clothes. Lighter Days.</p>
          </div>
        </div>
      </footer>

      <BackToTop />
    </main>
  );
}
