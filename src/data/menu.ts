import type { MenuItem } from "@/lib/types";

const imageMap: Record<string, string> = {
  "guacamole fresh": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&auto=format&fit=crop",
  "nachos cheese": "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800&auto=format&fit=crop",
  "tortilla soup": "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop",
  "chicken tacos dark": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop",
  "beef tacos": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&auto=format&fit=crop",
  "shrimp tacos": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop",
  "vegetarian tacos": "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=800&auto=format&fit=crop",
  "chicken burrito": "https://images.unsplash.com/photo-1626700051175-6518c4793f4f?w=800&auto=format&fit=crop",
  "beef burrito": "https://images.unsplash.com/photo-1574786198875-49f5d09fe2d2?w=800&auto=format&fit=crop",
  "vegetarian burrito": "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&auto=format&fit=crop",
  "chicken fajitas sizzling": "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=800&auto=format&fit=crop",
  "beef fajitas": "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=800&auto=format&fit=crop",
  "vegetable fajitas": "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=800&auto=format&fit=crop",
  "chicken quesadilla": "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=800&auto=format&fit=crop",
  "beef quesadilla": "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=800&auto=format&fit=crop",
  "cheese quesadilla": "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=800&auto=format&fit=crop",
  "grilled chicken texmex": "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&auto=format&fit=crop",
  "ranchero steak": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop",
  "mixed grill platter": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop",
  "churros chocolate": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop",
  "mexican flan dessert": "https://images.unsplash.com/photo-1511018556340-d16986a1c194?w=800&auto=format&fit=crop",
  "classic margarita": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop",
  "mango margarita": "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&auto=format&fit=crop",
  "mojito cocktail": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&auto=format&fit=crop",
  "paloma cocktail": "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=800&auto=format&fit=crop",
  "signature cocktail dark": "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&auto=format&fit=crop",
  "tequila shot": "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=800&auto=format&fit=crop",
  "tequila reposado": "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop",
  "mezcal shot": "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=800&auto=format&fit=crop",
  "beer cold bottle": "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&auto=format&fit=crop",
  "corona beer lime": "https://images.unsplash.com/photo-1625603942004-94411132cb07?w=800&auto=format&fit=crop",
  "fresh fruit juice": "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=800&auto=format&fit=crop",
  "mineral water bottle": "https://images.unsplash.com/photo-1608885898957-a599fb1b4641?w=800&auto=format&fit=crop",
  "soda glass": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&auto=format&fit=crop"
};

const img = (q: string) => imageMap[q] || `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop`;

