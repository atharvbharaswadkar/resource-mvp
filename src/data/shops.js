// src/data/shops.js

export const repairShops = [
    {
        id: 101,
        name: "TechFix Bangalore",
        address: "12, 80 Feet Rd, Koramangala 4th Block",
        area: "Koramangala",
        rating: 4.8,
        reviews: 124,
        verified: true,
        openNow: true,
        specialties: ["Apple", "OnePlus", "Screen Replacement"],
        coordinates: { lat: 12.935, lng: 77.624 }
    },
    {
        id: 102,
        name: "Mobile Master",
        address: "Shop 4, 1st Floor, 27th Main, HSR Layout",
        area: "HSR Layout",
        rating: 4.2,
        reviews: 89,
        verified: true,
        openNow: true,
        specialties: ["Android", "Battery", "Water Damage"],
        coordinates: { lat: 12.912, lng: 77.644 }
    },
    {
        id: 103,
        name: "SP Road Electronics Hub",
        address: "45, SP Road, Nagarathpete",
        area: "SP Road",
        rating: 4.5,
        reviews: 312,
        verified: true, // Key partner for cheap repairs
        openNow: false,
        specialties: ["Motherboard", "Chip Level", "Data Recovery"],
        coordinates: { lat: 12.971, lng: 77.580 }
    },
    {
        id: 104,
        name: "Green E-Waste Recyclers",
        address: "Industrial Area, Peenya",
        area: "Peenya",
        rating: 4.9,
        reviews: 45,
        verified: true,
        openNow: true,
        type: "recycler", // Different type
        specialties: ["Recycling", "Disposal", "Scrap Buying"],
        coordinates: { lat: 13.028, lng: 77.519 }
    },
    {
        id: 105,
        name: "Quick Fix Indiranagar",
        address: "Double Road, Indiranagar 2nd Stage",
        area: "Indiranagar",
        rating: 3.9,
        reviews: 22,
        verified: false,
        openNow: true,
        specialties: ["General Repair", "Tempered Glass"],
        coordinates: { lat: 12.978, lng: 77.640 }
    }
];