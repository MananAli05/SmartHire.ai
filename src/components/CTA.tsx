import { FadeIn } from "./FadeIn";

export function CTA() {
  return (
    <section className="py-xxxl px-margin-desktop">
      <FadeIn>
        <div className="max-w-max-width mx-auto rounded-nearmart bg-surface-container-highest p-xxl lg:p-xxxl text-center relative overflow-hidden">
          <div className="absolute -top-xxl -right-xxl w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-xxl -left-xxl w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
          
          <h2 className="font-display text-display text-on-surface mb-lg relative z-10">Ready to discover your neighborhood?</h2>
          <p className="text-body-lg text-secondary mb-xxl max-w-2xl mx-auto relative z-10">
            Join thousands of neighbors who are already discovering the best local products and supporting their local economy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-md justify-center relative z-10">
            <button className="bg-primary text-on-primary px-xxl py-md rounded-nearmart font-headline-sm hover:opacity-90 transition-all">
              Start Shopping
            </button>
            <button className="bg-surface-container-lowest text-charcoal border border-outline-variant px-xxl py-md rounded-nearmart font-headline-sm hover:bg-surface-container-low transition-all">
              Become a Merchant
            </button>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
