"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  advantages,
  contactDetails,
  galleryItems,
  heroPhrases,
  products,
  testimonials,
  trustMetrics
} from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/magnetic-button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const textEase = [0.16, 1, 0.3, 1] as const;

export function JawaiMetalsExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const brandSectionRef = useRef<HTMLElement>(null);
  const brandPinRef = useRef<HTMLDivElement>(null);
  const productsSectionRef = useRef<HTMLElement>(null);
  const productsPinRef = useRef<HTMLDivElement>(null);
  const productsTrackRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLElement>(null);
  const testimonialRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const [activePhrase, setActivePhrase] = useState(0);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const heroVideoScale = useTransform(heroProgress, [0, 1], [1, 1.14]);
  const heroVideoOpacity = useTransform(heroProgress, [0, 1], [0.72, 0.32]);
  const heroTextY = useTransform(heroProgress, [0, 1], ["0%", "16%"]);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      setActivePhrase((current) => (current + 1) % heroPhrases.length);
    }, 3200);

    return () => {
      window.clearInterval(interval);
    };
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion) {
        return;
      }

      const mm = gsap.matchMedia();

      gsap.from(".js-why-line", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: whyRef.current,
          start: "top 72%"
        }
      });

      gsap.from(".js-advantage-card", {
        y: 48,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: whyRef.current,
          start: "top 64%"
        }
      });

      gsap.from(".js-gallery-item", {
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: galleryRef.current,
          start: "top 72%"
        }
      });

      gsap.from(".js-contact-fade", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 74%"
        }
      });

      gsap.utils.toArray<HTMLElement>(".js-review-card").forEach((card, index) => {
        gsap.from(card, {
          y: 48,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          delay: index * 0.08,
          scrollTrigger: {
            trigger: testimonialRef.current,
            start: "top 68%"
          }
        });

        gsap.to(card, {
          yPercent: index % 2 === 0 ? -10 : 10,
          ease: "none",
          scrollTrigger: {
            trigger: testimonialRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });

      mm.add("(min-width: 1024px)", () => {
        const brandTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: brandSectionRef.current,
            start: "top top",
            end: "+=150%",
            scrub: true,
            pin: brandPinRef.current,
            anticipatePin: 1
          }
        });

        brandTimeline
          .fromTo(
            ".js-brand-title",
            { yPercent: 20, opacity: 0.22 },
            { yPercent: 0, opacity: 1, ease: "none" }
          )
          .fromTo(
            ".js-brand-copy",
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, ease: "none" },
            0.15
          )
          .fromTo(
            ".js-brand-stat",
            { y: 32, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.08, ease: "none" },
            0.32
          )
          .to(
            ".js-brand-texture",
            {
              backgroundPosition: "120% 50%",
              ease: "none"
            },
            0
          );

        const productTrack = productsTrackRef.current;
        const productsPin = productsPinRef.current;
        const productsSection = productsSectionRef.current;

        if (productTrack && productsPin && productsSection) {
          const getDistance = () =>
            Math.max(productTrack.scrollWidth - productsPin.clientWidth, 0);

          gsap.to(productTrack, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: productsSection,
              start: "top top",
              end: () => `+=${getDistance() + window.innerHeight * 0.9}`,
              scrub: true,
              pin: productsPin,
              anticipatePin: 1
            }
          });
        }
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.from(".js-product-card", {
          y: 60,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: productsSectionRef.current,
            start: "top 75%"
          }
        });
      });

      return () => {
        mm.revert();
      };
    },
    { dependencies: [reducedMotion], scope: containerRef }
  );

  return (
    <main
      ref={containerRef}
      className="relative isolate overflow-hidden bg-[var(--color-background)] text-[var(--color-foreground)]"
    >
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-[linear-gradient(90deg,rgba(92,182,255,0),rgba(92,182,255,1),rgba(255,255,255,0.72))]"
        style={{ scaleX: progressScale }}
      />

      <Header />

      <section
        ref={heroRef}
        className="relative flex min-h-screen items-stretch overflow-hidden px-4 pb-8 pt-28 sm:px-6 md:px-10 lg:px-14"
      >
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ scale: heroVideoScale, opacity: heroVideoOpacity }}
        >
          <video
            autoPlay
            className="h-full w-full object-cover"
            loop
            muted
            playsInline
            poster="/posters/hero-poster.svg"
            preload="metadata"
          >
            <source src="https://assets.mixkit.co/videos/46082/46082-720.mp4" type="video/mp4" />
          </video>
        </motion.div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(92,182,255,0.22),transparent_28%),linear-gradient(180deg,rgba(5,5,5,0.25),rgba(5,5,5,0.84)_72%,#050505_100%)]" />
        <div className="absolute inset-0 ambient-grid opacity-[0.06]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_38%,rgba(255,255,255,0.08)_50%,transparent_63%)] opacity-30 blur-3xl" />
        <div className="absolute left-[8%] top-[16%] h-56 w-56 rounded-full bg-[rgba(92,182,255,0.18)] blur-[110px]" />

        <motion.div
          className="relative z-10 flex min-h-[calc(100vh-8rem)] w-full flex-col justify-between"
          style={{ y: heroTextY }}
        >
          <div className="max-w-3xl">
            <p className="mb-6 text-[0.68rem] font-medium uppercase tracking-[0.5em] text-white/55">
              Jawai Metals • S.K. Agencies
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${heroPhrases[activePhrase].lead}-${heroPhrases[activePhrase].trail}`}
                animate={{ opacity: 1 }}
                className="space-y-1 sm:space-y-2"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
              >
                <AnimatedHeroLine text={heroPhrases[activePhrase].lead} />
                <AnimatedHeroLine highlight text={heroPhrases[activePhrase].trail} />
              </motion.div>
            </AnimatePresence>

            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 max-w-2xl text-sm leading-7 text-white/72 sm:text-base md:text-lg"
              initial={{ opacity: 0, y: 28 }}
              transition={{ duration: 0.9, ease: textEase, delay: 0.2 }}
            >
              Jawai Metals transforms industrial supply into a sharper, more premium brand
              experience across roofing sheets, galvanized stock, pipes, channels, and
              dependable metal inventory.
            </motion.p>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 28 }}
              transition={{ duration: 0.9, ease: textEase, delay: 0.35 }}
            >
              <MagneticButton href="#products">Explore Materials</MagneticButton>
              <MagneticButton
                className="border-[rgba(92,182,255,0.35)] text-[var(--color-steel)]"
                href="#contact"
              >
                Request a Quote
              </MagneticButton>
            </motion.div>
          </div>

          <div className="flex flex-col gap-8 pt-16 md:flex-row md:items-end md:justify-between">
            <div className="grid gap-3 sm:grid-cols-3">
              {trustMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="glass-surface steel-border min-w-[10rem] rounded-[1.4rem] px-4 py-4"
                >
                  <p className="display-font text-3xl text-gradient">{metric.value}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.24em] text-white/52">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 text-white/60">
              <div className="flex h-14 w-8 items-start justify-center rounded-full border border-white/16 p-2">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
                  style={{ animation: "scrollBounce 1.8s ease-in-out infinite" }}
                />
              </div>
              <p className="text-[0.68rem] uppercase tracking-[0.42em]">
                Scroll The Film
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <section ref={brandSectionRef} className="relative h-[220vh] px-4 sm:px-6 md:px-10 lg:px-14">
        <div
          ref={brandPinRef}
          className="relative flex h-screen overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] px-6 py-8 sm:px-8 md:px-10 lg:px-14"
        >
          <div
            className="js-brand-texture absolute inset-0 opacity-45"
            style={{
              backgroundImage: "url('/textures/metal-weave.svg')",
              backgroundRepeat: "repeat",
              backgroundSize: "520px 520px"
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(92,182,255,0.15),transparent_30%),linear-gradient(180deg,rgba(5,5,5,0.1),rgba(5,5,5,0.88)_100%)]" />

          <div className="relative z-10 grid h-full w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="flex flex-col justify-center">
              <p className="mb-5 text-[0.68rem] uppercase tracking-[0.48em] text-white/46">
                Scene 02 • Brand Statement
              </p>
              <h2 className="js-brand-title display-font text-[clamp(4rem,15vw,11rem)] leading-[0.88] text-white">
                DECADES
                <br />
                <span className="text-gradient">OF TRUST.</span>
              </h2>
            </div>

            <div className="flex flex-col justify-end gap-6 lg:pb-12">
              <p className="js-brand-copy max-w-xl text-base leading-8 text-white/72 lg:text-lg">
                Built on long-standing relationships and trade confidence, Jawai Metals turns
                reliable industrial supply into a premium experience defined by readiness,
                clarity, and material integrity.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  "Trusted dealer relationships",
                  "Refined stock presentation",
                  "Project-led material support"
                ].map((item) => (
                  <div
                    key={item}
                    className="js-brand-stat glass-surface rounded-[1.25rem] px-4 py-4 text-sm leading-6 text-white/68"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="products"
        ref={productsSectionRef}
        className="relative py-20 lg:h-[320vh] lg:py-0"
      >
        <div
          ref={productsPinRef}
          className="relative flex min-h-screen flex-col justify-center overflow-visible px-4 sm:px-6 md:px-10 lg:overflow-hidden lg:px-14"
        >
          <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-4 text-[0.68rem] uppercase tracking-[0.48em] text-white/46">
                Scene 03 • Product Experience
              </p>
              <h2 className="display-font text-[clamp(3.3rem,10vw,7rem)] leading-[0.9]">
                MATERIALS
                <br />
                <span className="text-gradient">IN MOTION.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/62 md:text-base">
              Scroll laterally through the supply landscape. Every panel is built as a premium
              object, not a catalog card.
            </p>
          </div>

          <div className="overflow-visible md:overflow-hidden">
            <div
              ref={productsTrackRef}
              className="flex flex-col items-center gap-6 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:pb-4 lg:pr-[20vw]"
            >
              {products.map((product) => (
                <motion.article
                  key={product.id}
                  className="js-product-card group glass-surface steel-border relative w-full max-w-[44rem] overflow-hidden rounded-[2rem] p-5 sm:max-w-[42rem] lg:w-[min(68vw,38rem)] lg:max-w-none lg:flex-none xl:w-[44rem]"
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  whileHover={reducedMotion ? undefined : { y: -10, scale: 1.012 }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(92,182,255,0.16),transparent_34%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))]">
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_42%,rgba(92,182,255,0.12))]" />
                    <Image
                      alt={product.name}
                      className="aspect-[4/5] h-auto w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                      height={1800}
                      priority={product.index === "01"}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) min(100vw, 42rem), (max-width: 1279px) 68vw, 44rem"
                      src={product.image}
                      width={1400}
                    />
                  </div>

                  <div className="relative mt-6 flex items-start justify-between gap-6">
                    <div>
                      <p className="mb-3 text-[0.68rem] uppercase tracking-[0.48em] text-white/42">
                        {product.index}
                      </p>
                      <h3 className="display-font text-[2.4rem] leading-none text-white">
                        {product.name}
                      </h3>
                    </div>
                    <div className="glow-ring rounded-full px-4 py-2 text-[0.65rem] uppercase tracking-[0.34em] text-[var(--color-steel)]">
                      Premium Stock
                    </div>
                  </div>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 md:text-base">
                    {product.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {product.specs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[0.68rem] uppercase tracking-[0.28em] text-white/58"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section ref={whyRef} className="relative px-4 py-24 sm:px-6 md:px-10 lg:px-14 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="mb-4 text-[0.68rem] uppercase tracking-[0.48em] text-white/46">
              Scene 04 • Why Choose Us
            </p>
            <div className="space-y-2">
              <p className="js-why-line display-font text-[clamp(3rem,8vw,5.8rem)] leading-[0.9]">
                READY.
              </p>
              <p className="js-why-line display-font text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] text-gradient">
                REFINED.
              </p>
              <p className="js-why-line display-font text-[clamp(3rem,8vw,5.8rem)] leading-[0.9]">
                RELIABLE.
              </p>
            </div>
            <p className="mt-8 max-w-xl text-base leading-8 text-white/68">
              The experience is built around confidence: premium material presentation, supply
              clarity, and relationships that remove uncertainty from industrial buying.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {advantages.map((advantage) => (
              <div
                key={advantage.id}
                className="js-advantage-card glass-surface steel-border rounded-[1.8rem] p-6"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[1.3rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]">
                  <CapabilityIcon kind={advantage.icon} />
                </div>
                <h3 className="display-font text-3xl leading-none text-white">
                  {advantage.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/68">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={testimonialRef}
        className="relative px-4 py-24 sm:px-6 md:px-10 lg:px-14 lg:py-32"
      >
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-[0.68rem] uppercase tracking-[0.48em] text-white/46">
            Scene 05 • Testimonials
          </p>
          <h2 className="display-font text-[clamp(3.3rem,9vw,6.6rem)] leading-[0.9]">
            TRUST,
            <br />
            <span className="text-gradient">FLOATING FORWARD.</span>
          </h2>
        </div>

        <div className="relative grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              className={cn(
                "js-review-card glass-surface steel-border relative overflow-hidden rounded-[1.8rem] p-6",
                index === 1 ? "md:translate-y-12" : ""
              )}
              style={{
                rotate: testimonial.rotation,
                transformStyle: "preserve-3d",
                animation: reducedMotion
                  ? undefined
                  : `drift ${12 + index * 2}s ease-in-out ${index * 0.5}s infinite`
              }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              whileHover={
                reducedMotion
                  ? undefined
                  : {
                      y: -10,
                      rotateX: -5,
                      rotateY: 8,
                      scale: 1.02
                    }
              }
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(92,182,255,0.16),transparent_34%)]" />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/42">
                    Verified Review
                  </p>
                  <p className="mt-4 display-font text-5xl text-gradient">5.0</p>
                </div>
                <div className="rounded-full border border-white/12 px-4 py-2 text-[0.68rem] uppercase tracking-[0.34em] text-white/58">
                  Premium Supply
                </div>
              </div>
              <p className="relative mt-6 text-sm leading-7 text-white/72 md:text-base">
                “{testimonial.review}”
              </p>
              <div className="relative mt-8 border-t border-white/10 pt-5">
                <p className="text-sm font-medium text-white">{testimonial.name}</p>
                <p className="mt-1 text-[0.72rem] uppercase tracking-[0.28em] text-white/42">
                  {testimonial.company}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section
        ref={galleryRef}
        className="relative px-4 py-24 sm:px-6 md:px-10 lg:px-14 lg:py-32"
      >
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 text-[0.68rem] uppercase tracking-[0.48em] text-white/46">
              Scene 06 • Gallery
            </p>
            <h2 className="display-font text-[clamp(3.3rem,9vw,6.6rem)] leading-[0.9]">
              INDUSTRIAL
              <br />
              <span className="text-gradient">DETAIL AS ART.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/62 md:text-base">
            A masonry composition of metallic light, structure, and texture designed to feel
            more like a visual exhibition than a traditional industrial gallery.
          </p>
        </div>

        <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
          {galleryItems.map((item, index) => (
            <motion.figure
              key={item.id}
              className="js-gallery-item group glass-surface steel-border relative mb-6 break-inside-avoid overflow-hidden rounded-[1.8rem] p-3"
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              whileHover={reducedMotion ? undefined : { y: -8 }}
            >
              <div className="relative overflow-hidden rounded-[1.35rem]">
                <Image
                  alt={item.title}
                  className={cn(
                    "h-auto w-full object-cover grayscale-[0.4] transition duration-700 group-hover:scale-[1.05] group-hover:grayscale-0",
                    index % 3 === 0 ? "aspect-[3/4]" : index % 3 === 1 ? "aspect-[4/5]" : "aspect-[5/4]"
                  )}
                  height={1600}
                  src={item.image}
                  width={1200}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(5,5,5,0.78)_100%)]" />
              </div>

              <div className="pointer-events-none absolute inset-x-8 bottom-8">
                <p className="display-font text-3xl leading-none text-white">{item.title}</p>
                <p className="mt-2 text-[0.72rem] uppercase tracking-[0.28em] text-white/56">
                  {item.caption}
                </p>
              </div>
            </motion.figure>
          ))}
        </div>
      </section>

      <section
        id="contact"
        ref={contactRef}
        className="relative overflow-hidden px-4 pb-32 pt-24 sm:px-6 md:px-10 lg:px-14"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(92,182,255,0.18),transparent_24%),linear-gradient(180deg,rgba(17,17,17,0.4),rgba(5,5,5,1)_100%)]" />
        <div className="absolute right-[10%] top-0 h-72 w-72 rounded-full bg-[rgba(92,182,255,0.18)] blur-[120px]" />

        <div className="relative grid gap-12 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-6 md:p-8 lg:grid-cols-[1fr_0.9fr] lg:p-12">
          <div className="max-w-2xl">
            <p className="js-contact-fade mb-4 text-[0.68rem] uppercase tracking-[0.48em] text-white/46">
              Final Scene • Contact
            </p>
            <h2 className="js-contact-fade display-font text-[clamp(3.6rem,9vw,7rem)] leading-[0.88]">
              LET&apos;S BUILD
              <br />
              <span className="text-gradient">SOMETHING STRONG.</span>
            </h2>
            <p className="js-contact-fade mt-6 max-w-xl text-base leading-8 text-white/70">
              Bring the project brief, material requirement, or supply challenge. Jawai Metals
              responds with clarity, speed, and an industrial finish that feels premium from the
              first conversation.
            </p>

            <div className="js-contact-fade mt-10 flex flex-wrap gap-4">
              <MagneticButton href={contactDetails.phoneHref}>Call Sales Desk</MagneticButton>
              <MagneticButton
                className="border-[rgba(92,182,255,0.35)] text-[var(--color-steel)]"
                href={contactDetails.whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                WhatsApp Us
              </MagneticButton>
            </div>

            <div className="js-contact-fade mt-10 grid gap-4 sm:grid-cols-2">
              <div className="glass-surface rounded-[1.4rem] px-5 py-4">
                <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/42">Phone</p>
                <p className="mt-2 text-lg text-white">{contactDetails.phoneDisplay}</p>
              </div>
              <div className="glass-surface rounded-[1.4rem] px-5 py-4">
                <p className="text-[0.68rem] uppercase tracking-[0.34em] text-white/42">Email</p>
                <p className="mt-2 text-lg text-white">{contactDetails.email}</p>
              </div>
            </div>
          </div>

          <form
            className="js-contact-fade glass-surface steel-border rounded-[1.8rem] p-5 md:p-6"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="grid gap-4">
              <Field label="Name" placeholder="Your name" />
              <Field label="Phone" placeholder="Phone number" />
              <Field label="Project Type" placeholder="Roofing, sheets, pipes, channels..." />
              <label className="rounded-[1.35rem] border border-white/10 bg-white/[0.03] px-4 py-4">
                <span className="text-[0.68rem] uppercase tracking-[0.32em] text-white/42">
                  Requirement
                </span>
                <textarea
                  className="mt-3 min-h-32 w-full resize-none bg-transparent text-sm leading-7 text-white outline-none placeholder:text-white/32"
                  placeholder="Tell us what you need, the quantity, or the project timeline."
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs uppercase tracking-[0.28em] text-white/40">
                Premium response flow within one business day
              </p>
              <MagneticButton type="submit">Send Brief</MagneticButton>
            </div>
          </form>
        </div>
      </section>

      <a
        className="glass-surface steel-border fixed bottom-6 right-6 z-[65] hidden h-16 w-16 items-center justify-center rounded-full text-white transition-transform duration-300 hover:-translate-y-1 md:flex"
        data-cursor="interactive"
        href={contactDetails.whatsappHref}
        rel="noreferrer"
        target="_blank"
      >
        <svg fill="none" height="26" viewBox="0 0 24 24" width="26">
          <path
            d="M6.03 20.5 7.3 16.2A8.63 8.63 0 1 1 12 20.62c-1.38 0-2.67-.33-3.8-.92L6.03 20.5Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.4"
          />
          <path
            d="M9.8 9.39c.18-.4.37-.41.56-.42.15 0 .33-.01.5-.01.17 0 .44.07.67.57.23.49.77 1.67.84 1.79.07.12.11.26.02.42-.09.16-.14.26-.28.4-.14.14-.28.31-.4.41-.13.11-.26.23-.11.46.14.22.64 1.05 1.38 1.7.95.85 1.76 1.11 2.01 1.24.25.12.4.1.54-.06.15-.16.65-.75.83-1 .18-.25.35-.21.58-.12.23.09 1.48.7 1.74.83.26.13.43.19.49.29.06.1.06.58-.13 1.14-.19.56-1.11 1.08-1.54 1.15-.4.07-.9.1-1.45-.08-.34-.11-.77-.25-1.32-.49-.23-.1-.94-.39-1.8-1.13-.72-.61-1.2-1.36-1.34-1.59-.14-.23-.59-.78-.8-1.49-.2-.72-.02-1.08.13-1.28Z"
            fill="currentColor"
            opacity="0.82"
          />
        </svg>
      </a>

      <div className="glass-surface steel-border fixed inset-x-4 bottom-4 z-[65] flex items-center justify-between gap-3 rounded-full p-3 md:hidden">
        <MagneticButton className="flex-1 px-4 py-3 text-[0.62rem]" href={contactDetails.phoneHref}>
          Call Now
        </MagneticButton>
        <MagneticButton
          className="flex-1 px-4 py-3 text-[0.62rem]"
          href={contactDetails.whatsappHref}
          rel="noreferrer"
          target="_blank"
        >
          WhatsApp
        </MagneticButton>
      </div>
    </main>
  );
}

function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[68] px-4 py-4 sm:px-6 md:px-10 lg:px-14">
      <div className="pointer-events-auto mx-auto flex max-w-[1400px] items-center justify-between rounded-full border border-white/10 bg-[rgba(9,9,11,0.62)] px-4 py-3 backdrop-blur-xl md:px-6">
        <div>
          <p className="display-font text-2xl leading-none text-white">JAWAI METALS</p>
          <p className="mt-1 text-[0.62rem] uppercase tracking-[0.34em] text-white/40">
            S.K. Agencies
          </p>
        </div>
        <MagneticButton href="#contact">Start A Project</MagneticButton>
      </div>
    </header>
  );
}

function AnimatedHeroLine({
  text,
  highlight = false
}: {
  text: string;
  highlight?: boolean;
}) {
  return (
    <div className="mask-line">
      <motion.div
        animate="visible"
        className={cn(
          "display-font flex flex-wrap text-[clamp(4rem,13vw,11rem)] leading-[0.84] text-white",
          highlight ? "text-gradient" : ""
        )}
        exit="exit"
        initial="hidden"
        transition={{ staggerChildren: 0.028, delayChildren: 0.05 }}
        variants={{
          hidden: {},
          visible: {},
          exit: { transition: { staggerChildren: 0.018, staggerDirection: -1 } }
        }}
      >
        {Array.from(text).map((character, index) => (
          <motion.span
            key={`${character}-${index}`}
            className="inline-block whitespace-pre"
            transition={{ duration: 0.8, ease: textEase }}
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: "0%", opacity: 1 },
              exit: { y: "-110%", opacity: 0, transition: { duration: 0.45, ease: textEase } }
            }}
          >
            {character}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="rounded-[1.35rem] border border-white/10 bg-white/[0.03] px-4 py-4 transition duration-300 focus-within:border-[rgba(92,182,255,0.5)] focus-within:shadow-[0_0_0_1px_rgba(92,182,255,0.18),0_0_28px_rgba(92,182,255,0.18)]">
      <span className="text-[0.68rem] uppercase tracking-[0.32em] text-white/42">{label}</span>
      <input
        className="mt-3 w-full bg-transparent text-sm leading-7 text-white outline-none placeholder:text-white/32"
        placeholder={placeholder}
      />
    </label>
  );
}

function CapabilityIcon({ kind }: { kind: string }) {
  const commonProps = {
    className: "h-8 w-8 text-[var(--color-accent)]",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.5,
    viewBox: "0 0 24 24"
  };

  switch (kind) {
    case "precision":
      return (
        <svg {...commonProps}>
          <path d="M12 3v4" />
          <path d="m5.64 5.64 2.83 2.83" />
          <path d="M3 12h4" />
          <path d="m5.64 18.36 2.83-2.83" />
          <path d="M12 17v4" />
          <path d="m15.53 15.53 2.83 2.83" />
          <path d="M17 12h4" />
          <path d="m15.53 8.47 2.83-2.83" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
      );
    case "dispatch":
      return (
        <svg {...commonProps}>
          <path d="M3 8h13v8H3z" />
          <path d="M16 11h3l2 2v3h-5z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="17.5" cy="17.5" r="1.5" />
        </svg>
      );
    case "guidance":
      return (
        <svg {...commonProps}>
          <path d="M12 4c-4.42 0-8 2.46-8 5.5S7.58 15 12 15c.79 0 1.55-.08 2.27-.24L18.5 17l-1.18-3.01C18.97 12.97 20 11.34 20 9.5 20 6.46 16.42 4 12 4Z" />
          <path d="M9.5 9.5h5" />
          <path d="M9.5 12h3" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <path d="M5 12.5 9 16l10-10" />
          <path d="M5 7.5 9 11l4-4" opacity="0.45" />
        </svg>
      );
  }
}
