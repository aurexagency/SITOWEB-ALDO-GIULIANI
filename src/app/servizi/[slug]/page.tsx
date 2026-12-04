import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Marquee } from '@/components/Marquee';
import { Button } from '@/components/Button';
import { Metadata } from 'next';
import { servicesSeo, isValidServiceCategory } from '@/config/servicesSeo';

// Mock data for services
const servicesData: Record<string, { title: string, subtitle: string, description: string, images: string[], mainImage: string, tagline?: string }> = {
  matrimoni: {
    title: 'Matrimoni',
    subtitle: 'L\'eleganza del vostro giorno più bello',
    description: 'Un racconto per immagini che cattura l\'essenza del vostro amore, unendo la spontaneità del reportage all\'eleganza della fotografia di moda.',
    tagline: 'Esclusivamente in Bianco e Nero',
    images: [
      '/Matrimoni/DSC_0022.webp',
      '/Matrimoni/DSC_0044.webp',
      '/Matrimoni/DSC_0060.webp',
      '/Matrimoni/DSC_0081.webp',
      '/Matrimoni/DSC_0138.webp',
      '/Matrimoni/DSC_0192.webp',
      '/Matrimoni/DSC_0350.webp',
      '/Matrimoni/DSC_0359.webp',
      '/Matrimoni/DSC_0415.webp',
      '/Matrimoni/DSC_0494.webp',
      '/Matrimoni/DSC_0530.webp',
      '/Matrimoni/DSC_0664.webp',
      '/Matrimoni/DSC_0846.webp',
      '/Matrimoni/DSC_9223.webp',
      '/Matrimoni/DSC_9248.webp',
      '/Matrimoni/DSC_9290.webp',
      '/Matrimoni/DSC_9379.webp',
      '/Matrimoni/DSC_9419.webp',
      '/Matrimoni/DSC_9424.webp',
      '/Matrimoni/DSC_9430.webp',
      '/Matrimoni/DSC_9446.webp',
      '/Matrimoni/DSC_9461.webp',
      '/Matrimoni/DSC_9463.webp',
      '/Matrimoni/DSC_9486.webp',
      '/Matrimoni/DSC_9493.webp',
      '/Matrimoni/DSC_9499.webp',
      '/Matrimoni/DSC_9535.webp',
      '/Matrimoni/DSC_9572.webp',
      '/Matrimoni/DSC_9599.webp',
      '/Matrimoni/DSC_9601.webp',
      '/Matrimoni/DSC_9605.webp',
      '/Matrimoni/DSC_9615.webp',
      '/Matrimoni/DSC_9641.webp',
      '/Matrimoni/DSC_9657.webp',
      '/Matrimoni/DSC_9670.webp',
      '/Matrimoni/DSC_9683.webp',
      '/Matrimoni/DSC_9701.webp',
      '/Matrimoni/DSC_9703.webp',
      '/Matrimoni/DSC_9719.webp',
      '/Matrimoni/DSC_9730.webp',
      '/Matrimoni/DSC_9746.webp',
      '/Matrimoni/DSC_9747.webp',
      '/Matrimoni/DSC_9795.webp',
      '/Matrimoni/DSC_9802.webp',
      '/Matrimoni/DSC_9822.webp',
      '/Matrimoni/DSC_9829.webp',
      '/Matrimoni/DSC_9846.webp',
      '/Matrimoni/DSC_9882.webp',
      '/Matrimoni/DSC_9893.webp',
      '/Matrimoni/DSC_9977.webp',
      '/Matrimoni/IMG_0042.webp',
      '/Matrimoni/IMG_0185.webp',
      '/Matrimoni/IMG_0257.webp',
      '/Matrimoni/IMG_0442.webp',
      '/Matrimoni/IMG_0466.webp',
      '/Matrimoni/IMG_0475.webp',
      '/Matrimoni/IMG_0487.webp',
      '/Matrimoni/IMG_0513.webp',
      '/Matrimoni/IMG_0525.webp',
      '/Matrimoni/IMG_6524.webp',
      '/Matrimoni/IMG_6539.webp',
      '/Matrimoni/IMG_6604.webp',
      '/Matrimoni/IMG_6678.webp',
      '/Matrimoni/IMG_6778.webp',
      '/Matrimoni/IMG_6887.webp',
      '/Matrimoni/IMG_6902.webp',
      '/Matrimoni/IMG_6921.webp',
      '/Matrimoni/IMG_6935.webp',
      '/Matrimoni/IMG_6951.webp',
      '/Matrimoni/IMG_6972.webp',
      '/Matrimoni/IMG_6994.webp',
      '/Matrimoni/IMG_6995.webp',
      '/Matrimoni/IMG_7002.webp',
      '/Matrimoni/IMG_7025.webp',
      '/Matrimoni/IMG_7040.webp',
      '/Matrimoni/IMG_7048.webp',
      '/Matrimoni/IMG_7144.webp',
      '/Matrimoni/IMG_7155.webp',
      '/Matrimoni/IMG_7165.webp',
      '/Matrimoni/IMG_7211.webp',
      '/Matrimoni/IMG_7253.webp',
      '/Matrimoni/IMG_7327.webp',
      '/Matrimoni/IMG_7338.webp',
      '/Matrimoni/IMG_7339.webp',
      '/Matrimoni/IMG_7341.webp',
      '/Matrimoni/IMG_7390.webp',
      '/Matrimoni/IMG_7397.webp',
      '/Matrimoni/IMG_7419.webp',
      '/Matrimoni/IMG_7426.webp',
      '/Matrimoni/IMG_7452.webp',
      '/Matrimoni/IMG_9942.webp',
      '/Matrimoni/IMG_9996.webp',
      '/Matrimoni/_DSC3183.webp',
      '/Matrimoni/_DSC3250.webp',
      '/Matrimoni/_DSC3268.webp',
      '/Matrimoni/_DSC3276.webp',
      '/Matrimoni/_DSC3369.webp',
      '/Matrimoni/_DSC3372.webp',
      '/Matrimoni/_DSC3410.webp',
      '/Matrimoni/_DSC3416.webp',
      '/Matrimoni/_DSC3431.webp',
      '/Matrimoni/_DSC3569.webp',
      '/Matrimoni/_DSC3627.webp',
      '/Matrimoni/_DSC3701.webp',
      '/Matrimoni/_DSC3707.webp',
      '/Matrimoni/_DSC3727.webp',
      '/Matrimoni/_DSC3795.webp',
      '/Matrimoni/_DSC3863.webp',
      '/Matrimoni/_DSC3908.webp',
      '/Matrimoni/_DSC3932.webp',
      '/Matrimoni/_DSC4050.webp',
      '/Matrimoni/_DSC4113.webp',
      '/Matrimoni/_DSC4129.webp',
      '/Matrimoni/_DSC4160.webp',
      '/Matrimoni/_DSC4186.webp',
      '/Matrimoni/_DSC4201.webp',
      '/Matrimoni/_DSC4218.webp',
      '/Matrimoni/_DSC4279.webp',
      '/Matrimoni/_DSC4299.webp',
      '/Matrimoni/_DSC4315.webp',
      '/Matrimoni/_DSC4443.webp',
      '/Matrimoni/_DSC4532.webp',
      '/Matrimoni/_DSC4541.webp',
      '/Matrimoni/_DSC4653.webp',
      '/Matrimoni/_DSC4669.webp',
      '/Matrimoni/_DSC4685.webp',
      '/Matrimoni/_DSC4688.webp',
      '/Matrimoni/_DSC4734.webp',
      '/Matrimoni/_DSC4746.webp',
      '/Matrimoni/_DSC4773.webp',
      '/Matrimoni/_DSC4800.webp',
      '/Matrimoni/_DSC4809.webp',
      '/Matrimoni/_DSC4885.webp',
      '/Matrimoni/_DSC4896.webp',
      '/Matrimoni/_DSC4941.webp',
      '/Matrimoni/_DSC4992.webp',
      '/Matrimoni/_DSC5210.webp',
      '/Matrimoni/_DSC5251.webp',
      '/Matrimoni/_DSC5296.webp',
      '/Matrimoni/_DSC5516.webp',
      '/Matrimoni/_DSC5531.webp',
      '/Matrimoni/_DSC5761.webp',
      '/Matrimoni/_DSC5927.webp',
      '/Matrimoni/_DSC5940.webp',
      '/Matrimoni/_DSC5958.webp',
      '/Matrimoni/_DSC6247.webp',
      '/Matrimoni/_DSC6337.webp'
    ],
    mainImage: '/Matrimoni/Wed%20Page.avif'
  },
  moda: {
    title: ' portrait ',
    subtitle: 'Estetica e precisione',
    description: 'Campagne pubblicitarie ed editoriali curati in ogni dettaglio, dove la luce scolpisce forme e texture per un impatto visivo senza compromessi.',
    images: [
      '/Moda/IMG_4935.webp',
      '/Moda/IMG_4936.webp',
      '/Moda/IMG_4939.webp',
      '/Moda/IMG_4941.webp',
      '/Moda/IMG_4944.webp',
      '/Moda/IMG_4945.webp',
      '/Moda/IMG_4952.webp',
      '/Moda/IMG_4954.webp',
      '/Moda/IMG_4959.webp',
      '/Moda/IMG_4960.webp',
      '/Moda/IMG_4961.webp',
      '/Moda/IMG_4964.webp'
    ],
    mainImage: '/Moda/IMG_4935.webp'
  },
  petphoto: {
    title: 'Pet Photo',
    subtitle: 'L\'anima del tuo compagno di vita',
    description: 'Ritratti autentici e pieni di personalità per immortalare il carattere unico del tuo animale domestico. Ogni scatto racconta un legame speciale, con la stessa cura e attenzione riservata ai servizi di alta moda.',
    images: [
      '/Pet%20Photography/01.webp',
      '/Pet%20Photography/01Web%202.webp',
      '/Pet%20Photography/01Web.webp',
      '/Pet%20Photography/02.webp',
      '/Pet%20Photography/02Web.webp',
      '/Pet%20Photography/03Web%202.webp',
      '/Pet%20Photography/03Web%203.webp',
      '/Pet%20Photography/03Web%204.webp',
      '/Pet%20Photography/03Web.webp',
      '/Pet%20Photography/05Web%202.webp',
      '/Pet%20Photography/05Web.webp',
      '/Pet%20Photography/Hope02Web.webp',
      '/Pet%20Photography/Leonida01Web.webp',
      '/Pet%20Photography/Xena01Web.webp',
    ],
    mainImage: '/Pet%20Photography/Petpage.avif'
  },
  sport: {
    title: 'Sport',
    subtitle: 'Dinamismo e potenza',
    description: 'Catturare l\'attimo di massima tensione, lo sforzo e la vittoria. Fotografia sportiva che esalta il gesto atletico con stile editoriale.',
    images: ['/Sport/Atletica01.webp', '/Sport/Atletica02.webp', '/Sport/Atletica03.webp', '/Sport/Atletica04.webp', '/Sport/Basket02.webp', '/Sport/Basket03.webp', '/Sport/BeachVolley01.webp', '/Sport/BeachVolley02.webp', '/Sport/BeachVolley03.webp', '/Sport/Boxe01.webp', '/Sport/Boxe02.webp', '/Sport/Boxe03.webp', '/Sport/Boxe04.webp', '/Sport/Calcio01.webp', '/Sport/Calcio02.webp', '/Sport/Calcio03.webp', '/Sport/Calcio04.webp', '/Sport/Calcio05.webp', '/Sport/Calcio06.webp', '/Sport/Calcio07.webp', '/Sport/Vela01.webp', '/Sport/Vela02.webp', '/Sport/Vela03.webp', '/Sport/Vela04.webp', '/Sport/Vela05.webp'],
    mainImage: '/Sport/Sportpage.avif'
  },
  wildlife: {
    title: 'WildLife',
    subtitle: 'L\'anima della natura',
    description: 'Esplorare il mondo selvaggio per immortalare la grandezza della natura incontaminata, con uno stile profondo, drammatico e lussuoso.',
    images: [
      '/WildLife/Alce.webp',
      '/WildLife/Aquila%20Coda%20Bianca.webp',
      '/WildLife/Civetta.webp',
      '/WildLife/Fenicottero.webp',
      '/WildLife/Ibis%20Eremita.webp',
      '/WildLife/Langoon.webp',
      '/WildLife/Leone.webp',
      '/WildLife/Leopardo.webp',
      '/WildLife/Linci.webp',
      '/WildLife/Lupo.webp',
      '/WildLife/Orso.webp',
      '/WildLife/Pellicano%20Riccio.webp',
      '/WildLife/Tigre.webp',
      '/WildLife/Volpe.webp',
    ],
    mainImage: '/WildLife/Wildpage.avif'
  }
};

