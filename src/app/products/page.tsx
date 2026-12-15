import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/productData";
import { productSeo } from "@/lib/productSeo";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = pageMetadata({
  title: "Digital Health Products & Apps",
  description:
    "Explore LifeHealth's connected digital health products: Passport health record app, Nexus clinical app, LifeLab lab system, X-Validator identity verification and VIMA AI.",
  path: "/products",
});

export default function ProductsPage() {
  const entries = Object.entries(products);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: entries.map(([id, p], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${SITE_URL}/products/${id}`,
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <JsonLd data={itemList} />
      <div className="container-wide">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-600">Products</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold text-navy-900 md:text-5xl">
          Connected digital health products for people, providers and health systems
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
          Every LifeHealth product works on its own and as part of one platform, sharing verified identity, consented
          records and AI across patients, clinicians, laboratories and governments.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {entries.map(([id, p]) => (
            <Link
              key={id}
              href={`/products/${id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-teal-300 hover:shadow-md"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-teal-600">{p.audience}</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900">{p.name}</h2>
              <p className="mt-1 font-semibold text-slate-700">{productSeo[id as keyof typeof productSeo]?.title.split(": ")[1] ?? p.hero}</p>
              <p className="mt-3 leading-relaxed text-slate-600">{p.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-600 group-hover:text-teal-700">
                Learn more about {p.name} <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
