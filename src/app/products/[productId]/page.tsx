import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import ProductHero from "@/components/products/ProductHero";
import PassportHero from "@/components/products/PassportHero";
import LifeLabHero from "@/components/products/LifeLabHero";
import NexusHero from "@/components/products/NexusHero";
import VimaHero from "@/components/products/VimaHero";
import ProductCapabilityGrid from "@/components/products/ProductCapabilityGrid";
import ProductConnections from "@/components/products/ProductConnections";
import CTABanner from "@/components/shared/CTABanner";
import { products } from "@/lib/productData";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { productSeo, productFaqs } from "@/lib/productSeo";
import ProductFAQ from "@/components/products/ProductFAQ";
import JsonLd from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return Object.keys(products).map((productId) => ({ productId }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = products[productId as keyof typeof products];
  if (!product) return {};
  const seo = productSeo[productId as keyof typeof productSeo];
  return pageMetadata({
    title: seo?.title ?? product.name,
    description: seo?.description ?? product.description,
    path: `/products/${productId}`,
    image: seo && "image" in seo ? seo.image : undefined,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = products[productId as keyof typeof products];

  if (!product) notFound();

  const customHeroes: Record<string, () => React.JSX.Element> = {
    passport: PassportHero,
    lifelab: LifeLabHero,
    nexus: NexusHero,
    vima: VimaHero,
  };
  const CustomHero = customHeroes[productId];

  const ctaCopy: Record<string, { headline: string; subtitle: string }> = {
    lifelab: {
      headline: "Put diagnostic intelligence in every encounter.",
      subtitle:
        "From rapid antigen tests to genomic panels — LifeLab delivers real-time result intelligence, seamless EMR integration, and patient-owned data at every facility tier.",
    },
  };
  const cta = ctaCopy[productId] ?? {
    headline: `Explore ${product.name} With LifeHealth`,
    subtitle: "Talk with our team about how this connected capability can support your healthcare model.",
  };

  const seo = productSeo[productId as keyof typeof productSeo];
  const faqs = productFaqs(productId, product);
  const url = `${SITE_URL}/products/${productId}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: product.name,
      ...(seo && "alternateName" in seo ? { alternateName: seo.alternateName } : {}),
      description: seo?.description ?? product.description,
      url,
      applicationCategory: seo?.applicationCategory ?? "MedicalApplication",
      operatingSystem: seo?.operatingSystem ?? "Web",
      featureList: product.capabilities,
      audience: { "@type": "Audience", audienceType: product.audience },
      ...(seo && "image" in seo ? { image: `${SITE_URL}${seo.image}` } : {}),
      ...(seo && "downloadLinks" in seo ? { installUrl: seo.downloadLinks.map((l) => l.url) } : {}),
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
        { "@type": "ListItem", position: 3, name: product.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      {CustomHero ? <CustomHero /> : <ProductHero product={product} />}
      <ProductCapabilityGrid product={product} />
      <ProductConnections product={product} />
      <ProductFAQ productName={product.name} faqs={faqs} downloadLinks={seo && "downloadLinks" in seo ? seo.downloadLinks : undefined} />
      <CTABanner headline={cta.headline} subtitle={cta.subtitle} />
    </>
  );
}
