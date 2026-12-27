// HAR CLIENT KE LIYE SIRF YE FILE BADLEIN
export const brand = {
  name: "Rameen Fatima",
  tagline: "Six cities, one wardrobe",
  whatsapp: "923150751543", // country code ke saath, sirf digits
  currency: "PKR", // PKR, AED, GBP waghera
  video: "/videos/hero.mp4", // file: public/videos/hero.mp4
};

export const money = (n) =>
  new Intl.NumberFormat("en", { style: "currency", currency: brand.currency, maximumFractionDigits: 0 }).format(n);

export const looks = [
  { name: "Scarlet evening dress", city: "Paris", type: "Evening", price: 2400, img: "https://images.unsplash.com/photo-1678801868819-4e17d4ea7cde?fm=jpg&q=70&w=700&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1586693231040-e89840e7d805?fm=jpg&q=70&w=700&auto=format&fit=crop" },
  { name: "Amber silk dress", city: "Milan", type: "Evening", price: 1850, img: "https://images.unsplash.com/photo-1683660107856-cdad7a562d12?fm=jpg&q=70&w=700&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1783881210991-fe3c3c5759cd?fm=jpg&q=70&w=700&auto=format&fit=crop" },
  { name: "Polka strap dress", city: "New York", type: "Summer", price: 760, img: "https://images.unsplash.com/photo-1617383619176-593fe8bfcde4?fm=jpg&q=70&w=700&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1762154057377-cc9d3dd6900c?fm=jpg&q=70&w=700&auto=format&fit=crop" },
  { name: "Riviera beach look", city: "Lahore", type: "Summer", price: 690, img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?fm=jpg&q=70&w=700&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1788497170799-b9cbb7f1af53?fm=jpg&q=70&w=700&auto=format&fit=crop" },
  { name: "Meadow polka dress", city: "Tokyo", type: "Summer", price: 980, img: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?fm=jpg&q=70&w=700&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1766365350371-655edd36e7b8?fm=jpg&q=70&w=700&auto=format&fit=crop" },
  { name: "Ivory button-up dress", city: "London", type: "Summer", price: 1100, img: "https://images.unsplash.com/photo-1532675432006-329c6fed7045?fm=jpg&q=70&w=700&auto=format&fit=crop",
    img2: "https://images.unsplash.com/photo-1511130558090-00af810c21b1?fm=jpg&q=70&w=700&auto=format&fit=crop" },
];

export const colors = {
  Emerald: "https://images.unsplash.com/photo-1700317440740-627b8c533120?fm=jpg&q=70&w=700&auto=format&fit=crop",
  Midnight: "https://images.unsplash.com/photo-1763625639768-7282f4f0deb7?fm=jpg&q=70&w=700&auto=format&fit=crop",
  Ivory: "https://images.unsplash.com/photo-1766365350485-72904d0529a7?fm=jpg&q=70&w=700&auto=format&fit=crop",
};