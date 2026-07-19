import { Star, MapPin, Clock } from "lucide-react";
import { FadeIn } from "./FadeIn";

const shops = [
  {
    name: "The Bloom Studio",
    desc: "Artisanal Florist & Plants",
    rating: "4.9",
    distance: "0.8 mi",
    time: "15-25 min",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCthmN_CdBJalPuYvw4vc7Rfk0wzvB41jlpAze6P1Kd9OCNIWQBkY7ti6XvJ53UQn_neec6YvwJs3t6Uqfh89s15RkMgfpb5gqfCh2HE1HnSk8CMO_C5Ifd73hYqPBCeMlBr_y2658pJrQkRg9XKp26jlTWyFGgyJRMf6V8yrVsIeNRWRVw3_Wrmogq41Py-Hc3zGXlov2eqgkgfRummCwdy-Ep9xVuhbJLnaSlccTd_V2ddyXiK9sHlQ"
  },
  {
    name: "Artisan Curd & Co.",
    desc: "Gourmet Deli & Cheese",
    rating: "4.8",
    distance: "1.2 mi",
    time: "20-35 min",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJhzDwHdsNzFtJFqUW_cAhff0M5ibcF3eMO5sJpCVs9MYqgHJNdZQY853ojjqIie8W2jZ2tXDLWJ1p8NLBnU2XD5GhhsSFXJAJbg9nETktm1LFkwsohgaX8A8i3NOX5Aa6itseR17zWhwVtN6_wShsrcTDU9VEQpReZbpwqVWTSBEP52kkGv8ft9HwHePzPxhYI2U9ZzOoIPVaQ03Tq3oBn8t8dzep6-DT7nCAiEd9h19IJQT3I-ZcfQ"
  },
  {
    name: "Roast & Revel",
    desc: "Micro-Roastery & Cafe",
    rating: "5.0",
    distance: "0.4 mi",
    time: "10-15 min",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQVIHuqT2BnqNxOHtv6bsZ1XMFU3Qmy2SNAInAi2t8uPQe2FtQdSB-GPrE_QxJacCbKJoNPm8OKT-DL2CB-ehEZpCRxkKknAe1smgj6695-W6ovLueXhtffH5Vayr71nCHVRboy9bj3fK3NXCAlr63SHS1X1Zy2qj_Ztpq3V7_hv47MgnA1kf1zeLQfByae50vTTTVWWXBxNo3sZqp1Ia1gxPi0t7XNkVnVbpnP6TdMhNqvMgPNMkOsA"
  }
];

export function FeaturedShops() {
  return (
    <section className="py-xxxl bg-surface">
      <div className="max-w-max-width mx-auto px-margin-desktop">
        <FadeIn>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xxl text-center">Local Gems in Your Area</h2>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl">
          {shops.map((shop, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-surface-container-lowest p-md rounded-nearmart border border-outline-variant card-hover transition-all">
                <div className="h-48 rounded-nearmart overflow-hidden mb-md">
                  <img className="w-full h-full object-cover" alt={shop.name} src={shop.img} />
                </div>
                <div className="flex justify-between items-start mb-base">
                  <div>
                    <h3 className="font-headline-sm text-on-surface">{shop.name}</h3>
                    <p className="text-body-sm text-secondary">{shop.desc}</p>
                  </div>
                  <div className="flex items-center gap-xs bg-primary-fixed px-sm py-1 rounded-full">
                    <Star className="text-[16px] text-on-primary-fixed-variant fill-on-primary-fixed-variant" size={16} />
                    <span className="text-label-sm text-on-primary-fixed-variant">{shop.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-md text-label-sm text-secondary mb-lg">
                  <span className="flex items-center gap-xs">
                    <MapPin className="text-[18px]" size={18} /> {shop.distance}
                  </span>
                  <span className="flex items-center gap-xs">
                    <Clock className="text-[18px]" size={18} /> {shop.time}
                  </span>
                </div>
                <button className="w-full py-sm border border-primary text-primary rounded-nearmart font-label-md hover:bg-primary hover:text-white transition-colors">
                  Visit Store
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
