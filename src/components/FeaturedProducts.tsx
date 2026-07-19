import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "./FadeIn";

const products = [
  {
    shop: "Estate Olive Co.",
    name: "Cold Pressed Extra Virgin Oil",
    price: "$28.00",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuARjsnh8gBHT7Rn7afzXJXsFqxWskEeCgEp9EbrENcJST-OUj9zvAvAzHn38Zjj-aYAKcdHQyAc4F1PAZOie-yYF07KKmUHnhAc2X-Ypv7OfCErfNifF0CV4j53SpMWTEcBUBfpY5HCbmapwH-n6mn9RLZP99kXUT1pImdlkSHMkcqIZ69CxnvDjZkbT_Jmxh8wBYZzgmasBkMSkJ7JmTnqQSrZ4SXv0IXDptSrf34fsIm2m1K-91pACg"
  },
  {
    shop: "Buzzed Bees Apiary",
    name: "Wildflower Raw Honeycomb",
    price: "$15.50",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDayN8xOQox1LkLV2Jn4XDY7c3mvMdJ3wnDpmPZ27IbzCE5yBNaBsv47VwPQAjztJ4gcbN6tLcqDmxjiU6T6J9F7tcIWr9hc_frdXhi2xv27iLQ5Dq9uzexg-MPwb3qxm5RSVEbupY2Ia1p-ZED9RV51hI2Tx0EDSAFOxDUcMO1BQO6DCsH9C7wbTVZysLkPil93VNvVL10ugidI2CH1pWFdJoSXGcLYtBq9k7uj41ZEN989_x0CisuAw"
  },
  {
    shop: "Roast & Revel",
    name: "Ethiopian Single Origin Roast",
    price: "$19.00",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYdsPwnhPubuwmG4mjIBgL89jzvCcXtjXNqP-GomUbeeu6O16IKYO0d0GWNTduy7N3Dsgksvp9a1cLMY9ehWvfpB1s8Z2p4LDiFG_zqwfGLU14yapRFdQ36X_qOBed_HuCMMx0bkgQJXKIKvG7UUXY7D1I-bOEhXJq-reeDgx-YQw5sK3DsbB6qNO6X0sOCQbS6gxuOnGztxnnrFqpsbJ5IZNoAOCY5oT2fy39LCNehD6I7XL3djWi-Q"
  },
  {
    shop: "Scent & Soul",
    name: "Cedar & Sage Soy Candle",
    price: "$22.00",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGaBCCjr5yiSwj3t2OheBtiCg9ddQuZbkUMkijIULQnifQ4-VH6oCLcxMfiKhFpkejGKh-9yhUSNML70Jt9nFzh7cxL85m45LizpflPPmaRmYSKIPm26jAya4YaytV0GtwYTicBE5yHWPbRNCO7uVjbM6OzqNoXDoBEH5bSR9jZO5FKQIWJL_SPNVHbIefCIWRHYJZVqYy_CbuZm7Fgkqd6n3ZVO6NgFQq_-pDk8z7MyoatseISHuxoA"
  }
];

export function FeaturedProducts() {
  return (
    <section className="py-xxxl">
      <div className="max-w-max-width mx-auto px-margin-desktop">
        <FadeIn>
          <div className="flex justify-between items-end mb-xxl">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Trending Today</h2>
            </div>
            <div className="flex gap-md">
              <button className="p-2 border border-outline-variant rounded-full text-secondary hover:border-primary hover:text-primary transition-all">
                <ChevronLeft size={24} />
              </button>
              <button className="p-2 border border-outline-variant rounded-full text-secondary hover:border-primary hover:text-primary transition-all">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg">
          {products.map((product, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group">
                <div className="relative aspect-square rounded-nearmart overflow-hidden bg-surface-container mb-md">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt={product.name} src={product.img} />
                  <button className="absolute top-md right-md p-2 rounded-full glass-effect text-charcoal hover:text-primary">
                    <Heart size={20} />
                  </button>
                </div>
                <p className="text-label-sm text-secondary mb-1">{product.shop}</p>
                <h4 className="font-headline-sm text-on-surface mb-xs">{product.name}</h4>
                <p className="text-headline-sm text-primary">{product.price}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
