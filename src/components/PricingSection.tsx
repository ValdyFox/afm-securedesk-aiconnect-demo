import { pricingTiers } from "@/config/site";

export function PricingSection() {
  return (
    <section className="wrap">
      <div className="panel" style={{ maxWidth: "100%" }}>
        <div className="tag-label">
          [<b>pricing</b>] three ways to work with us
        </div>
        <h2 className="sec-title line">Pick what fits, grow into the rest</h2>
        <p className="note line">
          Prices are being finalised — ask us directly for a quote until they're published here.
        </p>
        <div className="pricing-grid">
          {pricingTiers.map((tier) => (
            <div className={`price-card${tier.tag ? " featured" : ""}`} key={tier.id}>
              {tier.tag && <div className="price-tag">{tier.tag}</div>}
              <div className="price-name">{tier.name}</div>
              <div className="price-desc">{tier.description}</div>
              <div className="price-from">
                Starting from <b>₹{tier.priceFrom}</b>
              </div>
              <ul className="price-features">
                {tier.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#book" className="btn btn-secondary btn-sm">
                Ask about {tier.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
