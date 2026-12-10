'use client';

import { useEffect, useRef, useState } from 'react';
import { Search, Gauge, PenLine, Wrench, ArrowRight } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion-primitives';
import { SectionHeading } from '@/components/layout/page-hero';
import { ServiceMarquee } from '@/components/service-marquee';
import { Counter } from '@/components/counter';
import { FaqAccordion } from '@/components/faq-accordion';
import { TestimonialCarousel } from '@/components/testimonial-carousel';
import { CTAButton } from '@/components/ui/cta-button';
import { stats } from '@/lib/site';
import { caseStudies, testimonials, homeFaqs } from '@/lib/content';
import { plans } from '@/lib/pricing';
import Link from 'next/link';
import Image from 'next/image';
import { DepthScene } from './depth-scene';
import benefitsStyle from './benefit-cards.module.css';
import { BarChart3, RefreshCw, FileText, Headphones } from 'lucide-react';
import styles from './core-solutions.module.css';

const marqueeItems = [
  'SEO Strategy', 'Website Optimization', 'Technical SEO', 'Content Marketing',
  'Blog Optimization', 'Organic Growth', 'Performance Optimization', 'Digital Strategy',
];

const trustLogos = ['VERTEX', 'Brightline', 'NORDIK', 'Alta&Co', 'MERIDIAN', 'Kitehouse'];

const serviceCards = [
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Make your website impossible for the right customers to miss in search results.',
    points: ['Keyword strategy', 'On-page SEO', 'Metadata optimization', 'Internal linking'],
    href: '/solutions/seo-optimization',
  },
  {
    icon: Gauge,
    title: 'Website Optimization',
    description: 'A faster, smoother website that ranks better and converts more visitors.',
    points: ['Speed optimization', 'Core Web Vitals', 'Image optimization', 'Mobile experience'],
    href: '/solutions/website-optimization',
  },
  {
    icon: PenLine,
    title: 'Blog & Content Optimization',
    description: 'Turn the articles you already have into a reliable source of organic traffic.',
    points: ['Blog SEO', 'Content audits', 'Keyword mapping', 'Content refreshes'],
    href: '/solutions/blog-optimization',
  },
  {
    icon: Wrench,
    title: 'Technical SEO',
    description: 'Fix the invisible foundation that decides whether your SEO can succeed at all.',
    points: ['Crawlability & indexing', 'Sitemap optimization', 'Schema markup', 'Technical audits'],
    href: '/solutions/technical-seo',
  },
];

const benefits = [
  {
    icon: BarChart3,
    title: 'Data-Driven Recommendations',
    description: 'Every suggestion is backed by evidence — rankings, analytics, and user data — never guesswork or gut feeling.',
  },
  {
    icon: RefreshCw,
    title: 'Continuous Optimization',
    description: 'Search changes monthly. Our programs keep your website ahead of shifts, not reacting to them after traffic is lost.',
  },
  {
    icon: FileText,
    title: 'Transparent Reporting',
    description: 'You always know what we did, what moved, and what comes next. No black boxes, no vanity metrics.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Expert Support',
    description: 'Direct access to the specialist actually working on your website — not a rotating cast of account managers.',
  },
];

const processSteps = [
  { num: '01', title: 'Discover', description: 'Understand your business, goals and existing website.' },
  { num: '02', title: 'Audit', description: 'Analyze SEO, content, website performance and technical issues.' },
  { num: '03', title: 'Strategize', description: 'Create a prioritized optimization roadmap.' },
  { num: '04', title: 'Optimize', description: 'Implement improvements and refine your website.' },
  { num: '05', title: 'Monitor & Grow', description: 'Track performance, report progress and continuously improve.' },
];

export function HomeSections() {
  return (
    <>
      <TrustStrip />
      <ServiceMarquee items={marqueeItems} />
      <CoreSolutions />
      <WhyChooseUs />
      <Process />
      <Introduction />
      <Statistics />
      <CaseStudiesSection />
      <Testimonials />
      <PricingPreview />
      <FAQ />
      <FinalCTA />
    </>
  );
}