export const defaultMenu: MenuItem[] = [
  // Entrées
  { id: "e1", kind: "food", category: "Entrées", name: "Guacamole Maison", description: "Avocat, coriandre, citron vert, piment", price: 2500, veg: true, image: img("guacamole fresh") },
  { id: "e2", kind: "food", category: "Entrées", name: "Nachos Chargés", description: "Chips, fromage fondu, jalapeños, crème fraîche", price: 3500, veg: true, image: img("nachos cheese") },
  { id: "e3", kind: "food", category: "Entrées", name: "Soupe Tortilla", description: "Bouillon épicé, tortilla croustillante, fromage", price: 2800, image: img("tortilla soup") },

  // Tacos
  { id: "t1", kind: "food", category: "Tacos", name: "Tacos Poulet Grillé", description: "Poulet mariné, guacamole, pico de gallo (3 pièces)", price: 4500, image: img("chicken tacos dark") },
  { id: "t2", kind: "food", category: "Tacos", name: "Tacos Boeuf Épicé", description: "Viande hachée mexicaine, cheddar, laitue (3 pièces)", price: 4500, image: img("beef tacos") },
  { id: "t3", kind: "food", category: "Tacos", name: "Tacos Crevettes", description: "Crevettes grillées, sauce chipotle, chou (3 pièces)", price: 5500, image: img("shrimp tacos") },
  { id: "t4", kind: "food", category: "Tacos", name: "Tacos Végétarien", description: "Haricots noirs, maïs grillé, avocat (3 pièces)", price: 3800, veg: true, image: img("vegetarian tacos") },

  // Burritos
  { id: "b1", kind: "food", category: "Burritos", name: "Burrito Classique Poulet", description: "Riz, haricots, fromage, crème fraîche", price: 6000, image: img("chicken burrito") },
  { id: "b2", kind: "food", category: "Burritos", name: "Burrito Boeuf", description: "Viande, haricots rouges, guacamole, fromage", price: 6500, image: img("beef burrito") },
  { id: "b3", kind: "food", category: "Burritos", name: "Burrito Végétarien", description: "Légumes rôtis, riz, haricots noirs", price: 5000, veg: true, image: img("vegetarian burrito") },

  // Fajitas
  { id: "f1", kind: "food", category: "Fajitas", name: "Fajitas Poulet", description: "Poulet grillé, poivrons, oignons, tortillas", price: 7000, image: img("chicken fajitas sizzling") },
  { id: "f2", kind: "food", category: "Fajitas", name: "Fajitas Boeuf", description: "Steak tranché, poivrons colorés, tortillas", price: 8000, image: img("beef fajitas") },
  { id: "f3", kind: "food", category: "Fajitas", name: "Fajitas Végétariennes", description: "Champignons, poivrons, maïs, oignons", price: 5500, veg: true, image: img("vegetable fajitas") },

  // Quesadillas
  { id: "q1", kind: "food", category: "Quesadillas", name: "Quesadilla Poulet-Fromage", description: "Tortilla dorée, poulet, fromage fondu", price: 4500, image: img("chicken quesadilla") },
  { id: "q2", kind: "food", category: "Quesadillas", name: "Quesadilla Boeuf-Jalapeño", description: "Boeuf épicé, jalapeños, cheddar", price: 5000, image: img("beef quesadilla") },
  { id: "q3", kind: "food", category: "Quesadillas", name: "Quesadilla Fromage", description: "Trio de fromages fondus", price: 3500, veg: true, image: img("cheese quesadilla") },

  // Plats Grillés
  { id: "g1", kind: "food", category: "Plats Grillés", name: "Poulet Tex-Mex", description: "Filet grillé, sauce chipotle, riz, salade", price: 8500, image: img("grilled chicken texmex") },
  { id: "g2", kind: "food", category: "Plats Grillés", name: "Steak Ranchero", description: "Steak grillé, sauce tomate épicée, frites", price: 11000, image: img("ranchero steak") },
  { id: "g3", kind: "food", category: "Plats Grillés", name: "Mix Grill Los Amigos", description: "Poulet + boeuf + crevettes, accompagnements", price: 14000, image: img("mixed grill platter") },

  // Desserts
  { id: "d1", kind: "food", category: "Desserts", name: "Churros & Chocolat Chaud", description: "Churros croustillants, sauce chocolat", price: 2500, veg: true, image: img("churros chocolate") },
  { id: "d2", kind: "food", category: "Desserts", name: "Flan Mexicain", description: "Crème caramel maison", price: 2000, veg: true, image: img("mexican flan dessert") },

  // Cocktails
  { id: "c1", kind: "drink", category: "Cocktails", name: "Margarita Classique", description: "Tequila, triple sec, citron vert", price: 4000, image: img("classic margarita") },
  { id: "c2", kind: "drink", category: "Cocktails", name: "Margarita Mangue", description: "Tequila, mangue fraîche, citron vert", price: 4500, image: img("mango margarita") },
  { id: "c3", kind: "drink", category: "Cocktails", name: "Mojito Mexicain", description: "Rhum, citron vert, menthe, soda", price: 4000, image: img("mojito cocktail") },
  { id: "c4", kind: "drink", category: "Cocktails", name: "Paloma", description: "Tequila, pamplemousse, eau gazeuse", price: 4500, image: img("paloma cocktail") },
  { id: "c5", kind: "drink", category: "Cocktails", name: "Los Amigos Special", description: "Tequila, mezcal, ananas, piment", price: 5000, image: img("signature cocktail dark") },

  // Tequila & Mezcal
  { id: "tq1", kind: "drink", category: "Tequila & Mezcal", name: "Tequila Blanco", description: "Shot", price: 2500, image: img("tequila shot") },
  { id: "tq2", kind: "drink", category: "Tequila & Mezcal", name: "Tequila Reposado", description: "Shot", price: 3000, image: img("tequila reposado") },
  { id: "tq3", kind: "drink", category: "Tequila & Mezcal", name: "Mezcal", description: "Shot", price: 3500, image: img("mezcal shot") },

  // Bières
  { id: "be1", kind: "drink", category: "Bières", name: "Bière Locale", description: "Flag, Awooyo", price: 1500, image: img("beer cold bottle") },
  { id: "be2", kind: "drink", category: "Bières", name: "Bière Importée", description: "Corona, Heineken", price: 2500, image: img("corona beer lime") },

  // Softs
  { id: "s1", kind: "drink", category: "Softs", name: "Jus de fruits frais", description: "Mangue, ananas, fruit de la passion", price: 1500, image: img("fresh fruit juice") },
  { id: "s2", kind: "drink", category: "Softs", name: "Eau minérale", description: "50cl", price: 500, image: img("mineral water bottle") },
  { id: "s3", kind: "drink", category: "Softs", name: "Sodas", description: "Coca, Fanta, Sprite", price: 1000, image: img("soda glass") },
];

export const foodCategories = ["Entrées", "Tacos", "Burritos", "Fajitas", "Quesadillas", "Plats Grillés", "Desserts"];
export const drinkCategories = ["Cocktails", "Tequila & Mezcal", "Bières", "Softs"];
