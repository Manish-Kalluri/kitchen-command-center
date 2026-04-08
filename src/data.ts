import type { FeatureFlags, Product, RequisitionItem } from "./types";

export const featureFlags: FeatureFlags = {
  commandCenterHomepage: true,
  dynamicInventoryAlerts: true,
  chefCentricSearch: true,
  cartRequisitionSync: true,
};

export const deliveryMinimum = 250;

export const categories = [
  "WHAT'S NEW",
  "MEAT & POULTRY",
  "DAIRY & EGGS",
  "CHEESE & CHARCUTERIE",
  "OILS & VINEGARS",
  "BAKING & PASTRY",
  "PRODUCE",
  "FROZEN",
  "SEAFOOD",
  "PANTRY",
  "SUPPLIES",
];

export const categorySlug = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const categoryFromSlug = (slug: string) =>
  categories.find((c) => categorySlug(c) === slug) ?? null;

export const categoryDescriptions: Record<string, string> = {
  "WHAT'S NEW": "Just added to our catalog — seasonal picks and new arrivals from our suppliers.",
  "MEAT & POULTRY": "Premium cuts, whole birds, ground blends, and specialty proteins for every station.",
  "DAIRY & EGGS": "Fresh cream, butter, milk, eggs, and cultured dairy for back-of-house prep.",
  "CHEESE & CHARCUTERIE": "Artisan cheeses, cured meats, and charcuterie board essentials.",
  "OILS & VINEGARS": "Extra virgin olive oils, infused oils, balsamic, wine vinegars, and specialty dressings.",
  "BAKING & PASTRY": "Flours, sugars, chocolate, cocoa, yeast, and pastry supplies.",
  "PRODUCE": "Fresh fruit, vegetables, herbs, and microgreens — sourced daily.",
  "FROZEN": "Frozen proteins, vegetables, dough, fries, and ready-to-cook items.",
  "SEAFOOD": "Fresh and frozen fish, shellfish, and specialty seafood.",
  "PANTRY": "Dry goods, canned staples, grains, pasta, sauces, and seasonings.",
  "SUPPLIES": "Disposables, cleaning products, kitchen tools, and packaging.",
};

