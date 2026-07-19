import { CheckCircle2, ArrowRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

export function About() {
  return (
    <section className="py-xxxl bg-surface-container-low">
      <div className="max-w-max-width mx-auto px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xxl items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-md">
              <div className="space-y-md">
                <FadeIn delay={0.1}>
                  <div className="rounded-nearmart overflow-hidden h-48">
                    <img className="w-full h-full object-cover" alt="Fresh organic tomatoes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgqizvJPuZ4IjP_8PBFSCAaWOAJf1HrcaC7DUYH3rQNMKBmTR1LFqumHQ8fbYMhH7NMzm53p5L01_IbdBmWrySTkFWDfqKsrpot3VLLir4XtM5OlryFTtL9dGV83r42XkFY3-vuvCbLOf5nbMaHySkgm84sAV_PyEj4WcMRnmbHchDpa98kQ6fcjiVn3wnTjr2UFyL01K8Q78FnqM_F6BgYvOdyxZXufUqRWgsqJgqUmkHNOiRvCwCAA" />
                  </div>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <div className="rounded-nearmart overflow-hidden h-64">
                    <img className="w-full h-full object-cover" alt="Artisan potter working" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwWHYds0QxO7GOyJbLn7ssJ_pOE6IwVgd3qCTgpU4pK1L2s2UJtEybmNCiwca-TkG2oZC3UAW40i4LzFtJpWeckEPgt1PNIuny-0DuMP-WYrQnIj21HPfQxcR7d8g6OEn8MGR6YWGzdhdIt5U_WIktgNj4ebIkpA4VwdD_Y25rI4nmtxio7lwv1lmFVmV4slya8v5ie1bpNGe2bPK_Zqs_f3t1LFMiMnIQdSsJBIRQQi-Xd44BeKzuVw" />
                  </div>
                </FadeIn>
              </div>
              <div className="space-y-md pt-xl">
                <FadeIn delay={0.3}>
                  <div className="rounded-nearmart overflow-hidden h-64">
                    <img className="w-full h-full object-cover" alt="Community farmer's market scene" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBox2y-IO22_-KrOhgI8D6bzqrtmxY-qlqMfEJdy9cWeQAT5n7gAd1KsTH0kaTuGCUOh_lfaueQfWD5eidKRST5KAKFexSnnicfz96oxdFbst55NPuE6R0wg4HIvKbhZ9UmX8STF8KXmYaszfwMSkJGlJfASgOTVWkHrpRjrDZ05MMB9OCvDNdrOdJ87hQK2PBOOgBEyV0lZpwxM68gbE-XAQVfoQcZ6yt-UPtfl1sWGrIgFYRSV7TZmQ" />
                  </div>
                </FadeIn>
                <FadeIn delay={0.4}>
                  <div className="rounded-nearmart overflow-hidden h-48">
                    <img className="w-full h-full object-cover" alt="Recycled paper shopping bag" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0YOYu_71WqqsH5WwoOq-W6dMGSAs4GPchLbn8yqYO1tiLPdR_tY3fdIwlq53OCFGuyHBOUjf_F_il1h0qlmzLobDuxsXCCiTgAw6dRmba2xJiHkpGjvx4qCKPDLvjxcD4Cj7R2a32EvGit72Tz0M3aNV433fHISX11jlNV7o7hM0qh0ZiIr6U4SV1A6QZNBbbQTlc1AqWC_Na0BF9ftp2jolE1WJWQsQOgRvhwyVbIITwA92iq1vsug" />
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 px-md lg:px-xxl">
            <FadeIn>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-lg">
                A community soul, <br /><span className="text-primary">hyperlocal heart.</span>
              </h2>
              <p className="font-body-md text-secondary mb-xl leading-relaxed">
                NearMart isn't just a marketplace; it's a movement to bring back the charm of neighborhood commerce. We meticulously vet every merchant to ensure they share our commitment to craftsmanship, sustainability, and quality.
              </p>
              <ul className="space-y-md mb-xxl">
                <li className="flex items-start gap-md">
                  <CheckCircle2 className="text-primary mt-1 shrink-0" size={24} />
                  <div>
                    <p className="font-label-md text-on-surface">Curated Quality</p>
                    <p className="text-body-sm text-secondary">Only the best local artisans make it to our platform.</p>
                  </div>
                </li>
                <li className="flex items-start gap-md">
                  <CheckCircle2 className="text-primary mt-1 shrink-0" size={24} />
                  <div>
                    <p className="font-label-md text-on-surface">Zero Carbon Footprint</p>
                    <p className="text-body-sm text-secondary">Short distances mean fresher food and less waste.</p>
                  </div>
                </li>
              </ul>
              <a className="inline-flex items-center text-primary font-label-md hover:gap-2 transition-all group" href="#">
                Our Merchant Standards <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </a>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
