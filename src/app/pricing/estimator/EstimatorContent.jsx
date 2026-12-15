"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, CheckCircle, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import CountryAutocomplete from "@/components/shared/CountryAutocomplete";
import { estimatorSolutions, capabilitiesList, deploymentOptions, currencyOptions, scaleFields } from "@/lib/estimatorData";
import { submitEstimator } from "./actions";

const steps = [
  { id: 1, label: "Contact" },
  { id: 2, label: "Location" },
  { id: 3, label: "Organization" },
  { id: 4, label: "Scale" },
  { id: 5, label: "Capabilities" },
  { id: 6, label: "Deployment" },
  { id: 7, label: "Result" },
];

export default function EstimatorContent() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    contactName: "",
    contactOrganization: "",
    contactEmail: "",
    contactPhone: "",
    country: "",
    currency: "USD",
    orgType: "",
    orgTypeSecondary: "",
    orgTypesAdditional: [],
    scale: {},
    capabilities: [],
    deployment: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  const update = (key, value) => setData(prev => ({ ...prev, [key]: value }));
  const currentSolution = estimatorSolutions.find(s => s.slug === data.orgType);
  const fields = scaleFields[data.orgType] || [];

  const canAdvance = () => {
    if (step === 1) return data.contactName.trim().length > 0 && data.contactOrganization.trim().length > 0 && /\S+@\S+\.\S+/.test(data.contactEmail);
    if (step === 2) return data.country.trim().length > 0;
    if (step === 3) return data.orgType.length > 0;
    if (step === 4) return Object.values(data.scale).some(v => v);
    if (step === 5) return data.capabilities.length > 0;
    if (step === 6) return data.deployment.length > 0;
    return true;
  };

  const next = () => { if (canAdvance() && step < 7) setStep(step + 1); };
  const prev = () => { if (step > 1) setStep(step - 1); };

  const [submitted, setSubmitted] = useState(false);
  const [website, setWebsite] = useState("");

  const handleBookReview = async () => {
    setSubmitting(true);
    try {
      const res = await submitEstimator({ ...data, website });
      if (!res.ok) throw new Error(res.error);
      setSubmitted(true);
      toast({ title: "Request Submitted", description: "We'll contact you to review your estimate." });
    } catch (e) {
      toast({ title: "Error", description: e?.message || "Please try again or contact us directly.", variant: "destructive" });
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="container-narrow">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {steps.map((s) => (
            <div key={s.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => s.id < step && setStep(s.id)}
                className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                  s.id === step ? "bg-teal-500 text-white" : s.id < step ? "bg-teal-100 text-teal-700" : "bg-slate-200 text-slate-400"
                }`}
              >
                {s.id < step ? <CheckCircle className="w-4 h-4" /> : s.id}
              </button>
              {s.id < steps.length && <div className={`w-8 h-0.5 ${s.id < step ? "bg-teal-300" : "bg-slate-200"}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 md:p-12"
          >
            {step === 1 && (
              <StepContainer title="Let's start with your details" subtitle="Tell us who you are so we can follow up with your personalized estimate.">
                <div className="space-y-4 max-w-md mx-auto text-left">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Your Name <span className="text-red-400">*</span></label>
                    <input
                      type="text"
                      value={data.contactName}
                      onChange={e => update("contactName", e.target.value)}
                      placeholder="e.g., Dr. Sarah Nakato"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Organization <span className="text-red-400">*</span></label>
                    <input
                      type="text"
                      value={data.contactOrganization}
                      onChange={e => update("contactOrganization", e.target.value)}
                      placeholder="e.g., Mulago National Referral Hospital"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Work Email <span className="text-red-400">*</span></label>
                    <input
                      type="email"
                      value={data.contactEmail}
                      onChange={e => update("contactEmail", e.target.value)}
                      placeholder="you@organization.com"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">Phone <span className="text-slate-400 text-xs">(optional)</span></label>
                    <input
                      type="tel"
                      value={data.contactPhone}
                      onChange={e => update("contactPhone", e.target.value)}
                      placeholder="+256 700 000 000"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-300"
                    />
                  </div>
                </div>
              </StepContainer>
            )}

            {step === 2 && (
              <StepContainer title="Where is your organization located?" subtitle="This helps us tailor the estimate to your region.">
                <div className="space-y-4 max-w-md mx-auto">
                  <label className="block text-sm font-medium text-slate-600 mb-1">Country</label>
                  <CountryAutocomplete
                    value={data.country}
                    onChange={val => update("country", val)}
                    placeholder="e.g., United States, Nigeria, Kenya"
                  />
                  <label className="block text-sm font-medium text-slate-600 mb-1 mt-4">Preferred Currency</label>
                  <select
                    value={data.currency}
                    onChange={e => update("currency", e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-300"
                  >
                    {currencyOptions.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
              </StepContainer>
            )}

            {step === 3 && (
              <StepContainer title="What type of organization are you?" subtitle="Start with your primary type, then add a secondary or additional types if you operate across more than one.">
                <div className="max-w-2xl mx-auto space-y-8">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold tracking-wider uppercase text-teal-600">Primary</span>
                      <span className="text-xs text-slate-400">— required</span>
                    </div>
                    <OrgGrid
                      solutions={estimatorSolutions}
                      selectedSlugs={data.orgType ? [data.orgType] : []}
                      onSelect={(slug) => update("orgType", slug)}
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold tracking-wider uppercase text-slate-500">Secondary</span>
                      <span className="text-xs text-slate-400">— optional</span>
                    </div>
                    <OrgGrid
                      solutions={estimatorSolutions}
                      selectedSlugs={data.orgTypeSecondary ? [data.orgTypeSecondary] : []}
                      onSelect={(slug) => update("orgTypeSecondary", data.orgTypeSecondary === slug ? "" : slug)}
                      disabledSlugs={data.orgType ? [data.orgType] : []}
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold tracking-wider uppercase text-slate-400">Additional</span>
                      <span className="text-xs text-slate-400">— optional, select all that apply</span>
                    </div>
                    <OrgGrid
                      solutions={estimatorSolutions}
                      selectedSlugs={data.orgTypesAdditional || []}
                      onSelect={(slug) => {
                        const cur = data.orgTypesAdditional || [];
                        const next = cur.includes(slug) ? cur.filter(x => x !== slug) : [...cur, slug];
                        update("orgTypesAdditional", next);
                      }}
                      disabledSlugs={[data.orgType, data.orgTypeSecondary].filter(Boolean)}
                    />
                  </div>
                </div>
              </StepContainer>
            )}

            {step === 4 && (
              <StepContainer title="Tell us about your scale" subtitle="Help us understand the size of your deployment.">
                <div className="space-y-4 max-w-md mx-auto">
                  {fields.map(f => (
                    <div key={f.key}>
                      <label className="block text-sm font-medium text-slate-600 mb-1">{f.label}</label>
                      <input
                        type="number"
                        value={data.scale[f.key] || ""}
                        onChange={e => update("scale", { ...data.scale, [f.key]: e.target.value })}
                        placeholder="Enter a number"
                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-300"
                      />
                    </div>
                  ))}
                </div>
              </StepContainer>
            )}

            {step === 5 && (
              <StepContainer title="Which capabilities do you need?" subtitle="Select all that apply to your requirements.">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-3xl mx-auto">
                  {capabilitiesList.map(c => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => {
                        const caps = data.capabilities.includes(c)
                          ? data.capabilities.filter(x => x !== c)
                          : [...data.capabilities, c];
                        update("capabilities", caps);
                      }}
                      className={`flex items-center gap-2 p-3.5 rounded-xl border-2 text-left text-sm transition-all ${
                        data.capabilities.includes(c) ? "border-teal-500 bg-teal-50 text-teal-700" : "border-slate-100 hover:border-slate-200 text-slate-600"
                      }`}
                    >
                      <CheckCircle className={`w-4 h-4 flex-shrink-0 ${data.capabilities.includes(c) ? "text-teal-500" : "text-slate-300"}`} />
                      {c}
                    </button>
                  ))}
                </div>
              </StepContainer>
            )}

            {step === 6 && (
              <StepContainer title="How would you like to deploy?" subtitle="Select your preferred deployment model.">
                <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                  {deploymentOptions.map(d => (
                    <button
                      type="button"
                      key={d}
                      onClick={() => update("deployment", d)}
                      className={`p-4 rounded-xl border-2 text-left text-sm font-medium transition-all ${
                        data.deployment === d ? "border-teal-500 bg-teal-50 text-teal-700" : "border-slate-100 hover:border-slate-200 text-slate-600"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </StepContainer>
            )}

            {step === 7 && (
              <StepContainer title="Your Recommended Solution" subtitle="">
                <div className="max-w-2xl mx-auto">
                  <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl p-8 text-white mb-8">
                    <div className="flex items-center gap-3 mb-4">
                      <Building2 className="w-8 h-8 text-teal-400" />
                      <div>
                        <h3 className="font-heading font-bold text-lg">
                          LifeHealth for {currentSolution?.shortName || "Your Organization"}
                        </h3>
                        <p className="text-sm text-slate-300">Enterprise Edition</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Included Platforms</p>
                        <p className="text-sm font-medium">{currentSolution?.includedPlatforms.length || 4} Core Platforms</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Selected Capabilities</p>
                        <p className="text-sm font-medium">{data.capabilities.length} Capabilities</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Deployment</p>
                        <p className="text-sm font-medium">{data.deployment}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-1">Region</p>
                        <p className="text-sm font-medium">{data.country}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-slate-400 mb-1">Organization Types</p>
                        <p className="text-sm font-medium">
                          {[data.orgType, data.orgTypeSecondary, ...(data.orgTypesAdditional || [])]
                            .filter(Boolean)
                            .map(slug => estimatorSolutions.find(s => s.slug === slug)?.shortName)
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                    </div>
                    {currentSolution && (
                      <div className="border-t border-white/10 pt-4">
                        <p className="text-xs text-slate-400 mb-2">Included Platforms</p>
                        <div className="flex flex-wrap gap-2">
                          {currentSolution.includedPlatforms.map(p => (
                            <span key={p} className="px-2.5 py-1 bg-white/10 rounded-lg text-xs">{p}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
                    <p className="text-sm text-amber-800">
                      This estimate is indicative and based on the information provided. Final scope and pricing are confirmed after discovery and solution design.
                    </p>
                  </div>

                  <div className="text-center space-y-4">
                    {/* Honeypot: hidden from people, catches form-filling bots */}
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={e => setWebsite(e.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />
                    {submitted ? (
                      <div className="inline-flex items-center gap-2 px-6 py-4 bg-teal-50 text-teal-700 font-semibold rounded-xl">
                        <CheckCircle className="w-5 h-5" /> Thanks, we&apos;ve received your request and will be in touch shortly.
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={handleBookReview}
                        disabled={submitting}
                        className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-teal-500/20 disabled:opacity-50"
                      >
                        {submitting ? "Submitting..." : "Book a Pricing Review"} <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                    <p className="text-sm text-slate-400">
                      Or <Link href="/contact" className="text-teal-500 hover:text-teal-600 font-medium">contact sales directly</Link>
                    </p>
                  </div>
                </div>
              </StepContainer>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        {step < 7 && (
          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={prev}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-500 hover:text-navy-900 disabled:opacity-30 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button
              type="button"
              onClick={next}
              disabled={!canAdvance()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-30"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StepContainer({ title, subtitle, children }) {
  return (
    <div className="text-center">
      <h2 className="font-heading font-bold text-2xl md:text-3xl text-navy-900 mb-2">{title}</h2>
      {subtitle && <p className="text-slate-500 mb-8">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </div>
  );
}

function OrgGrid({ solutions, selectedSlugs, onSelect, disabledSlugs = [] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {solutions.map((s) => {
        const SIcon = s.icon;
        const selected = selectedSlugs.includes(s.slug);
        const disabled = disabledSlugs.includes(s.slug);
        return (
          <button
            type="button"
            key={s.slug}
            disabled={disabled}
            onClick={() => onSelect(s.slug)}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
              selected ? "border-teal-500 bg-teal-50" : disabled ? "border-slate-100 opacity-40 cursor-not-allowed" : "border-slate-100 hover:border-slate-200"
            }`}
          >
            <SIcon className={`w-5 h-5 flex-shrink-0 ${selected ? "text-teal-500" : "text-slate-400"}`} />
            <span className="text-sm font-medium text-navy-900">{s.shortName}</span>
          </button>
        );
      })}
    </div>
  );
}