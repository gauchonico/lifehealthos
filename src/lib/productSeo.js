// Search-focused copy and structured-data facts for /products/* pages.
// Titles use the words people actually type into Google; the root layout
// appends " | LifeHealth". Keep titles under ~55 characters and
// descriptions under ~155 so Google shows them in full.

export const productSeo = {
  passport: {
    title: "LifeHealth Passport: Digital Health Record App",
    description:
      "A patient-owned digital health record app for iPhone and Android. Keep your family's medical records, results and vaccinations in one place, with telemedicine and AI support.",
    applicationCategory: "HealthApplication",
    operatingSystem: "iOS, Android",
    alternateName: "My LifeHealth Wallet",
    image: "/passport.png",
    downloadLinks: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.mylifehealthwallet.mylifehealthwallet" },
      { label: "App Store", url: "https://apps.apple.com/us/app/my-lifehealth-wallet/id6502951710" },
    ],
  },
  nexus: {
    title: "LifeHealth Nexus: Clinical App for Health Workers",
    description:
      "A mobile clinical workstation for doctors, nurses and community health workers: verified patient records, vitals and vaccinations, telemedicine and AI-assisted documentation.",
    applicationCategory: "MedicalApplication",
    operatingSystem: "iOS, Android",
    image: "/nexus.png",
  },
  lifelab: {
    title: "LifeLab: Point-of-Care Laboratory Information System",
    description:
      "LifeLab connects point-of-care and bedside lab diagnostics to clinical care: test ordering, specimen capture, offline sync, critical-value alerts and HL7/FHIR EMR integration.",
    applicationCategory: "MedicalApplication",
    operatingSystem: "Web, iOS, Android",
  },
  xvalidator: {
    title: "X-Validator: Patient & Clinician Identity Verification",
    description:
      "Healthcare identity verification that pairs government-issued ID checks with live biometric face matching, step-up reverification and audit-ready reports.",
    applicationCategory: "SecurityApplication",
    operatingSystem: "Web, iOS, Android",
  },
  vima: {
    title: "VIMA: AI Medical Assistant & Clinical Decision Support",
    description:
      "VIMA, the Virtual Intelligent Medical Assistant, summarizes patient records, supports clinical decisions, forecasts demand and detects outbreak signals across LifeHealth.",
    applicationCategory: "MedicalApplication",
    operatingSystem: "Web, iOS, Android",
  },
};

/** Plain-language Q&A built only from the product facts in productData. */
export function productFaqs(id, product) {
  const seo = productSeo[id] || {};
  const faqs = [
    { q: `What is ${product.name}?`, a: product.description },
    { q: `Who is ${product.name} for?`, a: `${product.name} is built for ${product.audience.toLowerCase()}, as part of the LifeHealth platform (${product.layer}).` },
    { q: `What can ${product.name} do?`, a: `Key capabilities include: ${product.capabilities.join("; ")}.` },
    { q: `How does ${product.name} work with other LifeHealth products?`, a: `${product.relationships.join(". ")}.` },
  ];
  if (seo.downloadLinks) {
    faqs.push({
      q: `Where can I download ${product.name}?`,
      a: `${product.name}${seo.alternateName ? ` (listed as "${seo.alternateName}")` : ""} is available on ${seo.downloadLinks.map((l) => l.label).join(" and ")}.`,
    });
  }
  return faqs;
}
