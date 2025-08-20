import { db } from "./db";
import { villages, entrepreneurs, products, trainingModules } from "@shared/schema";

export async function seedDatabase() {
  console.log("Seeding database...");

  try {
    // Clear existing data
    await db.delete(products);
    await db.delete(entrepreneurs);
    await db.delete(villages);
    await db.delete(trainingModules);

    // Seed villages
    const villageData = [
      {
        name: "Maasai Village Kenya",
        description: "Experience authentic Maasai culture through traditional dances, beadwork, and warrior ceremonies. Learn about sustainable pastoralism and community-based conservation efforts in the heart of the Great Rift Valley.",
        country: "Kenya",
        region: "Kajiado County",
        category: "rituals",
        imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1549778399-f94fd24d4697?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.8",
        visitCount: 2847,
        experienceDuration: 45
      },
      {
        name: "Himalayan Weaving Village",
        description: "Discover the ancient art of traditional Tibetan weaving in this remote mountain village. Watch master weavers create intricate patterns that tell stories passed down through generations.",
        country: "Nepal",
        region: "Mustang District",
        category: "crafts",
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1570205146946-4746d4ed2834?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.9",
        visitCount: 1892,
        experienceDuration: 60
      },
      {
        name: "Amazon Rainforest Community",
        description: "Join the Shipibo people of Peru in their sustainable forest practices. Learn about medicinal plants, traditional fishing techniques, and the intricate art of geometric pattern-making.",
        country: "Peru",
        region: "Ucayali",
        category: "crafts",
        imageUrl: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1582550945154-019d7950d431?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1541979180-d745008f86a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.7",
        visitCount: 3421,
        experienceDuration: 75
      },
      {
        name: "Vietnamese Rice Terrace Village",
        description: "Experience the ancient agricultural wisdom of Sapa's ethnic minorities. Learn about terraced farming, traditional music performances, and authentic Vietnamese cuisine preparation.",
        country: "Vietnam",
        region: "Sapa, Lao Cai",
        category: "food",
        imageUrl: "https://images.unsplash.com/photo-1528181304800-259b08848526?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1509105494475-358d372e6ade?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.6",
        visitCount: 2156,
        experienceDuration: 90
      },
      {
        name: "Andean Music Village",
        description: "Immerse yourself in the rich musical traditions of the Quechua people. Learn to play traditional instruments like the panpipe and charango while enjoying breathtaking mountain views.",
        country: "Bolivia",
        region: "La Paz",
        category: "music",
        imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1531251445707-1f000e1e87d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.5",
        visitCount: 1743,
        experienceDuration: 50
      },
      {
        name: "Moroccan Berber Village",
        description: "Journey into the Atlas Mountains to discover Berber hospitality and ancient traditions. Experience traditional bread-making, henna ceremonies, and stargazing in the desert.",
        country: "Morocco",
        region: "Atlas Mountains",
        category: "rituals",
        imageUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.8",
        visitCount: 2934,
        experienceDuration: 65
      }
    ];

    const insertedVillages = await db.insert(villages).values(villageData).returning();
    console.log(`Inserted ${insertedVillages.length} villages`);

    // Seed entrepreneurs
    const entrepreneurData = [
      {
        name: "Nasirian Maasai",
        email: "nasirian@maasaicraft.ke",
        location: "Kajiado County, Kenya",
        biography: "Master beadwork artisan from a traditional Maasai family. Nasirian has been creating authentic jewelry and accessories for over 15 years, helping support her community through sustainable craft production.",
        profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        villageId: insertedVillages[0].id,
        specialties: ["Beadwork", "Traditional Jewelry", "Cultural Education"],
        monthlyIncome: "450.00",
        familiesSupported: 3,
        isVerified: true
      },
      {
        name: "Pemba Sherpa",
        email: "pemba@himalayanweavers.np",
        location: "Mustang District, Nepal",
        biography: "Third-generation weaver specializing in traditional Tibetan patterns. Pemba leads a cooperative of 12 women weavers, preserving ancient techniques while creating modern applications.",
        profileImageUrl: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        villageId: insertedVillages[1].id,
        specialties: ["Traditional Weaving", "Pattern Design", "Cooperative Leadership"],
        monthlyIncome: "380.00",
        familiesSupported: 5,
        isVerified: true
      },
      {
        name: "Ana Shipibo",
        email: "ana@shipibocrafts.pe",
        location: "Ucayali, Peru",
        biography: "Shipibo artist and healer who creates intricate geometric patterns on textiles and ceramics. Ana also teaches traditional plant medicine knowledge to younger generations.",
        profileImageUrl: "https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        villageId: insertedVillages[2].id,
        specialties: ["Geometric Art", "Traditional Medicine", "Ceramic Pottery"],
        monthlyIncome: "520.00",
        familiesSupported: 4,
        isVerified: true
      }
    ];

    const insertedEntrepreneurs = await db.insert(entrepreneurs).values(entrepreneurData).returning();
    console.log(`Inserted ${insertedEntrepreneurs.length} entrepreneurs`);

    // Seed products
    const productData = [
      {
        name: "Maasai Beaded Necklace",
        description: "Handcrafted traditional beaded necklace made with authentic glass beads in vibrant colors. Each piece represents different aspects of Maasai culture and spirituality.",
        price: "45.00",
        category: "handcrafts",
        imageUrl: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[0].id,
        availability: 25,
        tags: ["authentic", "handmade", "traditional", "jewelry"]
      },
      {
        name: "Maasai Cultural Experience",
        description: "Join our community for a day of traditional Maasai activities including warrior training, traditional cooking, and storytelling around the fire.",
        price: "85.00",
        category: "experiences",
        imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[0].id,
        isExperience: true,
        duration: 480,
        availability: 8,
        tags: ["cultural", "authentic", "educational", "community"]
      },
      {
        name: "Himalayan Wool Scarf",
        description: "Luxurious hand-woven scarf made from high-altitude yak wool using traditional Tibetan patterns. Warm, durable, and beautifully crafted.",
        price: "125.00",
        category: "textiles",
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[1].id,
        availability: 15,
        tags: ["handwoven", "wool", "traditional", "luxury"]
      },
      {
        name: "Shipibo Ceramic Bowl",
        description: "Beautiful ceramic bowl decorated with sacred Shipibo geometric patterns. Each design is unique and carries spiritual significance in Amazonian culture.",
        price: "75.00",
        category: "handcrafts",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[2].id,
        availability: 12,
        tags: ["ceramic", "sacred", "geometric", "unique"]
      }
    ];

    const insertedProducts = await db.insert(products).values(productData).returning();
    console.log(`Inserted ${insertedProducts.length} products`);

    // Seed training modules
    const trainingData = [
      {
        title: "Digital Marketing Basics for Rural Entrepreneurs",
        description: "Learn how to use social media platforms and online tools to promote your products and reach global customers. No technical experience required.",
        category: "marketing",
        difficulty: "beginner",
        duration: 45,
        videoUrl: "https://example.com/marketing-basics",
        materialUrls: ["https://example.com/marketing-guide.pdf", "https://example.com/social-media-templates.zip"]
      },
      {
        title: "Setting Up Your Online Store",
        description: "Step-by-step guide to creating your first e-commerce website using simple, user-friendly platforms. Includes payment setup and inventory management.",
        category: "ecommerce",
        difficulty: "intermediate",
        duration: 90,
        videoUrl: "https://example.com/ecommerce-setup",
        materialUrls: ["https://example.com/store-setup-guide.pdf", "https://example.com/product-photography-tips.pdf"]
      },
      {
        title: "Basic Computer Skills for Entrepreneurs",
        description: "Essential computer and internet skills for rural entrepreneurs. Learn email, file management, and basic software use in simple, easy-to-follow lessons.",
        category: "digital-literacy",
        difficulty: "beginner",
        duration: 60,
        videoUrl: "https://example.com/computer-basics",
        materialUrls: ["https://example.com/computer-guide.pdf"]
      }
    ];

    const insertedTraining = await db.insert(trainingModules).values(trainingData).returning();
    console.log(`Inserted ${insertedTraining.length} training modules`);

    console.log("Database seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}