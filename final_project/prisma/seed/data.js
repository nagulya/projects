const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      {
        product_title: "iPhone 14",
        product_description: "Apple smartphone with A15 chip",
        product_price: "80000",
        product_discountpercentage: "10%",
        product_rating: "4.8",
        product_brand: ["Apple"],
        product_tumbnail: "https://dummyimage.com/iphone14",
        product_tags: ["mobile", "electronics"],
        product_images: ["https://dummyimage.com/iphone1", "https://dummyimage.com/iphone2"]
      },
      {
        product_title: "Samsung Galaxy S23",
        product_description: "Flagship Samsung phone",
        product_price: "75000",
        product_discountpercentage: "12%",
        product_rating: "4.7",
        product_brand: ["Samsung"],
        product_tumbnail: "https://dummyimage.com/s23",
        product_tags: ["mobile", "android"],
        product_images: ["https://dummyimage.com/s23-1", "https://dummyimage.com/s23-2"]
      },
      {
        product_title: "Sony Headphones",
        product_description: "Noise cancelling headphones",
        product_price: "15000",
        product_discountpercentage: "15%",
        product_rating: "4.6",
        product_brand: ["Sony"],
        product_tumbnail: "https://dummyimage.com/sony",
        product_tags: ["audio", "electronics"],
        product_images: ["https://dummyimage.com/sony1"]
      },
      {
        product_title: "Dell Laptop",
        product_description: "Powerful laptop for work",
        product_price: "60000",
        product_discountpercentage: "8%",
        product_rating: "4.5",
        product_brand: ["Dell"],
        product_tumbnail: "https://dummyimage.com/dell",
        product_tags: ["laptop", "computer"],
        product_images: ["https://dummyimage.com/dell1"]
      },
      {
        product_title: "Nike Shoes",
        product_description: "Comfortable running shoes",
        product_price: "5000",
        product_discountpercentage: "20%",
        product_rating: "4.4",
        product_brand: ["Nike"],
        product_tumbnail: "https://dummyimage.com/nike",
        product_tags: ["shoes", "sports"],
        product_images: ["https://dummyimage.com/nike1"]
      },
      {
        product_title: "Adidas T-Shirt",
        product_description: "Stylish casual wear",
        product_price: "1500",
        product_discountpercentage: "18%",
        product_rating: "4.3",
        product_brand: ["Adidas"],
        product_tumbnail: "https://dummyimage.com/adidas",
        product_tags: ["clothing"],
        product_images: ["https://dummyimage.com/adidas1"]
      },
      {
        product_title: "HP Printer",
        product_description: "All-in-one printer",
        product_price: "7000",
        product_discountpercentage: "5%",
        product_rating: "4.2",
        product_brand: ["HP"],
        product_tumbnail: "https://dummyimage.com/hp",
        product_tags: ["printer", "office"],
        product_images: ["https://dummyimage.com/hp1"]
      },
      {
        product_title: "Boat Smartwatch",
        product_description: "Fitness tracking smartwatch",
        product_price: "3000",
        product_discountpercentage: "25%",
        product_rating: "4.1",
        product_brand: ["Boat"],
        product_tumbnail: "https://dummyimage.com/boat",
        product_tags: ["watch", "fitness"],
        product_images: ["https://dummyimage.com/boat1"]
      },
      {
        product_title: "Canon Camera",
        product_description: "DSLR camera",
        product_price: "45000",
        product_discountpercentage: "10%",
        product_rating: "4.6",
        product_brand: ["Canon"],
        product_tumbnail: "https://dummyimage.com/canon",
        product_tags: ["camera", "photography"],
        product_images: ["https://dummyimage.com/canon1"]
      },
      {
        product_title: "LG TV",
        product_description: "4K Smart TV",
        product_price: "55000",
        product_discountpercentage: "14%",
        product_rating: "4.7",
        product_brand: ["LG"],
        product_tumbnail: "https://dummyimage.com/lg",
        product_tags: ["tv", "electronics"],
        product_images: ["https://dummyimage.com/lg1"]
      }
    ]
  });

  console.log("✅ 10 Products Seeded Successfully");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });