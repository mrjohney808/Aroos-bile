import nikahCeremony from "@/assets/nikah-ceremony.jpg";
import shaashSaar from "@/assets/shaash-saar.jpg";
import guntiino from "@/assets/guntiino.jpg";

const cultureItems = [
  {
    image: nikahCeremony,
    title: "The Nikah",
    description:
      "The sacred foundation of the union, bringing families together under traditional values.",
  },
  {
    image: shaashSaar,
    title: "Taash Saar",
    description:
      "Celebrating the bride with traditional scents, songs, and the iconic bridal headscarf ceremony.",
  },
  {
    image: guntiino,
    title: "Hidiyo-Dhaqan Trends",
    description:
      "Modern takes on classic Somali bridal attire, blending traditional fabrics with contemporary silhouettes.",
  },
];

export function CultureCards() {
  return (
    <section className="py-16 px-4">
      <div className="container">
        <div className="grid gap-6 md:grid-cols-3">
          {cultureItems.map((item, index) => (
            <div
              key={item.title}
              className="group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="overflow-hidden rounded-2xl mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
