const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        await prisma.listing.deleteMany({});
        await prisma.listing.createMany({
            data: [
                {
                    title: "Modern Apartment in Westlands",
                    description: "Luxury 2 bedroom apartment with city view.",
                    price: 85000,
                    region: "Nairobi",
                    location: "Westlands",
                    available: true,
                    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80",
                    source: "System",
                    bedrooms: 2,
                    bathrooms: 2,
                    sqft: 1200
                },
                {
                    title: "Cozy Studio in Kilimani",
                    description: "Fully furnished studio, walking distance to malls.",
                    price: 45000,
                    region: "Nairobi",
                    location: "Kilimani",
                    available: true,
                    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
                    source: "System",
                    bedrooms: 1,
                    bathrooms: 1,
                    sqft: 500
                },
                {
                    title: "Executive Villa in Runda",
                    description: "5 bedroom ensuite with DSQ and lush gardens.",
                    price: 350000,
                    region: "Nairobi",
                    location: "Runda",
                    available: true,
                    imageUrl: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80",
                    source: "System",
                    bedrooms: 5,
                    bathrooms: 6,
                    sqft: 4500
                },
                {
                    title: "Family Home in Karen",
                    description: "Spacious 4 bedroom house with large garden.",
                    price: 250000,
                    region: "Nairobi",
                    location: "Karen",
                    available: true,
                    imageUrl: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80",
                    source: "System",
                    bedrooms: 4,
                    bathrooms: 3,
                    sqft: 3200
                },
                {
                    title: "Penthouse in Kileleshwa",
                    description: "High end finishes, gym and pool.",
                    price: 120000,
                    region: "Nairobi",
                    location: "Kileleshwa",
                    available: false,
                    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
                    source: "System",
                    bedrooms: 3,
                    bathrooms: 3,
                    sqft: 2800
                }
            ]
        });
        console.log("Database seeded successfully");
    } catch (e) {
        console.error(e);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

main();