type Props = {
  params: Promise<{ slug: string }>;
};

// SSG: Genera staticamente le rotte in fase di build
export async function generateStaticParams() {
  return Object.keys(servicesSeo).map((slug) => ({
    slug,
  }));
}

// Meta tag dinamici basati sulla categoria per la SEO locale
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  if (!isValidServiceCategory(slug)) {
    return {
      title: "Servizio Non Trovato | Aldo Giuliani",
    };
  }

  const seoData = servicesSeo[slug];

  return {
    title: seoData.title,
    description: seoData.description,
    openGraph: {
      title: seoData.title,
      description: seoData.description,
      type: "website",
      url: `https://aldogiuliani.it/servizi/${slug}`,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.title,
      description: seoData.description,
      images: ["/og-image.jpg"],
    },
    alternates: {
      canonical: `https://aldogiuliani.it/servizi/${slug}`,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const service = servicesData[slug];

  if (!service || !isValidServiceCategory(slug)) {
    notFound();
  }

  const seoData = servicesSeo[slug];

  // Schema.org BreadcrumbList locale per questa specifica pagina
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://aldogiuliani.it"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Servizi",
        "item": "https://aldogiuliani.it/servizi"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": seoData.h1,
        "item": `https://aldogiuliani.it/servizi/${slug}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    <main className="min-h-screen bg-[var(--background)]">
      {/* Service Hero */}
      <section data-nav-transparent="true" className="relative h-[70vh] md:h-auto md:aspect-video w-full flex items-center justify-center overflow-hidden">
        <Image
          src={service.mainImage}
          alt={service.title}
          fill
          className="object-cover"
          priority
          unoptimized={service.mainImage.endsWith('.avif')}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center px-6 mt-16">
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">
            {service.title}
          </h1>
          <p className="text-base md:text-lg tracking-[0.4em] uppercase text-white mb-8 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {service.subtitle}
          </p>
        </div>
      </section>

      {/* Service Description */}
      <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <p className="text-xl md:text-2xl font-serif leading-relaxed text-[var(--foreground)]">
          {service.description}
        </p>
        {service.tagline && (
          <div className="mt-12 text-center leading-none">
            <p className="font-serif text-xl md:text-2xl tracking-widest text-[var(--champagne)] uppercase mb-2">Esclusivamente in</p>
            <p className="font-serif text-5xl md:text-7xl tracking-widest text-[var(--champagne)] uppercase leading-tight">Bianco e Nero</p>
          </div>
        )}
      </section>

      {/* Marquee Gallery as requested in Task 1 */}
      <section className="py-12 bg-[var(--background)]">
        <div className="text-center mb-12">
          <h2 className="text-sm tracking-[0.3em] uppercase text-[var(--champagne)]">Galleria</h2>
        </div>
        <Marquee images={service.images} speed={0.5} />
      </section>

      {/* Call to Action for the specific service */}
      <section className="py-32 bg-[var(--foreground)] text-center px-6">
        <h2 className="font-serif text-4xl text-white mb-8">Vuoi raccontare la tua storia?</h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {slug !== 'wildlife' && (
            <Link href={`/preventivo?servizio=${slug}`}>
              <Button
                variant="outline"
                className="border-[var(--champagne)] text-[var(--champagne)] bg-black/20 hover:bg-[var(--champagne)] hover:text-black hover:scale-105 duration-500 shadow-lg shadow-[rgba(197,160,89,0.1)] px-10 py-4"
              >
                Preventivo {service.title}
              </Button>
            </Link>
          )}
          {(slug === 'sport' || slug === 'wildlife') && (
            <Button
              variant="outline"
              className="border-[var(--champagne)] text-[var(--champagne)] bg-black/20 hover:bg-[var(--champagne)] hover:text-black hover:scale-105 duration-500 shadow-lg shadow-[rgba(197,160,89,0.1)] px-10 py-4"
            >
              COMPRA FOTO
            </Button>
          )}
        </div>
      </section>
    </main>
    </>
  );
}
