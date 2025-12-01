// initializeData.js

// Initialize menu items with expanded categories and ratings
const menuItems = [
    // Meat Category
    {
        id: 1,
        name: "Classic Beef Burger",
        description: "Juicy beef patty with cheese, lettuce and tomato",
        price: 299,
        category: "meat",
        image: "https://embed.widencdn.net/img/beef/1akcqwmdqs/1120x630px/classic-beef-cheeseburgers-horizontal.tif?keep=c&u=nvwl20",
        rating: 4.8,
        reviewCount: 124
    },
    {
        id: 2,
        name: "Grilled Ribeye Steak",
        description: "Premium ribeye steak grilled to perfection with herbs",
        price: 899,
        category: "meat",
        image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        rating: 4.9,
        reviewCount: 89
    },
    {
        id: 3,
        name: "BBQ Pork Ribs",
        description: "Tender pork ribs glazed with our signature BBQ sauce",
        price: 699,
        category: "meat",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
        rating: 4.7,
        reviewCount: 156
    },
    {
        id: 4,
        name: "Grilled Chicken Breast",
        description: "Marinated chicken breast with herbs and lemon",
        price: 399,
        category: "meat",
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        rating: 4.5,
        reviewCount: 98
    },
    {
        id: 5,
        name: "Lamb Chops",
        description: "Tender lamb chops with mint sauce and roasted vegetables",
        price: 799,
        category: "meat",
        image: "https://www.martinsmeats.com/wp-content/uploads/2023/06/lamb-mint.png",
        rating: 4.6,
        reviewCount: 67
    },
    {
        id: 6,
        name: "Beef Skewers",
        description: "Marinated beef cubes grilled on skewers with vegetables",
        price: 449,
        category: "meat",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2067&q=80",
        rating: 4.4,
        reviewCount: 112
    },
    
    // Seafood Category
    {
        id: 7,
        name: "Grilled Salmon",
        description: "Fresh salmon fillet with lemon butter sauce",
        price: 699,
        category: "seafood",
        image: "https://allfreshseafood.com/cdn/shop/articles/Grilled_Salmon_1.jpg?v=1708374011",
        rating: 4.9,
        reviewCount: 143
    },
    {
        id: 8,
        name: "Grilled Shrimp Skewers",
        description: "Jumbo shrimp marinated in garlic and herbs",
        price: 549,
        category: "seafood",
        image: "https://www.kayscleaneats.com/wp-content/uploads/2021/08/UNADJUSTEDNONRAW_thumb_14dc0-1.jpeg",
        rating: 4.7,
        reviewCount: 91
    },
    {
        id: 9,
        name: "Grilled Lobster Tail",
        description: "Butterflied lobster tail with garlic herb butter",
        price: 1299,
        category: "seafood",
        image: "https://www.wholesomeyum.com/wp-content/uploads/2023/12/wholesomeyum-Grilled-Lobster-Tail.jpg",
        rating: 4.8,
        reviewCount: 45
    },
    {
        id: 10,
        name: "Grilled Tuna Steak",
        description: "Fresh tuna steak with sesame glaze and fresh avocado",
        price: 749,
        category: "seafood",
        image: "https://www.slenderkitchen.com/sites/default/files/styles/gsd-1x1/public/recipe_images/sesame-crusted-tuna.jpg",
        rating: 4.6,
        reviewCount: 78
    },
    {
        id: 11,
        name: "Grilled Calamari",
        description: "Tender grilled calamari with lemon and herbs",
        price: 399,
        category: "seafood",
        image: "https://www.thetastychilli.com/wp-content/uploads/2022/01/grilled-calamari-rings-lemon.jpg",
        rating: 4.3,
        reviewCount: 64
    },
    {
        id: 12,
        name: "Grilled Scallops",
        description: "Large sea scallops with lemon butter sauce",
        price: 649,
        category: "seafood",
        image: "https://www.completelydelicious.com/wp-content/uploads/2019/02/pan-seared-scallops-2-660x880.jpg",
        rating: 4.7,
        reviewCount: 52
    },
    
    // Vegetarian Category
    {
        id: 13,
        name: "Grilled Vegetable Skewers",
        description: "Assorted seasonal vegetables with herb marinade",
        price: 299,
        category: "vegetarian",
        image: "https://minimalistbaker.com/wp-content/uploads/2017/05/Veggie-Skewers-SQUARE.jpg",
        rating: 4.4,
        reviewCount: 87
    },
    {
        id: 14,
        name: "Portobello Mushroom Burger",
        description: "Grilled portobello mushroom with cheese and vegetables",
        price: 349,
        category: "vegetarian",
        image: "https://thecozyapron.com/wp-content/uploads/2022/02/portobello-mushroom-burger_thecozyapron_1.jpg",
        rating: 4.6,
        reviewCount: 103
    },
    {
        id: 15,
        name: "Grilled Halloumi Cheese",
        description: "Grilled halloumi cheese with olive oil and herbs",
        price: 279,
        category: "vegetarian",
        image: "https://saltedmint.com/wp-content/uploads/2024/01/Grilled-Halloumi-2-480x270.jpg",
        rating: 4.5,
        reviewCount: 76
    },
    {
        id: 16,
        name: "Grilled Eggplant Parmesan",
        description: "Grilled eggplant with tomato sauce and melted cheese",
        price: 329,
        category: "vegetarian",
        image: "https://www.marthastewart.com/thmb/poFkdhBBYeOXsbaNtj_JoH5hecc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ms-eggplant-parmesan-0918-5592e964_horiz-76bc0b15669b445688834a9d5fb75015.jpgitokauB9Gqvl-3607639c9e4342b398aa2a6747ab28ed.jpg",
        rating: 4.3,
        reviewCount: 58
    },
    {
        id: 17,
        name: "Grilled Corn on the Cob",
        description: "Sweet corn grilled with herb butter",
        price: 149,
        category: "vegetarian",
        image: "https://diethood.com/wp-content/uploads/2013/06/grilled-corn-on-the-cob-2.jpg",
        rating: 4.7,
        reviewCount: 134
    },
    {
        id: 18,
        name: "Grilled Stuffed Bell Peppers",
        description: "Bell peppers stuffed with rice, vegetables and herbs",
        price: 379,
        category: "vegetarian",
        image: "https://www.chilipeppermadness.com/wp-content/uploads/2023/07/Stuffed-Peppers-Recipe-SQ.jpg",
        rating: 4.4,
        reviewCount: 69
    },
    
    // Sides Category
    {
        id: 19,
        name: "French Fries",
        description: "Crispy golden fries with sea salt and parmesan",
        price: 129,
        category: "sides",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
        rating: 4.5,
        reviewCount: 201
    },
    {
        id: 20,
        name: "Garlic Bread",
        description: "Toasted bread with garlic butter and herbs",
        price: 99,
        category: "sides",
        image: "https://www.ambitiouskitchen.com/wp-content/uploads/2023/02/Garlic-Bread-4.jpg",
        rating: 4.6,
        reviewCount: 156
    },
    {
        id: 21,
        name: "Grilled Asparagus",
        description: "Fresh asparagus with olive oil and lemon",
        price: 199,
        category: "sides",
        image: "https://www.lemonblossoms.com/wp-content/uploads/2018/06/Grilled-asparagus-Recipe-S1.jpg",
        rating: 4.4,
        reviewCount: 89
    },
    {
        id: 22,
        name: "Mashed Potatoes",
        description: "Creamy mashed potatoes with butter",
        price: 149,
        category: "sides",
        image: "https://natashaskitchen.com/wp-content/uploads/2016/11/Creamy-Mashed-Potatoes-5.jpg",
        rating: 4.3,
        reviewCount: 112
    },
    {
        id: 23,
        name: "Coleslaw",
        description: "Fresh cabbage and carrot salad with creamy dressing",
        price: 99,
        category: "sides",
        image: "https://www.inspiredtaste.net/wp-content/uploads/2015/01/Coleslaw-Recipe-1-1200.jpg",
        rating: 4.2,
        reviewCount: 97
    },
    {
        id: 24,
        name: "Onion Rings",
        description: "Crispy battered onion rings with dipping sauce",
        price: 149,
        category: "sides",
        image: "https://sweetsimplevegan.com/wp-content/uploads/2022/03/close_up_Vegan_beer_battered_crispy_onion_rings_sweet_simple_vegan_2.jpg",
        rating: 4.5,
        reviewCount: 124
    },
    
    // Drinks Category
    {
        id: 25,
        name: "Fresh Lemonade",
        description: "Homemade lemonade with mint",
        price: 99,
        category: "drinks",
        image: "https://images.squarespace-cdn.com/content/v1/50106d5684aed4702b7242ed/1586785037553-XA4YA4E96DM2PTXZKY5O/shutterstock_662695249.jpg",
        rating: 4.7,
        reviewCount: 178
    },
    {
        id: 26,
        name: "Iced Tea",
        description: "Refreshing iced tea with lemon",
        price: 89,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80",
        rating: 4.4,
        reviewCount: 145
    },
    {
        id: 27,
        name: "Craft Beer",
        description: "Local craft beer selection",
        price: 199,
        category: "drinks",
        image: "https://cdn.shopify.com/s/files/1/0275/4163/5133/files/Our_Quality_Craft_Beer_Selection_2.jpg?v=1598895174",
        rating: 4.6,
        reviewCount: 89
    },
    {
        id: 28,
        name: "Red Wine",
        description: "Glass of premium red wine",
        price: 249,
        category: "drinks",
        image: "https://www.lucariscrystal.com/wp-content/uploads/2020/03/Lucaris_Blog_march-04.jpg",
        rating: 4.5,
        reviewCount: 67
    },
    {
        id: 29,
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange juice",
        price: 129,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
        rating: 4.8,
        reviewCount: 134
    },
    {
        id: 30,
        name: "Sparkling Water",
        description: "Refreshing sparkling water with lemon",
        price: 69,
        category: "drinks",
        image: "https://www.shutterstock.com/image-photo/summer-refreshing-lemonade-drink-alcoholic-600nw-2146698043.jpg",
        rating: 4.3,
        reviewCount: 98
    },
    
    // Appetizers Category
    {
        id: 31,
        name: "Garlic Shrimp",
        description: "Sautéed shrimp in garlic butter sauce",
        price: 349,
        category: "appetizers",
        image: "https://www.wellplated.com/wp-content/uploads/2019/05/Garlic-Butter-Shrimp-recipe.jpg",
        rating: 4.7,
        reviewCount: 112
    },
    {
        id: 32,
        name: "Stuffed Mushrooms",
        description: "Mushrooms stuffed with cheese and herbs",
        price: 279,
        category: "appetizers",
        image: "https://www.inspiredtaste.net/wp-content/uploads/2018/09/Easy-Stuffed-Mushrooms-Recipe-1-1200.jpg",
        rating: 4.5,
        reviewCount: 87
    },
    {
        id: 33,
        name: "Bruschetta",
        description: "Toasted bread with tomatoes, basil and garlic",
        price: 199,
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
        rating: 4.6,
        reviewCount: 156
    },
    {
        id: 34,
        name: "Chicken Wings",
        description: "Crispy chicken wings with your choice of sauce",
        price: 329,
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1980&q=80",
        rating: 4.8,
        reviewCount: 189
    },
    {
        id: 35,
        name: "Mozzarella Sticks",
        description: "Breaded and fried mozzarella cheese sticks",
        price: 249,
        category: "appetizers",
        image: "https://allshecooks.com/wp-content/uploads/2013/10/mozzarella-sticks.jpg",
        rating: 4.4,
        reviewCount: 134
    },
    {
        id: 36,
        name: "Spinach Artichoke Dip",
        description: "Creamy spinach and artichoke dip with tortilla chips",
        price: 299,
        category: "appetizers",
        image: "https://littlechefwithin.com/wp-content/uploads/2024/04/Spinach-Artichoke-Dip-No-Mayo-9.jpg",
        rating: 4.7,
        reviewCount: 103
    },
    
    // Desserts Category
    {
        id: 37,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with molten center and vanilla ice cream",
        price: 249,
        category: "desserts",
        image: "https://delicrunch.co/wp-content/uploads/2018/06/apple-pie-recipe-with-ice-cream.jpg",
        rating: 5,
        reviewCount: 167
    },
    {
        id: 38,
        name: "New York Cheesecake",
        description: "Classic lemon cheesecake with berry compote",
        price: 279,
        category: "desserts",
        image: "https://www.justsotasty.com/wp-content/uploads/2016/05/Lemon-Cheesecake-with-Blueberry-Compote-9.jpg",
        rating: 4.8,
        reviewCount: 124
    },
    {
        id: 39,
        name: "Tiramisu",
        description: "Italian coffee-flavored dessert",
        price: 229,
        category: "desserts",
        image: "https://www.alicaspepperpot.com/wp-content/uploads/2017/12/DSC_0058-2-scaled.jpg",
        rating: 5,
        reviewCount: 98
    },
    {
        id: 40,
        name: "Apple Pie",
        description: "Warm apple pie with vanilla ice cream on top",
        price: 199,
        category: "desserts",
        image: "https://www.lecremedelacrumb.com/wp-content/uploads/2020/10/apple-pie-2smb-7.jpg",
        rating: 4.6,
        reviewCount: 112
    },
    {
        id: 41,
        name: "Ice Cream Sundae",
        description: "Vanilla ice cream with chocolate sauce and toppings",
        price: 179,
        category: "desserts",
        image: "https://bakingmischief.com/wp-content/uploads/2019/08/hot-fudge-sauce-recipe-photo-683x1024.jpg",
        rating: 4.5,
        reviewCount: 145
    },
    {
        id: 42,
        name: "Crème Brûlée",
        description: "Rich custard topped with caramelized sugar",
        price: 259,
        category: "desserts",
        image: "https://www.iheartnaptime.net/wp-content/uploads/2023/07/Creme-Brulee-Recipe-I-Heart-Naptime-1.jpg",
        rating: 4.7,
        reviewCount: 78
    }
];

// Initialize cart
let cart = [];

// Initialize user data
let currentUser = null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Initialize order tracking data
let orderTracking = JSON.parse(localStorage.getItem('orderTracking')) || {};

// Check if user is logged in on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
    
    // Initialize menu display
    displayMenuItems();
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
    }
});