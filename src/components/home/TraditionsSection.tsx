import { Button } from "@/components/ui/button";
import somaliBride from "@/assets/somali-bride.jpg";
import hennaHands from "@/assets/henna-hands.jpg";
import weddingJewelry from "@/assets/wedding-jewelry.jpg";

export function TraditionsSection() {
  return (
    <section className="bg-olive-light py-16 px-4">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 text-xs font-medium uppercase tracking-wider bg-rose-light text-rose-foreground rounded-full">
              Traditional
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              Dhaqanka Somalida
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Honoring our rich heritage through traditional Somali wedding
              ceremonies. From the sacred Nikah to the vibrant Taash Saar, we
              help you weave culture into your modern celebration.
            </p>
            <Button variant="olive" size="lg">
              Explore Traditions
            </Button>
          </div>

          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl relative group cursor-pointer">
                <img
                  src={somaliBride}
                  alt="Beautiful Somali bride in traditional red wedding dress"
                  className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button variant="secondary" className="scale-90 group-hover:scale-100 transition-transform">
                    View
                  </Button>
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="overflow-hidden rounded-2xl relative group cursor-pointer">
                <img
                  src={hennaHands}
                  alt="Intricate henna designs on bride's hands"
                  className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button variant="secondary" className="scale-90 group-hover:scale-100 transition-transform">
                    View
                  </Button>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl relative group cursor-pointer">
                <img
                  src={weddingJewelry}
                  alt="Traditional Somali wedding gold jewelry"
                  className="w-full h-32 object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button variant="secondary" className="scale-90 group-hover:scale-100 transition-transform">
                    View
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
