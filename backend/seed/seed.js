const menuData = {
  "Appetizers": [
    {
      "name": "Bolani",
      "description": "A traditional Afghan flatbread stuffed with a flavorful filling of seasoned potatoes, herbs, and spices, then lightly pan-fried until golden and crispy. Served with our house sauce for a delicious and comforting Afghan favorite.",
      "price": 7.99,
      "image_tag": "bolani",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788391994/bolani_2.png"
    },
    {
      "name": "Afghan Vegetable Soup",
      "description": "A warm and comforting soup made with fresh seasonal vegetables, herbs, and traditional Afghan spices. A hearty and flavorful starter perfect for beginning your meal.",
      "price": 7.99,
      "image_tag": "afghan-vegetable-soup",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788391824/afghan-vegetable-soup.png"
    },
    {
      "name": "Mantu",
      "description": "A beloved Afghan dumpling dish filled with seasoned ground beef and topped with a savory sauce, creamy yogurt, and aromatic spices. Steamed to perfection and served as a traditional Afghan favorite, Small Size 7 pieces/ large size 14 peices.",
      "price": 9.99,
      "priceOptions": [
        { "label": "Small (7 pieces)", "price": 9.99 },
        { "label": "Large (14 pieces)", "price": 18.99 }
      ],
      "image_tag": "mantu",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788393116/mantu.png"
    },
    {
      "name": "Borani Badenjan (Eggplant)",
      "description": "A classic Afghan eggplant appetizer featuring tender roasted eggplant topped with a flavorful tomato-based sauce, garlic, and herbs. Finished with a creamy touch for a rich and satisfying dish.",
      "price": 12.99,
      "image_tag": "borani-badenjan-eggplant",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788392477/borani-badenjan-eggplant.png"
    },
    {
      "name": "House Fries",
      "description": "Crispy golden fries seasoned with our signature blend of spices and served with our house sauce. A perfect side or appetizer to enjoy with any meal.",
      "price": 0,
      "image_tag": "house-fries",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788392546/house-fries.png"
    },
    {
      "name": "Afghan Sabzi (Spinach)",
      "description": "A traditional Afghan-style spinach dish slow-cooked with fresh herbs, garlic, onions, and aromatic spices. A flavorful and comforting appetizer showcasing the rich flavors of Afghan home cooking.",
      "price": 9.99,
      "image_tag": "afghan-sabzi-spinach",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788391508/Afghan_Sabzi.png"
    }
  ],
  "Main Dishes": [
    {
      "name": "Qabuli Palaw With Lamb Shank",
      "description": "A traditional Afghan favourite featuring tender slow-cooked Lamb Shank served over fragrant Qabuli Palaw (rice) topped with sweet carrots, raisins and aromatic house spices. Served with fresh Salad, Naan and Signature house sauce for a complete and authintic Afghan dinning experince.",
      "price": 22.99,
      "image_tag": "qabuli-palaw-with-lamb-shank",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788484695/Qabuli_Palaw_With_Lamb_Shank.png"
    },
    {
      "name": "BBQ Roasted Lamb Leg",
      "description": "A tender and flavorful lamb leg marinated with traditional Afghan spices and slow-roasted to perfection, creating a juicy and smoky dish with rich, authentic flavors. Served with freshly baked naan, fresh salad, and house sauces.",
      "price": 120,
      "image_tag": "bbq-roasted-lamb-leg",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788484692/BBQ_Roasted_Lamb_Leg.png"
    }
  ],
  "Amu Kebab Specials": [
    {
      "name": "Beef Tikka Kebab",
      "description": "4 skewers (5 pieces per skewer) served with naan & house sauces. No salad or rice included.",
      "price": 34.99,
      "image_tag": "Beef_tikka_kebab",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788390030/Beef_tikka_kebab.jpg"
    },
    {
      "name": "Chicken Tikka Kebab",
      "description": "4 skewers (5 pieces per skewer) served with naan & house sauces. No salad or rice included.",
      "price": 32.99,
      "image_tag": "chicken_tikka_kebab",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788390879/Chicken_tikka_kebab.png"
    },
    {
      "name": "Tandoori Tikka Kebab",
      "description": "4 skewers (5 pieces per skewer) served with naan & house sauces. No salad or rice included.",
      "price": 33.99,
      "image_tag": "tandoori_tikka_kebab",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788390047/tandoori_tikka_kebab.jpg"
    },
    {
      "name": "Lamb Tikka Kebab",
      "description": "2 skewers served with naan & house sauces. No salad or rice included.",
      "price": 27.99,
      "image_tag": "lamb_tikka_kebab",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788390377/Lamb_tikka_kebab.png"
    }
  ],
  "Chicken BBQ Plates": [
    {
      "name": "Chicken Tikka",
      "description": "Tender cubes of marinated chicken, charcoal grilled to perfection. Served with Afghan rice, fresh salad, and naan. 1 Skewer: Served with Afghan rice, fresh salad & naan. 2 Skewers: Served with Afghan rice, fresh salad & naan.",
      "price": 17.49,
      "priceOptions": [
        { "label": "1 skewer", "price": 17.49 },
        { "label": "2 skewers", "price": 25.99 }
      ],
      "image_tag": "Chicken_Tikka",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788482137/Chicken_Tikka.png"
    },
    {
      "name": "Tandoori Tikka",
      "description": "Chicken marinated in traditional tandoori spices and grilled over charcoal. Served with Afghan rice, fresh salad, and naan. 1 Skewer: Served with Afghan rice, fresh salad & naan. 2 Skewers: Served with Afghan rice, fresh salad & naan.",
      "price": 18.49,
      "priceOptions": [
        { "label": "1 skewer", "price": 18.49 },
        { "label": "2 skewers", "price": 27.49 }
      ],
      "image_tag": "Tandoori_Tikka",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788482139/Tandoori_Tikka.png"
    },
    {
      "name": "Chicken Shami Kebab",
      "description": "Juicy ground chicken blended with fresh herbs, garlic, and traditional Afghan spices, then grilled over charcoal for a tender and flavorful finish. Served with Afghan rice, fresh salad, and naan. 2 Skewers: Served with Afghan rice, fresh salad & naan.",
      "price": 23.99,
      "image_tag": "Chicken_Shami_Kebab",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788482133/Chicken_Shami_Kebab.png"
    }
  ],
  "Lamb BBQ Plates": [
    {
      "name": "Lamb Tikka Kebab",
      "description": "Tender cubes of lamb marinated in traditional Afghan herbs and spices, then charcoal grilled for a rich, smoky flavor. Served with Afghan rice, fresh salad, and naan. 1 Skewer: Served with Afghan rice, fresh salad & naan. 2 Skewers: Served with Afghan rice, fresh salad & naan.",
      "price": 19.99,
      "priceOptions": [
        { "label": "1 skewer", "price": 19.99 },
        { "label": "2 skewers", "price": 29.99 }
      ],
      "image_tag": "Lamb_Tikka_Kebab_rice",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788574027/Lamb_Tikka_Kebab_rice.png"
    },
    {
      "name": "Rack of Lamb",
      "description": "Four tender, charcoal-grilled lamb chops, expertly seasoned with traditional Afghan herbs and spices for a rich, smoky flavor. Served with Afghan rice, fresh salad, and naan.",
      "price": 24.99,
      "image_tag": "Rack_of_Lamb",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788574026/Rack_of_Lamb.png"
    },
    {
      "name": "Lamb Chops",
      "description": "Ten tender, charcoal-grilled lamb chops (2 skewers with 5 chops each), seasoned with traditional Afghan herbs and spices for a rich, smoky flavor. Served with fresh salad and 2 naan.",
      "price": 44.99,
      "image_tag": "Lamb_Chops_rice",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788574022/Lamb_Chops_rice.png"
    },
    {
      "name": "Lamb Ribs Kebab",
      "description": "Tender lamb ribs marinated with traditional Afghan spices and grilled to perfection over an open flame for a smoky, rich, and flavorful taste. Served with freshly baked naan, fresh salad, and our signature house sauces. 1 Skewer — Served with naan, salad & house sauces.",
      "price": 40,
      "image_tag": "Lamb_Ribs_Kebab_rice",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788574024/Lamb_Ribs_Kebab_rice.png"
    }
  ],
  "Beef BBQ Plates": [
    {
      "name": "Beef Tikka Kebab",
      "description": "Juicy marinated beef cubes grilled over charcoal. Served with Afghan rice, fresh salad, and naan. 1 Skewer — Served with Afghan rice, fresh salad & naan. 2 Skewers — Served with Afghan rice, fresh salad & naan.",
      "price": 16.99,
      "priceOptions": [
        { "label": "1 skewer", "price": 16.99 },
        { "label": "2 skewers", "price": 23.99 }
      ],
      "image_tag": "Beef_Tikka_Kebab_2",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788394684/Beef_Tikka_Kebab_2.png"
    },
    {
      "name": "Beef Shami Kebab",
      "description": "Seasoned ground beef blended with Afghan herbs and spices, grilled over charcoal. Served with Afghan rice, fresh salad, and naan. 1 Skewer — Served with Afghan rice, fresh salad & naan. 2 Skewers — Served with Afghan rice, fresh salad & naan.",
      "price": 15.99,
      "priceOptions": [
        { "label": "1 skewer", "price": 15.99 },
        { "label": "2 skewers", "price": 23.99 }
      ],
      "image_tag": "Beef_Shami_Kebab",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788394451/Beef_Shami_Kebab.png"
    },
    {
      "name": "Beef Chapli Kebab",
      "description": "A traditional Afghan-style beef patty, seasoned with fresh herbs, onions, tomatoes, and authentic spices, then grilled to perfection. Served with Afghan rice, fresh salad, and naan. 2 Chapli Kebabs — Served with Afghan rice, fresh salad & naan.",
      "price": 18.99,
      "image_tag": "Beef_Chapli_Kebab",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788394428/Beef_Chapli_Kebab.png"
    }
  ],
  "Karahis": [
    {
      "name": "Lamb Karahi",
      "description": "A traditional Afghan-style lamb karahi, slow-cooked with tender lamb, fresh tomatoes, ginger, garlic, green chilies, and aromatic spices for a rich and savory flavor. Served with freshly baked naan and traditional Afghan turshi (pickled vegetables). 1 lb (Half): Served with 2 naan & Afghan turshi. 2 lb (Full): Served with 4 naan & Afghan turshi.",
      "price": 34.99,
      "priceOptions": [
        { "label": "1 lb (Half)", "price": 34.99 },
        { "label": "2 lb (Full)", "price": 59.99 }
      ],
      "image_tag": "lamb-karahi",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788572828/Lamb_Karahi.png"
    },
    {
      "name": "Chicken Karahi (Boneless)",
      "description": "A traditional Afghan-style chicken karahi prepared with tender boneless chicken pieces, slow-cooked with fresh tomatoes, ginger, garlic, green chilies, and aromatic spices for a rich and flavorful curry. Served with freshly baked naan and traditional Afghan turshi (pickled vegetables). 1 lb (Half): Served with 2 naan & Afghan turshi. 2 lb (Full): Served with 4 naan & Afghan turshi.",
      "price": 33.99,
      "priceOptions": [
        { "label": "1 lb (Half)", "price": 33.99 },
        { "label": "2 lb (Full)", "price": 54.99 }
      ],
      "image_tag": "Chicken_Karahi_Boneless",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788572447/Chicken_Karahi_Boneless.png"
    },
    {
      "name": "Chicken Karahi (Bone-In)",
      "description": "A traditional Afghan-style chicken karahi made with tender bone-in chicken, slow-cooked with fresh tomatoes, ginger, garlic, green chilies, and aromatic spices for a rich and flavorful curry. Served with freshly baked naan and traditional Afghan turshi (pickled vegetables). 1 lb (Half): Served with 2 naan & Afghan turshi. 2 lb (Full): Served with 4 naan & Afghan turshi.",
      "price": 30,
      "priceOptions": [
        { "label": "1 lb (Half)", "price": 30 },
        { "label": "2 lb (Full)", "price": 50 }
      ],
      "image_tag": "Chicken_Karahi_Bone-In",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788572446/Chicken_Karahi_Bone-In.png"
    }
  ],
  "AMU FAMILY PLATTERS": [
    {
      "name": "Amu Family Platter - Serves 4",
      "description": "Afghan grilled specialties, including Chicken Tikka Kebab, Beef Tikka Kebab, Chicken Seekh Kebab, Beef Seekh Kebab, 2 Racks of Lamb, and 2 Chapli Kebabs. Served with 3 freshly baked Naans, your choice of fragrant Qaboli Rice or Afghan White Rice, Fresh Salad, Crispy Fries, and a side of our Signature Sauce.",
      "price": 85.00,
      "image_tag": "Family platter - Serves 4",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788389324/family_platter_4.jpg"
    },
    {
      "name": "Amu Family Platter - Serves 6",
      "description": "Afghan grilled specialties, including 2 Chiken Tikka Kebab, 2 Beef Tikka Kebab, 1 Chiken Seekh Kebab, 1 Beef Seekh Kebab, 4 Racks of Lamb, and 4 Chapli Kebabs. Served with 4 freshly baked Naans, your choice of fragrant Qaboli Rice or Afghan White Rice, Fresh Salad, Crispy Fries, and a side of our Signature Sauce.",
      "price": 110,
      "image_tag": "amu-family-platter-serves-6",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788390012/family_platter_6.jpg"

    },
    {
      "name": "Amu Family Platter - Serves 10",
      "description": "Afghan grilled specialties, including 2 Chiken Tikka Kebab, 2 Beef Tikka Kebab, 2 Tandoori Tikka Kebabs, 2 Chiken Seekh Kebab, 2 Beef Seekh Kebab, 5 Racks of Lamb, 5 Chapli Kebabs and 5 juicy Chicken Wings. Served with 6 freshly baked Naans, your choce of fragrant Qaboli Rice or Afghan White Rice, Fresh Salad, Crispy Fries, and a side of our Signature Sauc.",
      "price": 210,
      "image_tag": "amu-family-platter-serves-10",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788390012/family_platter_10.jpg"
    }
  ],
  "Pizza": [
    {
      "name": "Chicken Pizza",
      "description": "Classic pizza with tomato sauce and melted mozzarella cheese.",
      "price": 17.99,
      "image_tag": "chicken-pizza",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788574511/Chicken_Pizza.png"
    },
    {
      "name": "Cheese Pizza",
      "description": "Grilled chicken, mozzarella cheese, onions, bell peppers, and our special sauce.",
      "price": 15.99,
      "image_tag": "cheese-pizza",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788574509/Cheese_Pizza.png"
    },
    {
      "name": "Beef Pizza",
      "description": "Seasoned beef, onions, bell peppers, mushrooms, and mozzarella cheese.",
      "price": 19.99,
      "image_tag": "beef-pizza",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788574504/Beef_Pizza.png"
    },
    {
      "name": "Vegetable Pizza",
      "description": "Bell peppers, onions, olives, mushrooms, and mozzarella cheese.",
      "price": 15.99,
      "image_tag": "vegetable-pizza",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788574512/Vegetable_Pizza.png"
    }
  ],
  "Kids Menu": [
    {
      "name": "Chicken Wings",
      "description": "5 pieces of crispy chicken wings served with your choice of fries or Afghan white rice.",
      "price": 12.99,
      "image_tag": "kids-chicken-wings",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788575073/Chicken_Wings.png"
    },
    {
      "name": "Chicken Nuggets",
      "description": "5 pieces of golden crispy chicken nuggets served with French fries.",
      "price": 11.99,
      "image_tag": "kids-chicken-nuggets",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788575071/Chicken_Nuggets.png"
    }
  ],
  "Salads": [
    {
      "name": "Arabic Salad",
      "description": "Fresh cucumbers, tomatoes, onions, parsley, mint, sumac, and lemon juice with olive oil.",
      "price": 8.99,
      "image_tag": "arabic-salad",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788916219/arabic-salad.png"
    },
    {
      "name": "Afghani Salata",
      "description": "Traditional Afghani salad with diced cucumbers, tomatoes, onions, green chili, cilantro, and a touch of lemon.",
      "price": 8.99,
      "image_tag": "afghani-salata",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788916216/afghani-salata.png"
    },
    {
      "name": "Garden Salad",
      "description": "Crisp lettuce, cucumbers, tomatoes, carrots, red onions, and bell peppers with your choice of dressing.",
      "price": 7.99,
      "image_tag": "garden-salad",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788916219/garden-salad.png"
    }
  ],
  "Sides": [
    {
      "name": "Naan",
      "description": "",
      "price": 2.5,
      "image_tag": "naan",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788915993/naan.png"
    },
    {
      "name": "Garlic Naan",
      "description": "",
      "price": 3.49,
      "image_tag": "garlic-naan",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788915997/garlic-naan.png"
    },
    {
      "name": "French Fries",
      "description": "",
      "price": 7.99,
      "image_tag": "french-fries",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788915994/french-fries.png"
    },
    {
      "name": "Afghan White Rice",
      "description": "",
      "price": 3.49,
      "image_tag": "afghan-white-rice",
      "imageUrl": "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788915991/afghan-white-rice.png"
    }
  ],
  "Desserts": [
    {
      "name": "Firni",
      "description": "A traditional Afghan rice pudding delicately flavored with cardamom and rose water, then topped with crushed pistachios for a smooth and refreshing finish.",
      "price": 5.49,
      "image_tag": "Firni",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483552/Firni.png"
    },
    {
      "name": "Baklava",
      "description": "Layers of flaky, buttery pastry filled with crunchy pistachios and walnuts, baked to perfection and drizzled with sweet honey syrup.",
      "price": 5.49,
      "image_tag": "Baklava",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483542/Baklava.png"
      
    },
    {
      "name": "Sheer Birinj",
      "description": "A classic Afghan rice pudding slowly cooked with milk, lightly sweetened, and infused with fragrant cardamom. Garnished with pistachios for a comforting homemade taste.",
      "price": 5.49,
      "image_tag": "Sheer_Birinj",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483844/Sheer_Birinj.png"
    },
    {
      "name": "Milkcake",
      "description": "A rich, moist sponge cake soaked in sweet milk and topped with a light cream layer for a melt-in-your-mouth dessert.",
      "price": 6.49,
      "image_tag": "Milkcake",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483562/Milkcake.png"
    },
    {
      "name": "Chocolate Glazed Cake",
      "description": "Soft, decadent chocolate cake finished with a smooth, glossy chocolate glaze for the perfect indulgence.",
      "price": 6.49,
      "image_tag": "Chocolate_Glazed_Cake",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483547/Chocolate_Glazed_Cake.png"
    },
    {
      "name": "Ice Creams",
      "description": "A selection of creamy, refreshing ice cream flavors, perfect for ending your meal on a sweet note.",
      "price": 4.99,
      "image_tag": "Ice_Creams",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483558/Ice_Creams.png"
    },
    {
      "name": "Simple Vanilla Cake",
      "description": "Light and fluffy vanilla sponge layered with smooth vanilla cream, offering a simple yet timeless classic.",
      "price": 5.99,
      "image_tag": "Simple_Vanilla_Cake",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788482667/Simple_Vanilla_Cake.png"
    },
    {
      "name": "Dessert Cups",
      "description": "An assortment of layered dessert cups featuring creamy fillings, soft cake, and delicious toppings in every bite.",
      "price": 0,
      "image_tag": "Dessert_Cups",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483562/Dessert_Cups.png"
    },
    {
      "name": "Chocolate Strawberry Cups",
      "description": "Fresh strawberries layered with rich chocolate mousse and whipped cream, creating a delightful balance of fruity sweetness and chocolate indulgence.",
      "price": 0,
      "image_tag": "Chocolate_Strawberry_Cups",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483557/Chocolate_Strawberry_Cups.png"
    },
    {
      "name": "Gulabjamun",
      "description": "Soft, golden milk dumplings soaked in warm, aromatic sugar syrup infused with cardamom and rose water.",
      "price": 7.99,
      "image_tag": "Gulabjamun",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483565/Gulabjamun.png"
    },
    {
      "name": "Jalebi",
      "description": "Crispy, spiral-shaped pastries fried until golden and soaked in fragrant sugar syrup, offering the perfect balance of crunch and sweetness.",
      "price": 5.49,
      "image_tag": "Jalebi",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483564/Jalebi.png"
    },
    {
      "name": "Pastries",
      "description": "A rotating selection of freshly made pastries featuring delicate layers, creamy fillings, and seasonal flavors.",
      "price": 0,
      "image_tag": "Pastries",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788483566/Pastries.png"
    }
  ],
  "Beverages": [
    {
      "name": "Pop",
      "description": "",
      "price": 2.99,
      "image_tag": "Pop",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481609/Pop.png"
    },
    {
      "name": "Green/Black Tea",
      "description": "",
      "price": 2.99,
      "image_tag": "Green/Black Tea",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481609/GreenBlack_Tea.png"
    },
    {
      "name": "Alokozay",
      "description": "",
      "price": 2.99,
      "image_tag": "Alokozay",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481590/Alokozay.png"
    },
    {
      "name": "Redbull",
      "description": "",
      "price": 4.49,
      "image_tag": "Redbull",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481611/Redbull.png"
    },
    {
      "name": "Monster",
      "description": "",
      "price": 4.49,
      "image_tag": "Monster",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481607/Monster.png"
    },
    {
      "name": "Apple Juice",
      "description": "",
      "price": 4.99,
      "image_tag": "Apple Juice",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481594/Apple_Juice.png"
    },
    {
      "name": "Orange Juice",
      "description": "",
      "price": 4.99,
      "image_tag": "Orange Juice",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481608/Orange_Juice.png"
    },
    {
      "name": "Mango Juice",
      "description": "",
      "price": 5.49,
      "image_tag": "Mango Juice",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481598/Mango_Juice.png"
    },
    {
      "name": "Lemonade",
      "description": "",
      "price": 4.99,
      "image_tag": "Lemonade",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481609/Lemonade.png"
    },
    // {
    //   "name": "Ice Tea",
    //   "description": "",
    //   "price": 0,
    //   "image_tag": "Ice Tea",
    //   "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1788481596/Ice_Tea.png"
    // }

    {
      "name" : "Afghan Doogh",
      "description" : "",
      "price" : 5.49,
      "image_tag" : "Doogh",
      "imageUrl" : "https://res.cloudinary.com/g2pl0dnt/image/upload/v1789408630/Doogh.png"
    },
  ]
};

export default menuData;
