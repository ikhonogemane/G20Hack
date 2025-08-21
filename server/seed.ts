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

    // Seed South African villages with authentic tribal cultures
    const villageData = [
      {
        name: "Zulu Traditional Village - KwaZulu-Natal",
        description: "Experience the proud warrior culture of the Zulu nation. Witness traditional spear throwing, isicathamiya singing, and beer ceremonies in authentic beehive huts. Learn about King Shaka's legacy and modern Zulu traditions in the heart of KwaZulu-Natal.",
        country: "South Africa",
        region: "KwaZulu-Natal Province",
        category: "rituals",
        imageUrl: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.9",
        visitCount: 3847,
        experienceDuration: 90
      },
      {
        name: "Xhosa Cultural Village - Eastern Cape",
        description: "Discover the rich heritage of the 'Red Blanket People' in the birthplace of Nelson Mandela. Experience traditional initiation ceremonies, click language lessons, and authentic rondavel architecture. Participate in ancestral worship rituals and traditional cooking.",
        country: "South Africa",
        region: "Eastern Cape Province",
        category: "rituals",
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1570205146946-4746d4ed2834?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1531722569936-825d3dd91b15?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
        ],
        rating: "4.8",
        visitCount: 2934,
        experienceDuration: 75
      },
      {
        name: "Tswana Heritage Village - North West Province",
        description: "Visit traditional Tswana homesteads and experience authentic kgotla (community meetings). Learn traditional pottery, basket weaving, and enjoy bogobe (sorghum porridge). Witness traditional Setinkane music and participate in cattle herding activities.",
        country: "South Africa",
        region: "North West Province",
        category: "crafts",
        imageUrl: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1582550945154-019d7950d431?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1541979180-d745008f86a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1528181304800-259b08848526?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.7",
        visitCount: 2156,
        experienceDuration: 80
      },
      {
        name: "Sotho Mountain Village - Free State",
        description: "Experience authentic Basotho culture in the Maloti Mountains. Learn traditional horseback riding, blanket weaving, and mountain survival skills. Participate in traditional sorghum beer brewing and enjoy authentic morogo (wild spinach) dishes.",
        country: "South Africa",
        region: "Free State Province",
        category: "food",
        imageUrl: "https://images.unsplash.com/photo-1528127269322-539801943592?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1509105494475-358d372e6ade?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1531251445707-1f000e1e87d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.6",
        visitCount: 1743,
        experienceDuration: 70
      },
      {
        name: "Ndebele Art Village - Mpumalanga",
        description: "Immerse yourself in the vibrant geometric art tradition of the Ndebele people. Learn traditional house painting, beadwork, and metal work. Experience colorful traditional dress and authentic amadumbe (sweet potato) cuisine in beautifully decorated homesteads.",
        country: "South Africa",
        region: "Mpumalanga Province",
        category: "crafts",
        imageUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.9",
        visitCount: 3284,
        experienceDuration: 85
      },
      {
        name: "Venda Sacred Forest Village - Limpopo",
        description: "Discover the mystical traditions of the Venda people in their sacred forests. Experience traditional drumming ceremonies, ancestral python worship, and domba initiation dances. Learn about sacred lakes, traditional healing, and authentic mufumbu (wild vegetable) cuisine.",
        country: "South Africa",
        region: "Limpopo Province",
        category: "music",
        imageUrl: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
        vrImages: [
          "https://images.unsplash.com/photo-1549778399-f94fd24d4697?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
        ],
        rating: "4.8",
        visitCount: 2567,
        experienceDuration: 95
      }
    ];

    const insertedVillages = await db.insert(villages).values(villageData).returning();
    console.log(`Inserted ${insertedVillages.length} villages`);

    // Seed South African entrepreneurs
    const entrepreneurData = [
      {
        name: "Nomsa Zulu",
        email: "nomsa@zulubeadwork.co.za",
        location: "KwaZulu-Natal Province, South Africa",
        biography: "Master Zulu beadwork artist and cultural educator from the traditional Zulu heartland. Nomsa creates authentic isishweshwe patterns and love letter beadwork, teaching the sacred meanings behind each color and pattern to preserve Zulu heritage for future generations.",
        profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        villageId: insertedVillages[0].id,
        specialties: ["Zulu Beadwork", "Isishweshwe Textiles", "Cultural Education", "Love Letter Jewelry"],
        monthlyIncome: "850.00",
        familiesSupported: 6,
        isVerified: true
      },
      {
        name: "Mandla Xhosa",
        email: "mandla@xhosacraft.co.za",
        location: "Eastern Cape Province, South Africa",
        biography: "Traditional Xhosa craftsman specializing in hand-carved wooden artifacts and traditional blanket weaving. Mandla preserves the ancient art of creating ceremonial objects used in initiation rites and ancestral worship ceremonies.",
        profileImageUrl: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        villageId: insertedVillages[1].id,
        specialties: ["Wood Carving", "Blanket Weaving", "Ceremonial Objects", "Traditional Crafts"],
        monthlyIncome: "720.00",
        familiesSupported: 4,
        isVerified: true
      },
      {
        name: "Esther Ndebele",
        email: "esther@ndebelearts.co.za",
        location: "Mpumalanga Province, South Africa",
        biography: "Renowned Ndebele artist famous for her vibrant geometric wall paintings and traditional beadwork. Esther leads a women's cooperative that creates authentic Ndebele home decorations and teaches the sacred symbolism behind the traditional patterns.",
        profileImageUrl: "https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        villageId: insertedVillages[4].id,
        specialties: ["Geometric Art", "Wall Painting", "Traditional Beadwork", "Pattern Symbolism"],
        monthlyIncome: "950.00",
        familiesSupported: 8,
        isVerified: true
      },
      {
        name: "Thabang Sotho",
        email: "thabang@basotho.co.za",
        location: "Free State Province, South Africa",
        biography: "Master weaver of traditional Basotho blankets and expert horseman from the Maloti Mountains. Thabang teaches traditional mountain survival skills and creates authentic mokorotlo (traditional hat) patterns that tell the story of Basotho heritage.",
        profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        villageId: insertedVillages[3].id,
        specialties: ["Blanket Weaving", "Traditional Hats", "Mountain Survival", "Horseback Skills"],
        monthlyIncome: "680.00",
        familiesSupported: 5,
        isVerified: true
      }
    ];

    const insertedEntrepreneurs = await db.insert(entrepreneurs).values(entrepreneurData).returning();
    console.log(`Inserted ${insertedEntrepreneurs.length} entrepreneurs`);

    // Seed authentic South African products and experiences
    const productData = [
      {
        name: "Zulu Love Letter Beadwork",
        description: "Authentic Zulu beaded jewelry that conveys traditional love messages through color symbolism. Each piece is handcrafted with glass beads following ancient patterns that communicate emotions and intentions between loved ones.",
        price: "125.00",
        category: "handcrafts",
        imageUrl: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[0].id,
        availability: 15,
        tags: ["authentic", "handmade", "traditional", "love-letter", "beadwork", "zulu"]
      },
      {
        name: "Zulu Cultural Experience & Traditional Feast",
        description: "Immersive day experience including spear throwing lessons, isicathamiya singing, traditional beer ceremony, and authentic meal of pap, boerewors, and morogo. Learn about King Shaka's legacy and modern Zulu traditions.",
        price: "280.00",
        category: "experiences",
        imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[0].id,
        isExperience: true,
        duration: 540,
        availability: 6,
        tags: ["cultural", "authentic", "feast", "traditional-food", "spear-throwing", "singing"]
      },
      {
        name: "Traditional Basotho Blanket",
        description: "Authentic hand-woven Basotho blanket featuring traditional patterns and symbols. Made from merino wool using centuries-old techniques passed down through generations in the Maloti Mountains.",
        price: "450.00",
        category: "textiles",
        imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[3].id,
        availability: 8,
        tags: ["handwoven", "wool", "traditional", "blanket", "basotho", "mountains"]
      },
      {
        name: "Ndebele Geometric Wall Art",
        description: "Vibrant hand-painted canvas featuring authentic Ndebele geometric patterns with sacred symbolism. Each piece tells a story through traditional colors and shapes that represent different aspects of Ndebele culture.",
        price: "320.00",
        category: "art",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[2].id,
        availability: 12,
        tags: ["geometric", "wall-art", "traditional", "patterns", "ndebele", "handpainted"]
      },
      {
        name: "Xhosa Ceremonial Carved Staff",
        description: "Traditional hand-carved wooden ceremonial staff used in Xhosa ancestral worship and initiation ceremonies. Made from indigenous hardwood with traditional symbols and patterns.",
        price: "180.00",
        category: "handcrafts",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[1].id,
        availability: 6,
        tags: ["wood-carving", "ceremonial", "traditional", "xhosa", "sacred", "handcrafted"]
      },
      {
        name: "Traditional South African Food Experience",
        description: "Learn to prepare and enjoy authentic South African dishes including bobotie, samp and beans, biltong making, and traditional rooibos tea ceremony. Includes recipe collection and cultural stories.",
        price: "195.00",
        category: "experiences",
        imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[1].id,
        isExperience: true,
        duration: 300,
        availability: 10,
        tags: ["food", "cooking", "bobotie", "samp-beans", "biltong", "traditional-recipes"]
      },
      {
        name: "Rooibos & Honeybush Tea Collection",
        description: "Premium collection of authentic South African rooibos and honeybush teas sourced directly from Cederberg mountains. Includes traditional preparation instructions and health benefits guide.",
        price: "85.00",
        category: "food",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[2].id,
        availability: 25,
        tags: ["tea", "rooibos", "honeybush", "organic", "traditional", "mountain-sourced"]
      },
      {
        name: "Traditional Biltong & Droëwors Pack",
        description: "Authentic South African biltong and droëwors made using traditional family recipes. Air-dried premium beef seasoned with coriander, salt, and traditional spices. Perfect protein snack or gift.",
        price: "95.00",
        category: "food",
        imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
        entrepreneurId: insertedEntrepreneurs[3].id,
        availability: 20,
        tags: ["biltong", "droewors", "traditional", "dried-meat", "protein", "spiced"]
      }
    ];

    const insertedProducts = await db.insert(products).values(productData).returning();
    console.log(`Inserted ${insertedProducts.length} products`);

    // Seed South African rural development training modules
    const trainingData = [
      {
        title: "Marketing Traditional Crafts Online - Ubuntu Business Approach",
        description: "Learn to promote authentic South African traditional crafts using digital marketing while maintaining cultural integrity. Covers WhatsApp Business, Facebook Marketplace, and Ubuntu business principles for community-based marketing.",
        category: "marketing",
        difficulty: "beginner",
        duration: 60,
        videoUrl: "https://example.com/sa-craft-marketing",
        materialUrls: ["https://example.com/ubuntu-business-guide.pdf", "https://example.com/whatsapp-business-templates.pdf", "https://example.com/cultural-integrity-guide.pdf"]
      },
      {
        title: "Setting Up Your Spaza Shop Online - From Township to Global",
        description: "Transform your traditional spaza shop or craft business into an online store. Learn e-commerce platforms, payment solutions suitable for South Africa (SnapScan, Zapper), and inventory management for traditional products.",
        category: "ecommerce",
        difficulty: "intermediate",
        duration: 120,
        videoUrl: "https://example.com/spaza-to-online",
        materialUrls: ["https://example.com/sa-ecommerce-setup.pdf", "https://example.com/payment-solutions-sa.pdf", "https://example.com/traditional-product-photography.pdf"]
      },
      {
        title: "Digital Literacy for Rural South African Entrepreneurs",
        description: "Essential computer and mobile skills adapted for South African context. Learn to use smartphones, basic computer skills, internet safety, and digital communication in both English and local languages.",
        category: "digital-literacy",
        difficulty: "beginner",
        duration: 90,
        videoUrl: "https://example.com/sa-digital-basics",
        materialUrls: ["https://example.com/digital-guide-multilingual.pdf", "https://example.com/smartphone-guide-sa.pdf"]
      },
      {
        title: "Traditional Knowledge & Modern Business - Heritage Preservation",
        description: "Learn how to document, preserve, and monetize traditional knowledge and crafts while respecting cultural protocols. Covers intellectual property, cultural heritage laws, and ethical business practices for indigenous knowledge.",
        category: "heritage",
        difficulty: "intermediate",
        duration: 75,
        videoUrl: "https://example.com/heritage-business",
        materialUrls: ["https://example.com/cultural-ip-guide.pdf", "https://example.com/traditional-knowledge-documentation.pdf", "https://example.com/ethical-heritage-business.pdf"]
      },
      {
        title: "Cooperative Formation & Ubuntu Economics",
        description: "Learn to establish and manage rural cooperatives based on Ubuntu principles. Covers legal requirements for cooperatives in South Africa, shared resource management, and community-based economic development.",
        category: "cooperative",
        difficulty: "advanced",
        duration: 150,
        videoUrl: "https://example.com/ubuntu-cooperatives",
        materialUrls: ["https://example.com/sa-cooperative-law.pdf", "https://example.com/ubuntu-economics-guide.pdf", "https://example.com/shared-resource-management.pdf"]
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