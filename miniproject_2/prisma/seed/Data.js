const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const restaurants = [
    {
      name: "Spice Hub",
      location: "T. Nagar, Chennai",
      image_url: "https://example.com/images/spicehub.jpg",
      offer: "20% off on all biryanis",
    },
    {
      name: "Ocean Bites",
      location: "Besant Nagar, Chennai",
      image_url: "https://example.com/images/oceanbites.jpg",
      offer: "Buy 1 Get 1 on seafood",
    },
    {
      name: "Dosa Delight",
      location: "Anna Nagar, Chennai",
      image_url: "https://example.com/images/dosadelight.jpg",
      offer: "Free chutney combo",
    },
    {
      name: "Burger Barn",
      location: "Velachery, Chennai",
      image_url: "https://example.com/images/burgerbarn.jpg",
      offer: "Flat ₹50 off on combos",
    },
    {
      name: "Pizza Point",
      location: "Adyar, Chennai",
      image_url: "https://example.com/images/pizzapoint.jpg",
      offer: "30% off on large pizzas",
    },
    {
      name: "Cafe Aroma",
      location: "Nungambakkam, Chennai",
      image_url: "https://example.com/images/cafearoma.jpg",
      offer: "Free coffee with breakfast",
    },
    {
      name: "Grill House",
      location: "Kodambakkam, Chennai",
      image_url: "https://example.com/images/grillhouse.jpg",
      offer: "10% cashback on grill items",
    },
    {
      name: "Tandoori Flames",
      location: "Porur, Chennai",
      image_url: "https://example.com/images/tandooriflames.jpg",
      offer: "Free naan on orders above ₹300",
    },
    {
      name: "Veggie Corner",
      location: "Tambaram, Chennai",
      image_url: "https://example.com/images/veggiecorner.jpg",
      offer: "15% off vegetarian meals",
    },
    {
      name: "Sweet Cravings",
      location: "Mylapore, Chennai",
      image_url: "https://example.com/images/sweetcravings.jpg",
      offer: "Free dessert on combo meals",
    },
  ];

  for (const r of restaurants) {
    await prisma.restaurants.create({
      data: r,
    });
  }

  console.log("🌱 Seeded 10 restaurants successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });