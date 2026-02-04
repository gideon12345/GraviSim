const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes

// Get all listings with filters
app.get('/api/listings', async (req, res) => {
  const { region, location, available } = req.query;
  const where = {};

  if (region) where.region = { contains: region, mode: 'insensitive' };
  if (location) where.location = { contains: location, mode: 'insensitive' };
  if (available) where.available = available === 'true';

  try {
    const listings = await prisma.listing.findMany({ where });
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching listings' });
  }
});

// Aggregate (Create/Ingest) listings
app.post('/api/aggregate', async (req, res) => {
  const { listings } = req.body; // Expects array of listings
  if (!listings || !Array.isArray(listings)) {
    return res.status(400).json({ error: 'Invalid data format' });
  }

  try {
    const createdListings = await Promise.all(
      listings.map(listing =>
        prisma.listing.create({
          data: {
            title: listing.title,
            description: listing.description,
            price: parseFloat(listing.price),
            region: listing.region || 'Nairobi',
            location: listing.location,
            available: listing.available !== false, // default true
            imageUrl: listing.imageUrl,
            source: listing.source || 'Manual Aggregation',
            bedrooms: listing.bedrooms ? parseInt(listing.bedrooms) : null,
            bathrooms: listing.bathrooms ? parseInt(listing.bathrooms) : null,
            sqft: listing.sqft ? parseInt(listing.sqft) : null
          }
        })
      )
    );
    res.json({ message: 'Listings aggregated', count: createdListings.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error aggregating listings' });
  }
});

// Seed/Reset for Demo
app.post('/api/seed', async (req, res) => {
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
    res.json({ message: "Database seeded" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Seeding failed" });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
