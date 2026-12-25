const foodImage = (file) => `${import.meta.env.BASE_URL}images/foods/${file}`

export const foods = [
  {
    id: 1,
    name: "Beef Lok Lak",
    category: "Rice & Noodles",
    price: 6.50,
    rating: 4.9,
    prepTime: "25 min",
    description: "Tender beef cubes stir-fried with garlic, black pepper, and oyster sauce, served over jasmine rice with a fried egg and fresh vegetables.",
    image: foodImage("beef-lok-lak.jpg"),
    ingredients: ["Fresh Beef", "Garlic", "Black Pepper", "Oyster Sauce", "Fresh Vegetables", "Jasmine Rice", "Fried Egg"],
    spiceLevel: "Medium",
    isPopular: true
  },
  {
    id: 2,
    name: "Chicken Fried Rice",
    category: "Rice & Noodles",
    price: 5.50,
    rating: 4.8,
    prepTime: "20 min",
    description: "Wok-tossed jasmine rice with diced chicken, eggs, carrots, peas, and green onions, seasoned with soy sauce and a hint of sesame oil.",
    image: foodImage("chicken-fried-rice.jpg"),
    ingredients: ["Chicken Breast", "Jasmine Rice", "Eggs", "Carrots", "Peas", "Green Onions", "Soy Sauce", "Sesame Oil"],
    spiceLevel: "Mild",
    isPopular: true
  },
  {
    id: 3,
    name: "Cambodian Fish Amok",
    category: "Rice & Noodles",
    price: 7.00,
    rating: 4.9,
    prepTime: "30 min",
    description: "Traditional Khmer steamed fish curry with coconut milk, lemongrass, turmeric, and kaffir lime leaves, served in a banana leaf bowl.",
    image: foodImage("fish-amok.jpg"),
    ingredients: ["Fresh White Fish", "Coconut Milk", "Lemongrass", "Turmeric", "Kaffir Lime Leaves", "Galangal", "Fish Sauce", "Banana Leaf"],
    spiceLevel: "Mild",
    isPopular: true
  },
  {
    id: 4,
    name: "Grilled Chicken",
    category: "Street Food",
    price: 6.00,
    rating: 4.7,
    prepTime: "25 min",
    description: "Marinated chicken thighs grilled to perfection with Khmer spices, served with pickled vegetables and a tangy dipping sauce.",
    image: foodImage("grilled-chicken.jpg"),
    ingredients: ["Chicken Thighs", "Lemongrass", "Garlic", "Fish Sauce", "Palm Sugar", "Turmeric", "Pickled Vegetables", "Dipping Sauce"],
    spiceLevel: "Medium",
    isPopular: false
  },
  {
    id: 5,
    name: "Fresh Spring Rolls",
    category: "Street Food",
    price: 4.50,
    rating: 4.8,
    prepTime: "15 min",
    description: "Rice paper rolls filled with shrimp, pork, fresh herbs, lettuce, and rice vermicelli, served with hoisin-peanut dipping sauce.",
    image: foodImage("fresh-spring-rolls.jpg"),
    ingredients: ["Rice Paper", "Shrimp", "Pork", "Mint", "Cilantro", "Lettuce", "Rice Vermicelli", "Hoisin Sauce", "Peanuts"],
    spiceLevel: "Mild",
    isPopular: true
  },
  {
    id: 6,
    name: "Fried Noodles",
    category: "Rice & Noodles",
    price: 5.00,
    rating: 4.6,
    prepTime: "18 min",
    description: "Stir-fried rice noodles with chicken, bean sprouts, chives, and eggs in a savory tamarind sauce, topped with crushed peanuts.",
    image: foodImage("fried-noodles.jpg"),
    ingredients: ["Rice Noodles", "Chicken", "Bean Sprouts", "Chives", "Eggs", "Tamarind Sauce", "Peanuts", "Lime"],
    spiceLevel: "Medium",
    isPopular: false
  },
  {
    id: 7,
    name: "Iced Khmer Coffee",
    category: "Drinks",
    price: 2.50,
    rating: 4.9,
    prepTime: "5 min",
    description: "Strong dark roast coffee brewed with a traditional phin filter, sweetened with condensed milk, poured over ice.",
    image: foodImage("iced-khmer-coffee.jpg"),
    ingredients: ["Dark Roast Coffee", "Condensed Milk", "Ice", "Traditional Phin Filter"],
    spiceLevel: "Mild",
    isPopular: true
  },
  {
    id: 8,
    name: "Mango Sticky Rice",
    category: "Desserts",
    price: 3.50,
    rating: 4.8,
    prepTime: "10 min",
    description: "Sweet glutinous rice cooked in coconut milk, served with ripe mango slices and drizzled with coconut cream and toasted sesame seeds.",
    image: foodImage("mango-sticky-rice.jpg"),
    ingredients: ["Glutinous Rice", "Coconut Milk", "Ripe Mango", "Coconut Cream", "Palm Sugar", "Sesame Seeds", "Salt"],
    spiceLevel: "Mild",
    isPopular: true
  },
  {
    id: 9,
    name: "Fresh Vegetable Bowl",
    category: "Vegetarian",
    price: 4.00,
    rating: 4.7,
    prepTime: "15 min",
    description: "Seasonal vegetables stir-fried with garlic and oyster sauce, served over jasmine rice with a side of fresh cucumber salad.",
    image: foodImage("fresh-vegetable-bowl.jpg"),
    ingredients: ["Bok Choy", "Carrots", "Bell Peppers", "Broccoli", "Garlic", "Oyster Sauce", "Jasmine Rice", "Cucumber"],
    spiceLevel: "Mild",
    isPopular: false
  },
  {
    id: 10,
    name: "Beef Noodle Soup",
    category: "Rice & Noodles",
    price: 6.00,
    rating: 4.8,
    prepTime: "25 min",
    description: "Rich beef broth with rice noodles, tender beef slices, bean sprouts, fresh herbs, and a squeeze of lime.",
    image: foodImage("beef-noodle-soup.jpg"),
    ingredients: ["Beef Bones", "Rice Noodles", "Beef Slices", "Bean Sprouts", "Thai Basil", "Cilantro", "Lime", "Fish Sauce"],
    spiceLevel: "Mild",
    isPopular: true
  },
  {
    id: 11,
    name: "Coconut Water",
    category: "Drinks",
    price: 2.00,
    rating: 4.6,
    prepTime: "2 min",
    description: "Fresh young coconut water served chilled in the coconut, nature's perfect electrolyte drink.",
    image: foodImage("coconut-water.jpg"),
    ingredients: ["Young Coconut"],
    spiceLevel: "Mild",
    isPopular: false
  },
  {
    id: 12,
    name: "Banana Fritters",
    category: "Desserts",
    price: 3.00,
    rating: 4.5,
    prepTime: "12 min",
    description: "Ripe bananas dipped in light rice flour batter, deep-fried until golden, served with palm sugar syrup.",
    image: foodImage("banana-fritters.jpg"),
    ingredients: ["Ripe Bananas", "Rice Flour", "Coconut Milk", "Palm Sugar", "Sesame Seeds", "Oil"],
    spiceLevel: "Mild",
    isPopular: false
  }
]

export const categories = [
  "All",
  "Rice & Noodles",
  "Street Food",
  "Drinks",
  "Desserts",
  "Vegetarian"
]

export const sortOptions = [
  { value: "popular", label: "Popular" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "top-rated", label: "Top Rated" }
]