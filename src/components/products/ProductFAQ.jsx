// Visible FAQ for a product page. Uses native <details> so it works without
// JavaScript and all answers stay in the HTML that search engines read.
export default function ProductFAQ({ productName, faqs, downloadLinks }) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-narrow">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-600">Questions</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-navy-900 md:text-4xl">{productName}: Frequently Asked Questions</h2>
        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900">
                <h3 className="text-lg">{f.q}</h3>
                <span className="text-2xl text-teal-600 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        {downloadLinks?.length ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {downloadLinks.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800">
                Download on {l.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