export const products: Product[] = [
  // ---- WHAT'S NEW ----
  { id: "n1", sku: "NEW-001", name: "Truffle Honey", brand: "Sabatino", unit: "8 oz", price: 24, inventoryStatus: "in_stock", inventoryCount: 30, orderFrequency: 12, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=300&fit=crop", category: "WHAT'S NEW" },
  { id: "n2", sku: "NEW-002", name: "Black Garlic Paste", brand: "Umami Chef", unit: "16 oz", price: 18, inventoryStatus: "in_stock", inventoryCount: 22, orderFrequency: 8, image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=300&fit=crop", category: "WHAT'S NEW" },
  { id: "n3", sku: "NEW-003", name: "Yuzu Juice", brand: "Yakami Orchard", unit: "12 oz", price: 32, inventoryStatus: "low_stock", inventoryCount: 5, orderFrequency: 6, image: "https://images.unsplash.com/photo-1474979266404-7eaacdc50f73?w=400&h=300&fit=crop", category: "WHAT'S NEW" },
  { id: "n4", sku: "NEW-004", name: "Smoked Sea Salt", brand: "Maldon", unit: "1 lb", price: 14, inventoryStatus: "in_stock", inventoryCount: 40, orderFrequency: 10, image: "https://images.unsplash.com/photo-1518110925495-5fe2c8f2b4c2?w=400&h=300&fit=crop", category: "WHAT'S NEW" },

  // ---- MEAT & POULTRY ----
  { id: "mp1", sku: "MEAT-101", name: "Prime Ribeye Steak", brand: "Creekstone Farms", unit: "10 lb", price: 189, inventoryStatus: "in_stock", inventoryCount: 25, orderFrequency: 45, image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=400&h=300&fit=crop", category: "MEAT & POULTRY" },
  { id: "mp2", sku: "MEAT-102", name: "Whole Chicken", brand: "Bell & Evans", unit: "Case/6", price: 72, inventoryStatus: "in_stock", inventoryCount: 18, orderFrequency: 52, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=300&fit=crop", category: "MEAT & POULTRY" },
  { id: "mp3", sku: "MEAT-103", name: "Ground Beef 80/20", brand: "Angus Reserve", unit: "10 lb", price: 62, inventoryStatus: "in_stock", inventoryCount: 35, orderFrequency: 60, image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=400&h=300&fit=crop", category: "MEAT & POULTRY" },
  { id: "mp4", sku: "MEAT-104", name: "Lamb Rack Frenched", brand: "Superior Farms", unit: "4 racks", price: 145, inventoryStatus: "low_stock", inventoryCount: 3, orderFrequency: 18, image: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400&h=300&fit=crop", category: "MEAT & POULTRY" },
  { id: "p9", sku: "ITEM-771", name: "Duck Fat", brand: "Chef Reserve", unit: "6 qt", price: 88, inventoryStatus: "in_stock", inventoryCount: 15, orderFrequency: 22, image: "https://images.unsplash.com/photo-1615937722923-67f6deaf2cc9?w=400&h=300&fit=crop", category: "MEAT & POULTRY" },
  { id: "mp5", sku: "MEAT-105", name: "Pork Belly Skinless", brand: "Duroc Select", unit: "12 lb", price: 78, inventoryStatus: "in_stock", inventoryCount: 14, orderFrequency: 30, image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop", category: "MEAT & POULTRY" },

  // ---- DAIRY & EGGS ----
  { id: "p1", sku: "ITEM-445", name: "Mozzarella Shredded", brand: "Grande", unit: "5 lb", price: 28, inventoryStatus: "in_stock", inventoryCount: 108, orderFrequency: 71, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=300&fit=crop", category: "DAIRY & EGGS" },
  { id: "p10", sku: "ITEM-105", name: "Heavy Cream", brand: "Dairy Field", unit: "1 gal", price: 17, inventoryStatus: "in_stock", inventoryCount: 90, orderFrequency: 72, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop", category: "DAIRY & EGGS" },
  { id: "p11", sku: "ITEM-110", name: "Unsalted Butter", brand: "Dairy Field", unit: "30 lb", price: 95, inventoryStatus: "in_stock", inventoryCount: 41, orderFrequency: 68, image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=300&fit=crop", category: "DAIRY & EGGS" },
  { id: "de1", sku: "DAIRY-201", name: "Cage-Free Eggs", brand: "Happy Hen", unit: "15 doz", price: 54, inventoryStatus: "in_stock", inventoryCount: 50, orderFrequency: 65, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop", category: "DAIRY & EGGS" },
  { id: "de2", sku: "DAIRY-202", name: "Whole Milk", brand: "Dairy Field", unit: "4 gal", price: 28, inventoryStatus: "in_stock", inventoryCount: 60, orderFrequency: 58, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop", category: "DAIRY & EGGS" },
  { id: "de3", sku: "DAIRY-203", name: "Crème Fraîche", brand: "Vermont Creamery", unit: "2 lb", price: 22, inventoryStatus: "low_stock", inventoryCount: 6, orderFrequency: 20, image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=300&fit=crop", category: "DAIRY & EGGS" },

  // ---- CHEESE & CHARCUTERIE ----
  { id: "cc1", sku: "CHSE-301", name: "Parmigiano Reggiano Wheel", brand: "Zanetti", unit: "80 lb", price: 820, inventoryStatus: "in_stock", inventoryCount: 4, orderFrequency: 30, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=300&fit=crop", category: "CHEESE & CHARCUTERIE" },
  { id: "cc2", sku: "CHSE-302", name: "Gruyère AOP", brand: "Emmi", unit: "10 lb", price: 115, inventoryStatus: "in_stock", inventoryCount: 12, orderFrequency: 25, image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&h=300&fit=crop", category: "CHEESE & CHARCUTERIE" },
  { id: "cc3", sku: "CHSE-303", name: "Prosciutto di Parma", brand: "Citterio", unit: "3 lb", price: 68, inventoryStatus: "in_stock", inventoryCount: 16, orderFrequency: 22, image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&h=300&fit=crop", category: "CHEESE & CHARCUTERIE" },
  { id: "cc4", sku: "CHSE-304", name: "Burrata", brand: "BelGioioso", unit: "8 ct", price: 42, inventoryStatus: "low_stock", inventoryCount: 3, orderFrequency: 35, image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=400&h=300&fit=crop", category: "CHEESE & CHARCUTERIE" },
  { id: "cc5", sku: "CHSE-305", name: "Sopressata", brand: "Fra'Mani", unit: "2 lb", price: 38, inventoryStatus: "in_stock", inventoryCount: 20, orderFrequency: 15, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop", category: "CHEESE & CHARCUTERIE" },

  // ---- OILS & VINEGARS ----
  { id: "ov1", sku: "OIL-401", name: "Extra Virgin Olive Oil", brand: "Colavita", unit: "1 gal", price: 36, inventoryStatus: "in_stock", inventoryCount: 48, orderFrequency: 62, image: "https://images.unsplash.com/photo-1474979266404-7eaacdc50f73?w=400&h=300&fit=crop", category: "OILS & VINEGARS" },
  { id: "ov2", sku: "OIL-402", name: "Truffle Oil", brand: "Urbani", unit: "8.4 oz", price: 28, inventoryStatus: "in_stock", inventoryCount: 22, orderFrequency: 20, image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=300&fit=crop", category: "OILS & VINEGARS" },
  { id: "ov3", sku: "VIN-403", name: "Balsamic Vinegar of Modena", brand: "DeLallo", unit: "16.9 oz", price: 18, inventoryStatus: "in_stock", inventoryCount: 35, orderFrequency: 40, image: "https://images.unsplash.com/photo-1609252924198-4c4c09cd5c98?w=400&h=300&fit=crop", category: "OILS & VINEGARS" },
  { id: "ov4", sku: "OIL-404", name: "Sesame Oil", brand: "Kadoya", unit: "56 oz", price: 22, inventoryStatus: "in_stock", inventoryCount: 18, orderFrequency: 28, image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=300&fit=crop", category: "OILS & VINEGARS" },
  { id: "ov5", sku: "VIN-405", name: "Sherry Vinegar", brand: "Don Bruno", unit: "25 oz", price: 16, inventoryStatus: "out_of_stock", inventoryCount: 0, substituteId: "ov3", orderFrequency: 12, image: "https://images.unsplash.com/photo-1609252924198-4c4c09cd5c98?w=400&h=300&fit=crop", category: "OILS & VINEGARS" },

  // ---- BAKING & PASTRY ----
  { id: "p2", sku: "COCOA-220", name: "Valrhona Cocoa Powder", brand: "Valrhona", unit: "3 kg", price: 76, inventoryStatus: "out_of_stock", inventoryCount: 0, substituteId: "p3", orderFrequency: 55, image: "https://images.unsplash.com/photo-1610611424854-5e07b2345e44?w=400&h=300&fit=crop", category: "BAKING & PASTRY" },
  { id: "p3", sku: "COCOA-221", name: "Callebaut Cocoa Powder", brand: "Callebaut", unit: "3 kg", price: 69, inventoryStatus: "in_stock", inventoryCount: 23, orderFrequency: 42, image: "https://images.unsplash.com/photo-1606312619070-d48b4c652e52?w=400&h=300&fit=crop", category: "BAKING & PASTRY" },
  { id: "bp1", sku: "BAKE-501", name: "All-Purpose Flour", brand: "King Arthur", unit: "50 lb", price: 32, inventoryStatus: "in_stock", inventoryCount: 80, orderFrequency: 70, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop", category: "BAKING & PASTRY" },
  { id: "bp2", sku: "BAKE-502", name: "Granulated Sugar", brand: "Domino", unit: "25 lb", price: 18, inventoryStatus: "in_stock", inventoryCount: 55, orderFrequency: 60, image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=300&fit=crop", category: "BAKING & PASTRY" },
  { id: "bp3", sku: "BAKE-503", name: "Callebaut Dark Chocolate 70%", brand: "Callebaut", unit: "5 lb", price: 58, inventoryStatus: "in_stock", inventoryCount: 15, orderFrequency: 35, image: "https://images.unsplash.com/photo-1606312619070-d48b4c652e52?w=400&h=300&fit=crop", category: "BAKING & PASTRY" },

  // ---- PRODUCE ----
  { id: "p6", sku: "VEG-501", name: "Mirepoix Mix", brand: "Fresh Prep", unit: "10 lb", price: 36, inventoryStatus: "in_stock", inventoryCount: 52, orderFrequency: 51, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop", category: "PRODUCE" },
  { id: "p8", sku: "ITEM-310", name: "Roma Tomatoes", brand: "Produce Daily", unit: "25 lb", price: 39, inventoryStatus: "in_stock", inventoryCount: 67, orderFrequency: 46, image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=300&fit=crop", category: "PRODUCE" },
  { id: "pr1", sku: "PROD-601", name: "Fresh Basil", brand: "Herb Garden", unit: "1 lb", price: 12, inventoryStatus: "in_stock", inventoryCount: 30, orderFrequency: 48, image: "https://images.unsplash.com/photo-1629157299050-e9bc5e11a36d?w=400&h=300&fit=crop", category: "PRODUCE" },
  { id: "pr2", sku: "PROD-602", name: "Baby Arugula", brand: "Local Farms", unit: "3 lb", price: 18, inventoryStatus: "in_stock", inventoryCount: 25, orderFrequency: 38, image: "https://images.unsplash.com/photo-1515686811547-3b4b5ad9a8d1?w=400&h=300&fit=crop", category: "PRODUCE" },
  { id: "pr3", sku: "PROD-603", name: "Lemons", brand: "Sunkist", unit: "Case/115", price: 42, inventoryStatus: "in_stock", inventoryCount: 20, orderFrequency: 55, image: "https://images.unsplash.com/photo-1582087463261-986f1e057e99?w=400&h=300&fit=crop", category: "PRODUCE" },
  { id: "pr4", sku: "PROD-604", name: "Fresh Asparagus", brand: "Produce Daily", unit: "11 lb", price: 48, inventoryStatus: "low_stock", inventoryCount: 5, orderFrequency: 32, image: "https://images.unsplash.com/photo-1515471209610-dae1c92d8777?w=400&h=300&fit=crop", category: "PRODUCE" },

  // ---- FROZEN ----
  { id: "p12", sku: "FRZ-800", name: "French Fries Crinkle Cut", brand: "Silvert Signature", unit: "30 lb", price: 42, inventoryStatus: "in_stock", inventoryCount: 60, orderFrequency: 58, image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop", category: "FROZEN" },
  { id: "fz1", sku: "FRZ-801", name: "Frozen Peas", brand: "Bonduelle", unit: "10 lb", price: 16, inventoryStatus: "in_stock", inventoryCount: 40, orderFrequency: 42, image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400&h=300&fit=crop", category: "FROZEN" },
  { id: "fz2", sku: "FRZ-802", name: "Puff Pastry Sheets", brand: "Dufour", unit: "12 ct", price: 58, inventoryStatus: "in_stock", inventoryCount: 14, orderFrequency: 28, image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop", category: "FROZEN" },
  { id: "fz3", sku: "FRZ-803", name: "Frozen Mango Chunks", brand: "Tropical Sun", unit: "5 lb", price: 22, inventoryStatus: "in_stock", inventoryCount: 18, orderFrequency: 15, image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop", category: "FROZEN" },
  { id: "fz4", sku: "FRZ-804", name: "Frozen Lobster Tails", brand: "Cold Water", unit: "5 lb", price: 135, inventoryStatus: "low_stock", inventoryCount: 2, orderFrequency: 20, image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400&h=300&fit=crop", category: "FROZEN" },

  // ---- SEAFOOD ----
  { id: "p7", sku: "ITEM-902", name: "Atlantic Salmon Fillet", brand: "North Pier", unit: "15 lb", price: 122, inventoryStatus: "low_stock", inventoryCount: 3, orderFrequency: 37, image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400&h=300&fit=crop", category: "SEAFOOD" },
  { id: "sf1", sku: "SEA-901", name: "Jumbo Shrimp 16/20", brand: "Gulf Select", unit: "5 lb", price: 78, inventoryStatus: "in_stock", inventoryCount: 20, orderFrequency: 40, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=300&fit=crop", category: "SEAFOOD" },
  { id: "sf2", sku: "SEA-903", name: "Fresh Mussels", brand: "PEI", unit: "10 lb", price: 45, inventoryStatus: "in_stock", inventoryCount: 12, orderFrequency: 18, image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&h=300&fit=crop", category: "SEAFOOD" },
  { id: "sf3", sku: "SEA-904", name: "Yellowfin Tuna Sushi-Grade", brand: "Pacific Catch", unit: "5 lb", price: 95, inventoryStatus: "in_stock", inventoryCount: 8, orderFrequency: 22, image: "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=300&fit=crop", category: "SEAFOOD" },
  { id: "sf4", sku: "SEA-905", name: "Sea Scallops U10", brand: "North Pier", unit: "5 lb", price: 110, inventoryStatus: "out_of_stock", inventoryCount: 0, substituteId: "sf1", orderFrequency: 28, image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=400&h=300&fit=crop", category: "SEAFOOD" },

  // ---- PANTRY ----
  { id: "p4", sku: "MAC-102", name: "Mac & Cheese Base", brand: "Silvert Signature", unit: "2 gal", price: 48, inventoryStatus: "low_stock", inventoryCount: 4, substituteId: "p5", orderFrequency: 63, image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400&h=300&fit=crop", category: "PANTRY" },
  { id: "p5", sku: "MAC-103", name: "Creamy Pasta Base", brand: "Silvert Signature", unit: "2 gal", price: 45, inventoryStatus: "in_stock", inventoryCount: 19, orderFrequency: 28, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop", category: "PANTRY" },
  { id: "pn1", sku: "PAN-701", name: "San Marzano Tomatoes", brand: "Cento", unit: "Case/6", price: 42, inventoryStatus: "in_stock", inventoryCount: 35, orderFrequency: 55, image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=300&fit=crop", category: "PANTRY" },
  { id: "pn2", sku: "PAN-702", name: "Arborio Rice", brand: "RiceSelect", unit: "12 lb", price: 28, inventoryStatus: "in_stock", inventoryCount: 22, orderFrequency: 30, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop", category: "PANTRY" },
  { id: "pn3", sku: "PAN-703", name: "Penne Rigate", brand: "De Cecco", unit: "20 lb", price: 32, inventoryStatus: "in_stock", inventoryCount: 40, orderFrequency: 48, image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&h=300&fit=crop", category: "PANTRY" },
  { id: "pn4", sku: "PAN-704", name: "Smoked Paprika", brand: "La Chinata", unit: "2.5 lb", price: 24, inventoryStatus: "in_stock", inventoryCount: 28, orderFrequency: 35, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop", category: "PANTRY" },

  // ---- SUPPLIES ----
  { id: "su1", sku: "SUP-801", name: "Nitrile Gloves (L)", brand: "SafeGrip", unit: "Case/1000", price: 48, inventoryStatus: "in_stock", inventoryCount: 50, orderFrequency: 60, image: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=400&h=300&fit=crop", category: "SUPPLIES" },
  { id: "su2", sku: "SUP-802", name: "Aluminum Foil Heavy Duty", brand: "Reynolds", unit: "1000 ft", price: 55, inventoryStatus: "in_stock", inventoryCount: 30, orderFrequency: 50, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop", category: "SUPPLIES" },
  { id: "su3", sku: "SUP-803", name: "Deli Containers 16 oz", brand: "ClearPak", unit: "500 ct", price: 38, inventoryStatus: "in_stock", inventoryCount: 25, orderFrequency: 42, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop", category: "SUPPLIES" },
  { id: "su4", sku: "SUP-804", name: "Kitchen Degreaser", brand: "SparkClean", unit: "1 gal", price: 22, inventoryStatus: "in_stock", inventoryCount: 35, orderFrequency: 38, image: "https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=400&h=300&fit=crop", category: "SUPPLIES" },
  { id: "su5", sku: "SUP-805", name: "Parchment Paper Sheets", brand: "PaperChef", unit: "1000 ct", price: 32, inventoryStatus: "low_stock", inventoryCount: 4, orderFrequency: 45, image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop", category: "SUPPLIES" },
];

export const defaultRequisitionList: RequisitionItem[] = [
  { id: "r1", name: "Parmesan Wheel", checked: false },
  { id: "r2", name: "Micro Basil", checked: false },
  { id: "r3", name: "Veal Stock", checked: false },
  { id: "r4", name: "Smoked Paprika", checked: false },
];
