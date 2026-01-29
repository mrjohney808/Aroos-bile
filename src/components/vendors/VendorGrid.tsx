import { Star, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import hennaArtist from "@/assets/henna-artist.jpg";
import venue from "@/assets/venue.jpg";
import catering from "@/assets/catering.jpg";
import photographer from "@/assets/photographer.jpg";
import decoration from "@/assets/decoration.jpg";
import cake from "@/assets/cake.jpg";

const vendors = [
  {
    id: 1,
    name: "Nasra's Bridal Henna",
    category: "HENNA ARTIST",
    location: "Mogadishu & Hargeisa",
    rating: 4.9,
    image: hennaArtist,
    priceLabel: "STARTS AT",
    priceValue: "$150",
  },
  {
    id: 2,
    name: "Royal Palace Hall",
    category: "VENUE",
    location: "Minneapolis, MN",
    rating: 4.7,
    image: venue,
    priceLabel: "CAPACITY",
    priceValue: "500+ Guests",
  },
  {
    id: 3,
    name: "Mama's Somali Kitchen",
    category: "CATERING",
    location: "London, UK",
    rating: 5.0,
    image: catering,
    priceLabel: "SPECIALTY",
    priceValue: "Bariis Iskukaris",
  },
  {
    id: 4,
    name: "Sahal Media Studio",
    category: "PHOTOGRAPHY",
    location: "Hargeisa, Somaliland",
    rating: 4.8,
    image: photographer,
    priceLabel: "PACKAGES FROM",
    priceValue: "$800",
  },
  {
    id: 5,
    name: "Aroos Decor Pro",
    category: "DECORATION",
    location: "Columbus, OH",
    rating: 4.6,
    image: decoration,
    priceLabel: "STYLE",
    priceValue: "Luxury / Traditional",
  },
  {
    id: 6,
    name: "Sweet Somaliland",
    category: "CAKES",
    location: "Djibouti City",
    rating: 4.9,
    image: cake,
    priceLabel: "PRICE RANGE",
    priceValue: "$$ - $$$",
  },
];

export function VendorGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {vendors.map((vendor) => (
        <div
          key={vendor.id}
          className="card-elevated overflow-hidden group hover:shadow-elevated transition-shadow"
        >
          {/* Image */}
          <div className="relative h-48">
            <img
              src={vendor.image}
              alt={vendor.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute top-3 left-3 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider bg-foreground/80 text-white rounded">
              {vendor.category}
            </span>
            <button className="absolute top-3 right-3 h-8 w-8 flex items-center justify-center rounded-full bg-white/90 hover:bg-white transition-colors">
              <Heart className="h-4 w-4 text-rose" />
            </button>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-display font-semibold text-foreground">
                {vendor.name}
              </h3>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="text-primary font-medium">{vendor.rating}</span>
              </div>
            </div>
            <p className="text-sm text-primary mb-3">{vendor.location}</p>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {vendor.priceLabel}
                </p>
                <p className="text-sm font-medium text-primary">
                  {vendor.priceValue}
                </p>
              </div>
              <Button variant="outline" size="sm">
                View Profile
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
