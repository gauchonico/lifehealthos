import EstimatorContent from "./EstimatorContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing Estimator",
  description:
    "Get an indicative LifeHealth estimate based on your organization type, scale, capabilities and deployment model.",
  path: "/pricing/estimator",
});

export default function PricingEstimatorPage() {
  return <EstimatorContent />;
}