function TrustStrip() {
  return (
    <section className="border-y border-hair bg-base-2 py-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="text-center text-sm font-medium text-muted">
            Helping ambitious businesses build a stronger digital presence.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-5 opacity-60">
            {trustLogos.map((logo) => (
              <span key={logo} className="text-lg font-extrabold tracking-wide text-muted" aria-label={`${logo} wordmark`}>
                {logo}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="bg-base py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Our Philosophy</p>
          <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-primary md:text-5xl">
            Better Visibility. Faster Websites.{' '}
            <em className="font-display italic text-accent">Smarter Growth.</em>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
            SEO, performance and content optimization are not separate services — they are one
            system. Search visibility brings the right visitors, website performance keeps them
            engaged, and optimized content turns their attention into measurable growth.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            When all three work together, every page on your website does more work for your
            business. That is the philosophy behind everything we build for our clients.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <DepthScene>
          <div className={`${benefitsStyle.card} ${benefitsStyle.philosophy} p-8 md:p-10`}>
            <div aria-hidden className="glow-spot pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full" />
            <div className="relative flex flex-col items-center gap-6">
              {[serviceCards[0], serviceCards[1], serviceCards[2]].map((s, i) => (
                <div key={s.title} className="w-full">
                  <div className="flex items-center gap-4 rounded-xl border border-hair bg-base-2 px-5 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-primary">{s.title}</p>
                      <p className="text-sm text-muted">{s.points[0]} · {s.points[1]}</p>
                    </div>
                  </div>
                  {i < 2 && (
                    <div className="mx-auto h-5 w-px bg-accent/40" aria-hidden />
                  )}
                </div>
              ))}
              <div className="w-full rounded-xl bg-accent px-5 py-4 text-center">
                <p className="font-bold text-[#F8FAFC]">Measurable Organic Growth</p>
              </div>
            </div>
          </div>
        </DepthScene>
        </Reveal>
      </div>
    </section>
  );
}

const solutionArt = ['search', 'performance', 'content', 'technical'];

function CoreSolutions() {
  const section = useRef<HTMLElement>(null);
  const [position, setPosition] = useState(0);
  const [animated, setAnimated] = useState(false);
  const last = serviceCards.length - 1;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 740px), (prefers-reduced-motion: no-preference) and (min-width: 760px) and (min-height: 640px)');
    const sync = () => setAnimated(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!animated || !section.current) return;
    const el = section.current;
    const update = () => {
      const range = el.offsetHeight - el.children[0].clientHeight;
      setPosition(Math.max(0, Math.min(last, -el.getBoundingClientRect().top / range * last)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [animated, last]);

  function navigate(index: number) {
    const el = section.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({ top: top + (el.offsetHeight - el.children[0].clientHeight) * index / last, behavior: 'smooth' });
  }

  return (
    <section ref={section} className={styles.journey} data-animated={animated} aria-labelledby="core-heading">
      <div className={styles.sticky}><div className={styles.shell}>
        <header className={styles.header}>
          <span>Core Solutions</span>
          <h2 id="core-heading">Everything Your Website Needs to <em>Grow.</em></h2>
          <p>Four focused disciplines, one coordinated program. Each service strengthens the others.</p>
        </header>
        <div className={styles.scene}>
          {serviceCards.map((card, i) => {
            const d = i - position;
            const active = !animated || Math.round(position) === i;
            return (
              <article key={card.href} className={styles.stage} aria-hidden={!active} style={animated ? {
                transform: `translate3d(${d * 75}px,${d * 24}px,${-d * (d > 0 ? 1500 : 850)}px) rotateY(${d * 8}deg)`,
                opacity: Math.max(0, 1 - Math.abs(d) * 1.08),
                visibility: Math.abs(d) >= 1 ? 'hidden' : 'visible',
                filter: `blur(${Math.abs(d) * 4}px)`,
                zIndex: active ? 2 : 1,
              } : undefined}>
                <div className={styles.copy}>
                  <span className={styles.number} aria-hidden="true">0{i + 1}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <ul>{card.points.map(point => <li key={point}>{point}</li>)}</ul>
                  <Link href={card.href} tabIndex={active ? undefined : -1}>Explore service <ArrowRight size={16} /></Link>
                </div>
                <Image src={`/core-solutions/${solutionArt[i]}.svg`} alt="" width={600} height={440} className={styles.art} />
              </article>
            );
          })}
        </div>
        {/* {animated && <nav className={styles.nav} aria-label="Core solutions">
          {serviceCards.map((card, i) => <button key={card.href} onClick={() => navigate(i)} aria-current={Math.round(position) === i ? 'step' : undefined}>
            <span className={styles.track}><i style={{ transform: `scaleX(${Math.max(0, Math.min(1, position - i + 1))})` }} /></span>
            <b>0{i + 1}</b> {card.title}
          </button>)}
        </nav>} */}
      </div></div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="bg-base py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title={<>Optimization That Goes Beyond <em className="font-display italic text-accent">Rankings.</em></>}
            description="Rankings are a means, not the goal. Everything we do ladders up to real business outcomes."
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <StaggerItem key={benefit.title}>
              <DepthScene>
                <article className={benefitsStyle.card}>
                  <div className={benefitsStyle.relief} aria-hidden="true">
                    <div className={benefitsStyle.tile}><benefit.icon size={34} strokeWidth={1.5} /></div>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-tight text-primary">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{benefit.description}</p>
                </article>
              </DepthScene>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function Process() {
  const journeyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const fillRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const journey = journeyRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!journey || !stage || !canvas || !context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    let width = 0;
    let height = 0;
    let camera = 0;
    let animationFrame = 0;
    let previousActiveStep = -1;
    const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
    const resize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      const ratio = pixelRatio();
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const bend = (z: number) => 13 * Math.sin(z / 65);
    type Point = [number, number, number] | null;
    const project = (x: number, z: number, y = 0): Point => {
      const depth = z - camera;
      if (depth < 2) return null;
      const focalLength = (height * 0.72) / depth;
      return [
        width / 2 + (x + bend(z) - bend(camera)) * focalLength,
        height * 0.39 + (24 - y) * focalLength,
        focalLength,
      ];
    };
    const drawLine = (start: Point, end: Point, color: string, lineWidth = 1) => {
      if (!start || !end) return;
      context.strokeStyle = color;
      context.lineWidth = lineWidth;
      context.beginPath();
      context.moveTo(start[0], start[1]);
      context.lineTo(end[0], end[1]);
      context.stroke();
    };
    const drawQuad = (a: Point, b: Point, c: Point, d: Point, color: string) => {
      if (!a || !b || !c || !d) return;
      context.fillStyle = color;
      context.beginPath();
      context.moveTo(a[0], a[1]);
      context.lineTo(b[0], b[1]);
      context.lineTo(c[0], c[1]);
      context.lineTo(d[0], d[1]);
      context.closePath();
      context.fill();
    };
    resize();
    window.addEventListener('resize', resize);

    const renderFrame = (time: number) => {
      const scrollRange = Math.max(1, journey.offsetHeight - stage.clientHeight);
      const journeyTop = journey.getBoundingClientRect().top + window.scrollY;
      const rawProgress = clamp(
        (window.scrollY - journeyTop) / scrollRange,
        0,
        1,
      );
      const progress = rawProgress;
      const cameraProgress = progress;
      camera += (cameraProgress * 400 - camera) * 0.1;
      context.clearRect(0, 0, width, height);

      const roadColor = document.documentElement.classList.contains('dark') ? '#211b18' : '#f3dfca';
      const horizon = height * 0.39;
      const glow = context.createRadialGradient(width / 2, horizon, 0, width / 2, horizon, width * 0.5);
      glow.addColorStop(0, '#ff79252b');
      glow.addColorStop(1, '#ff792500');
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      for (let i = 0; i < 80; i += 1) {
        const x = ((i * 137.51) % 1000 / 1000) * width;
        const y = height * 0.18 + (((i * 73.13) % 1000) / 1000) * height * 0.48;
        context.fillStyle = `rgba(255,150,75,${0.12 + 0.12 * Math.sin(time * 0.001 + i)})`;
        context.fillRect(x, y, 1.5, 1.5);
      }

      for (let z = Math.floor((camera + 650) / 5) * 5; z > camera + 3; z -= 5) {
        const nextZ = Math.max(camera + 2.1, z - 5);
        drawQuad(project(-13, z), project(13, z), project(13, nextZ), project(-13, nextZ), roadColor);
        const nextPoint = project(0, nextZ);
        for (const side of [-1, 1]) {
          drawLine(project(side * 13, z), project(side * 13, nextZ), '#ff812a', Math.min(4, (nextPoint?.[2] ?? 0) * 0.25));
          for (let grid = 1; grid <= 5; grid += 1) {
            drawLine(project(side * (13 + grid * 13), z), project(side * (13 + grid * 13), nextZ), '#70432635');
          }
          drawLine(project(side * 13, z), project(side * 85, z), '#70432635');
        }
        if (Math.floor(z / 5) % 4 < 2) {
          drawQuad(project(-0.35, z), project(0.35, z), project(0.35, nextZ), project(-0.35, nextZ), '#e4a06a');
        }
      }

      const currentStep = clamp(Math.round(camera / 100), 0, processSteps.length - 1);
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const z = 75 + index * 100;
        const distance = z - camera;
        const side = index % 2 === 0 ? -1 : 1;
        const anchor = project(side * 15, z);
        const position = project(side * (width < 650 ? 13 : 33), z, 14);
        const opacity =
          distance > 0
            ? clamp((distance - 8) / 18, 0, 1) * clamp((330 - distance) / 120, 0, 1)
            : 0;
        const scale = clamp(75 / Math.max(distance, 1), 0.16, 1.45);
        if (!position || !anchor || opacity < 0.01) {
          card.style.opacity = '0';
          card.style.visibility = 'hidden';
          return;
        }

        card.style.visibility = 'visible';
        const x = clamp(
          position[0],
          (card.offsetWidth * scale) / 2 + 10,
          width - (card.offsetWidth * scale) / 2 - 10,
        );
        const y = clamp(
          position[1],
          height * 0.29 + (card.offsetHeight * scale) / 2,
          height * 0.83 - (card.offsetHeight * scale) / 2,
        );
        card.style.opacity = String(opacity);
        card.style.transform = `translate3d(${x - card.offsetWidth / 2}px,${y - card.offsetHeight / 2}px,0) scale(${scale})`;
        card.style.zIndex = String(10 + Math.round(500 - distance));

        context.save();
        context.globalAlpha = opacity;
        context.shadowBlur = 18;
        context.shadowColor = '#ff7925';
        context.fillStyle = '#ff842d';
        context.beginPath();
        const cardBottom = y + (card.offsetHeight * scale) / 2;
        drawLine(anchor, [x, cardBottom, 1], '#ff842d', 2);
        context.ellipse(anchor[0], anchor[1], Math.min(24, anchor[2] * 1.8), Math.min(8, anchor[2] * 0.6), 0, 0, Math.PI * 2);
        context.fill();
        context.restore();
      });

      if (currentStep !== previousActiveStep) {
        previousActiveStep = currentStep;
        setActiveStep(currentStep);
        if (hintRef.current) {
          hintRef.current.textContent = `↓ ${String(currentStep + 1).padStart(2, '0')} / 05 · ${processSteps[currentStep].title.toUpperCase()}`;
        }
      }
      if (fillRef.current) fillRef.current.style.width = `${progress * 100}%`;
      animationFrame = window.requestAnimationFrame(renderFrame);
    };

    animationFrame = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const navigateToStep = (index: number) => {
    const journey = journeyRef.current;
    const stage = stageRef.current;
    if (!journey || !stage) return;
    const journeyTop = journey.getBoundingClientRect().top + window.scrollY;
    const scrollRange = journey.offsetHeight - stage.clientHeight;
    const target =
      journeyTop +
      scrollRange * (index / (processSteps.length - 1));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: target, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <section ref={journeyRef} className="process-journey" aria-labelledby="process-heading">
        <div ref={stageRef} className="process-stage">
          <canvas ref={canvasRef} className="process-canvas" aria-hidden="true" />
          <header className="process-heading">
            <p className="process-eyebrow">Our Process</p>
            <h2 id="process-heading">
              A Clear Path to <em>Better Performance.</em>
            </h2>
            <p className="process-intro">
              A proven sequence that removes guesswork and keeps every month of work moving in the same direction.
            </p>
          </header>
          <div className="process-cards">
            {processSteps.map((step, index) => {
              const StepIcon = [Search, Gauge, PenLine, Wrench, ArrowRight][index];
              return (
                <article
                  key={step.num}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  className="process-milestone"
                  aria-label={`Step ${index + 1}: ${step.title}`}
                >
                  <StepIcon aria-hidden="true" className="process-milestone-icon" />
                  <p className="process-milestone-step">Step {step.num}</p>
                  <h3>{step.title}</h3>
                  <p className="process-milestone-description">{step.description}</p>
                </article>
              );
            })}
          </div>
          {/* <div className="process-hud">
            <span ref={hintRef} className="process-hint">↓ Scroll to explore</span>
            <div className="process-track" aria-hidden="true">
              <div ref={fillRef} className="process-fill" />
            </div>
            <nav className="process-nav" aria-label="Process steps">
              {processSteps.map((step, index) => (
                <button
                  key={step.num}
                  type="button"
                  aria-label={`Go to ${step.title}`}
                  aria-current={activeStep === index ? 'step' : undefined}
                  className={activeStep === index ? 'active' : ''}
                  onClick={() => navigateToStep(index)}
                >
                  {step.num}
                </button>
              ))}
            </nav>
          </div> */}
        </div>
      </section>
      <section className="process-destination">
        <p className="process-eyebrow">The Destination</p>
        <h2>Built for <em>continuous growth.</em></h2>
        <p>Every step brings your website closer to better performance.</p>
      </section>
    </>
  );
}

function Statistics() {
  return (
    <section className="border-y border-hair bg-base py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <StaggerGroup className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <p className="text-4xl font-extrabold tracking-tight text-primary md:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal>
          <p className="mt-10 text-center text-xs text-muted">
            Illustrative placeholder figures — replace with your own business metrics.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function CaseStudiesSection() {
  return (
    <section className="bg-base py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Case Studies"
            title={<>Real Problems. <em className="font-display italic text-accent">Smarter Solutions.</em></>}
            description="Representative example projects with placeholder metrics. Replace with your verified client results."
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <StaggerItem key={cs.title}>
              <DepthScene>
              <div className={`group flex flex-col ${benefitsStyle.card}`}>
                <span className="inline-flex w-fit rounded-full border border-hair px-3 py-1 text-xs font-semibold text-muted">
                  {cs.industry}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-primary">{cs.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted"><span className="font-semibold text-primary">Challenge — </span>{cs.challenge}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted"><span className="font-semibold text-primary">Strategy — </span>{cs.strategy}</p>
                <ul className={`${benefitsStyle.results} mt-4 space-y-1.5`}>
                  {cs.improvements.map((imp) => (
                    <li key={imp} className="flex items-center gap-2 text-sm font-medium text-accent">
                      <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
                      {imp}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent">
                  View case study
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </DepthScene>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-base-2 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title={<>Growth Stories From <em className="font-display italic text-accent">Our Clients.</em></>}
            description="Placeholder testimonials shown for demonstration — replace with verified client feedback."
            align="center"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <TestimonialCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}

function PricingPreview() {
  return (
    <section className="bg-base py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title={<>Choose the Support Your Business <em className="font-display italic text-accent">Needs.</em></>}
            description="Placeholder pricing shown — configure your rates in one central file."
            align="center"
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <StaggerItem key={plan.id}>
              <DepthScene>
              <div
                className={`${benefitsStyle.card} flex flex-col ${
                  plan.recommended
                    ? 'border-accent/60 bg-card shadow-[0_0_40px_-12px_var(--accent)]'
                    : 'border-hair bg-card hover:border-accent/50'
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold text-[#F8FAFC]">
                    Recommended
                  </span>
                )}
                <h3 className="text-lg font-bold text-primary">{plan.name}</h3>
                <p className="mt-1 min-h-[40px] text-sm text-muted">{plan.description}</p>
                <p className={`${benefitsStyle.price} mt-4`}>
                  <span className="text-4xl font-extrabold text-primary">${plan.monthly}</span>
                  <span className="text-sm text-muted">/month</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {plan.features.slice(0, 5).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
                <CTAButton href="/pricing" variant={plan.recommended ? 'primary' : 'outline'} className="mt-8 w-full" withArrow={false}>
                  View Plan
                </CTAButton>
              </div>
            </DepthScene>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal>
          <div className="mt-10 text-center">
            <CTAButton href="/pricing" variant="outline">Compare All Plans</CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="bg-base-2 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title={<>Questions, <em className="font-display italic text-accent">Answered.</em></>}
            align="center"
          />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <FaqAccordion items={homeFaqs} className={benefitsStyle.faq} />
        </Reveal>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-accent py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#F8FAFC]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#F8FAFC] md:text-5xl">
            Your Website Has More Potential. <em className="font-display italic">Let&apos;s Unlock It.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F8FAFC]/85 md:text-lg">
            Get a clearer picture of what&apos;s holding your website back and discover the
            opportunities waiting to be explored.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-[#F8FAFC] px-8 py-4 text-base font-semibold text-[#0F0A0A] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Get Your Free Website Audit
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
