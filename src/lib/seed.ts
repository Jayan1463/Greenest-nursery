import { collection, addDoc, getDocs, deleteDoc, query } from "firebase/firestore";
import { db } from "./firebase";

const PRODUCTS = [
  { name: "Fiddle Leaf Fig", category: "Indoor", price: 84, imageURL: "https://images.unsplash.com/photo-1597055110281-9169604db66d?q=80&w=1528&auto=format&fit=crop", rating: 4.8, stock: 15 },
  { name: "Monstera Thai Constellation", category: "Rare", price: 120, imageURL: "https://images.unsplash.com/photo-1628156112237-013a699b0394?q=80&w=1528&auto=format&fit=crop", rating: 4.9, stock: 3 },
  { name: "Snake Plant Zeylanica", category: "Indoor", price: 35, imageURL: "https://images.unsplash.com/photo-1593482815045-341e6c382959?q=80&w=1528&auto=format&fit=crop", rating: 4.7, stock: 50 },
  { name: "Olive Tree", category: "Outdoor", price: 95, imageURL: "https://images.unsplash.com/photo-1510271317118-8098c47fcfef?q=80&w=1528&auto=format&fit=crop", rating: 4.9, stock: 8 },
  { name: "Blue Agave", category: "Succulents", price: 45, imageURL: "https://images.unsplash.com/photo-1517119561081-37ce90c9603f?q=80&w=1528&auto=format&fit=crop", rating: 4.6, stock: 20 },
  { name: "Organic Fertilizer", category: "Supplies", price: 18, imageURL: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?q=80&w=1528&auto=format&fit=crop", rating: 5.0, stock: 100 },
  { name: "Pothos Golden", category: "Indoor", price: 25, imageURL: "https://images.unsplash.com/photo-1637967886160-fd789376aeb2?q=80&w=1528&auto=format&fit=crop", rating: 4.8, stock: 40 },
  { name: "String of Pearls", category: "Succulents", price: 30, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1528&auto=format&fit=crop", rating: 4.5, stock: 25 },
  { name: "Pink Princess Philodendron", category: "Rare", price: 150, imageURL: "https://images.unsplash.com/photo-1620191918375-9268686ffb7f?q=80&w=1287&auto=format&fit=crop", rating: 4.9, stock: 5 },
  { name: "Ceramic Minimalist Pot", category: "Supplies", price: 40, imageURL: "https://images.unsplash.com/photo-1485955900006-10f4d324d446?q=80&w=1528&auto=format&fit=crop", rating: 5.0, stock: 30 },
  { name: "Calathea Orbifolia", category: "Indoor", price: 45, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 12 },
  { name: "Raven ZZ Plant", category: "Rare", price: 65, imageURL: "https://images.unsplash.com/photo-1632207691143-6acb2474f244?q=80&w=1335&auto=format&fit=crop", rating: 4.9, stock: 7 },
  { name: "Bird of Paradise", category: "Outdoor", price: 110, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 10 },
  { name: "Aloe Vera Barbadensis", category: "Succulents", price: 20, imageURL: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=1364&auto=format&fit=crop", rating: 4.7, stock: 60 },
  { name: "Echeveria Lola", category: "Succulents", price: 15, imageURL: "https://images.unsplash.com/photo-1509309851608-2782e4439c2c?q=80&w=1335&auto=format&fit=crop", rating: 4.6, stock: 45 },
  { name: "Peace Lily", category: "Indoor", price: 28, imageURL: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?q=80&w=1287&auto=format&fit=crop", rating: 4.6, stock: 35 },
  { name: "Rubber Plant Tineke", category: "Indoor", price: 42, imageURL: "https://images.unsplash.com/photo-1512428559081-561b65e94b79?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 20 },
  { name: "Spider Plant", category: "Indoor", price: 18, imageURL: "https://images.unsplash.com/photo-1572623349740-44930b6ae90b?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 55 },
  { name: "Boston Fern", category: "Indoor", price: 24, imageURL: "https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=1287&auto=format&fit=crop", rating: 4.5, stock: 15 },
  { name: "Chinese Money Plant", category: "Indoor", price: 32, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.9, stock: 25 },
  { name: "Swiss Cheese Plant", category: "Indoor", price: 55, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 18 },
  { name: "Devil's Ivy (Neon)", category: "Indoor", price: 22, imageURL: "https://images.unsplash.com/photo-1637967886160-fd789376aeb2?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 40 },
  { name: "Variegated Monstera Albo", category: "Rare", price: 450, imageURL: "https://images.unsplash.com/photo-1628156112237-013a699b0394?q=80&w=1287&auto=format&fit=crop", rating: 5.0, stock: 2 },
  { name: "Anthurium Clarinervium", category: "Rare", price: 85, imageURL: "https://images.unsplash.com/photo-1636254440723-524674060cb5?q=80&w=1287&auto=format&fit=crop", rating: 4.9, stock: 5 },
  { name: "Philodendron Birkin", category: "Rare", price: 38, imageURL: "https://images.unsplash.com/photo-1620191918375-9268686ffb7f?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 12 },
  { name: "String of Hearts", category: "Rare", price: 45, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 8 },
  { name: "Lavender Provence", category: "Outdoor", price: 15, imageURL: "https://images.unsplash.com/photo-1528722828814-77b9b83acf1d?q=80&w=1287&auto=format&fit=crop", rating: 4.9, stock: 100 },
  { name: "Rosemary Bush", category: "Outdoor", price: 12, imageURL: "https://images.unsplash.com/photo-1515514083313-09753df4a56a?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 80 },
  { name: "Japanese Maple", category: "Outdoor", price: 125, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 5.0, stock: 5 },
  { name: "English Ivy", category: "Outdoor", price: 16, imageURL: "https://images.unsplash.com/photo-1463320144485-3ee42f1577bd?q=80&w=1287&auto=format&fit=crop", rating: 4.5, stock: 60 },
  { name: "Boxwood Topiary", category: "Outdoor", price: 65, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 15 },
  { name: "Jade Plant (Large)", category: "Succulents", price: 48, imageURL: "https://images.unsplash.com/photo-1509423352804-137d1139423d?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 25 },
  { name: "Haworthia Zebra", category: "Succulents", price: 14, imageURL: "https://images.unsplash.com/photo-1445515014084-3dec214e77ef?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 40 },
  { name: "Burro's Tail", category: "Succulents", price: 26, imageURL: "https://images.unsplash.com/photo-1632207691143-6acb2474f244?q=80&w=1287&auto=format&fit=crop", rating: 4.6, stock: 20 },
  { name: "Lithops (Living Stones)", category: "Succulents", price: 22, imageURL: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=1287&auto=format&fit=crop", rating: 4.9, stock: 15 },
  { name: "Christmas Cactus", category: "Succulents", price: 28, imageURL: "https://images.unsplash.com/photo-1509309851608-2782e4439c2c?q=80&w=1287&auto=format&fit=crop", rating: 4.5, stock: 30 },
  { name: "Potting Mix (Premium)", category: "Supplies", price: 14, imageURL: "https://images.unsplash.com/photo-1592150623242-2ef3e17d23f2?q=80&w=1287&auto=format&fit=crop", rating: 5.0, stock: 150 },
  { name: "Copper Watering Can", category: "Supplies", price: 35, imageURL: "https://images.unsplash.com/photo-1485955900006-10f4d324d446?q=80&w=1287&auto=format&fit=crop", rating: 4.9, stock: 40 },
  { name: "Fiskars Pruning Shears", category: "Supplies", price: 25, imageURL: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?q=80&w=1287&auto=format&fit=crop", rating: 5.0, stock: 60 },
  { name: "Full-Spectrum Grow Light", category: "Supplies", price: 45, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 20 },
  { name: "Neem Oil Spray", category: "Supplies", price: 12, imageURL: "https://images.unsplash.com/photo-1592150623242-2ef3e17d23f2?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 100 },
  { name: "Macrame Plant Hanger", category: "Supplies", price: 18, imageURL: "https://images.unsplash.com/photo-1485955900006-10f4d324d446?q=80&w=1287&auto=format&fit=crop", rating: 4.6, stock: 45 },
  { name: "Hoya Heart", category: "Rare", price: 15, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 30 },
  { name: "Blue Star Fern", category: "Indoor", price: 28, imageURL: "https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 12 },
  { name: "Aglaonema Silver Bay", category: "Indoor", price: 34, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 22 },
  { name: "Cast Iron Plant", category: "Indoor", price: 40, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.9, stock: 10 },
  { name: "Begonia Maculata", category: "Rare", price: 48, imageURL: "https://images.unsplash.com/photo-1620191918375-9268686ffb7f?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 6 },
  { name: "Golden Barrel Cactus", category: "Succulents", price: 35, imageURL: "https://images.unsplash.com/photo-1509309851608-2782e4439c2c?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 18 },
  { name: "String of Nickels", category: "Rare", price: 32, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.6, stock: 10 },
  { name: "Red Maranta Prayer Plant", category: "Indoor", price: 26, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 25 },
  { name: "Majesty Palm", category: "Indoor", price: 45, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.5, stock: 15 },
  { name: "Gardenia (Potted)", category: "Outdoor", price: 38, imageURL: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1287&auto=format&fit=crop", rating: 4.9, stock: 12 },
  { name: "Terracotta Pot Set", category: "Supplies", price: 24, imageURL: "https://images.unsplash.com/photo-1485955900006-10f4d324d446?q=80&w=1287&auto=format&fit=crop", rating: 4.7, stock: 60 },
  { name: "Slow-release Fertilizer", category: "Supplies", price: 15, imageURL: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?q=80&w=1287&auto=format&fit=crop", rating: 4.8, stock: 100 },
  { name: "Moisture Meter", category: "Supplies", price: 12, imageURL: "https://images.unsplash.com/photo-1592150623242-2ef3e17d23f2?q=80&w=1287&auto=format&fit=crop", rating: 4.6, stock: 50 },
];

const FREELANCERS = [
  {
    name: "Marcus Vane",
    role: "Landscape Architect",
    rating: 4.9,
    reviews: 124,
    location: "Portland, OR",
    imageURL: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop",
    bio: "Specializing in drought-resistant landscapes and Japanese minimalist gardens.",
    specialties: ["Landscape Design", "Sustainable Gardening"],
    hourlyRate: 45
  },
  {
    name: "Elena Moss",
    role: "Garden Therapist",
    rating: 5.0,
    reviews: 89,
    location: "Austin, TX",
    imageURL: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2574&auto=format&fit=crop",
    bio: "Expert in tropical plants and creating high-vibe living spaces.",
    specialties: ["Indoor Plants", "Tropical Expert"],
    hourlyRate: 60
  }
];

export async function seedDatabase() {
  const productsSnap = await getDocs(collection(db, "products"));
  // Clear and re-seed if we have less than the target to ensure the full catalog is present
  if (productsSnap.size < 50) {
    console.log("Expanding product catalog to 50+ items...");
    // Optional: for (const doc of productsSnap.docs) await deleteDoc(doc.ref);
    
    // Simple way to avoid duplicates if some exist: check names
    const existingNames = productsSnap.docs.map(doc => doc.data().name);
    
    for (const p of PRODUCTS) {
      if (!existingNames.includes(p.name)) {
        await addDoc(collection(db, "products"), p);
      }
    }
    console.log("Products seeded");
  }

  const freelancersSnap = await getDocs(collection(db, "freelancers"));
  if (freelancersSnap.empty) {
    for (const f of FREELANCERS) await addDoc(collection(db, "freelancers"), f);
    console.log("Freelancers seeded");
  }
}
