import { Plant, Users, Moped } from "lucide-react";
import { FadeIn } from "./FadeIn";

export function Features() {
  return (
    <section className="py-xxxl bg-surface-container-low">
      <div className="max-w-max-width mx-auto px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
          <FadeIn delay={0.1}>
            <div className="text-center p-xl">
              <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-lg">
                <span className="text-primary"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg></span>
              </div>
              <h3 className="font-headline-sm text-on-surface mb-md">Absolute Freshness</h3>
              <p className="text-body-sm text-secondary leading-relaxed">Most products are harvested or created the same morning you receive them, bypassing long supply chains.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-center p-xl">
              <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-lg">
                <Users className="text-primary" size={32} />
              </div>
              <h3 className="font-headline-sm text-on-surface mb-md">Community Support</h3>
              <p className="text-body-sm text-secondary leading-relaxed">90% of every dollar spent on NearMart stays within your local neighborhood, fueling small business growth.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="text-center p-xl">
              <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mx-auto mb-lg">
                <span className="text-primary"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="17" r="3"/><circle cx="17" cy="17" r="3"/><path d="M14 17h-4V5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1"/><path d="M16 11h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1"/><path d="M20 11 17.5 6.5A2 2 0 0 0 15.8 5.5H14v5.5"/></svg></span>
              </div>
              <h3 className="font-headline-sm text-on-surface mb-md">Swift Delivery</h3>
              <p className="text-body-sm text-secondary leading-relaxed">Our local delivery heroes ensure your goods arrive within hours using eco-friendly transport methods.</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
