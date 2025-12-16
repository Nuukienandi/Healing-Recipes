// ============================================
// RECIPE DATA
// ============================================
const recipes = [
    {
        id: 1,
        title: "Golden Turmeric Latte",
        description: "Anti-inflammatory warm beverage with turmeric, ginger, and honey to boost immunity and reduce inflammation.",
        category: "beverages",
        goals: ["immunity", "inflammation"],
        time: 10,
        difficulty: "beginner",
        image: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=500",
        ingredients: ["2 cups almond milk", "1 tsp turmeric powder", "1/2 tsp ginger powder", "1/2 tsp cinnamon", "1 tbsp honey", "Pinch of black pepper"],
        instructions: [
            "Heat almond milk in a saucepan over medium heat",
            "Whisk in turmeric, ginger, cinnamon, and black pepper",
            "Simmer for 5 minutes, stirring occasionally",
            "Remove from heat and stir in honey",
            "Pour into mugs and enjoy warm"
        ],
        nutritionBenefits: "Rich in anti-inflammatory compounds from turmeric and ginger. Black pepper enhances turmeric absorption by 2000%.",
        tags: ["Anti-Inflammatory", "Immune Support", "Quick"]
    },
    {
        id: 2,
        title: "Energy-Boosting Quinoa Bowl",
        description: "Protein-packed bowl with quinoa, roasted vegetables, and tahini dressing for sustained energy throughout the day.",
        category: "lunch",
        goals: ["energy", "digestion"],
        time: 35,
        difficulty: "intermediate",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
        ingredients: ["1 cup quinoa", "2 cups water", "1 sweet potato, cubed", "1 cup chickpeas", "2 cups kale", "2 tbsp tahini", "1 lemon, juiced", "2 tbsp olive oil", "Salt and pepper to taste"],
        instructions: [
            "Preheat oven to 400°F (200°C)",
            "Toss sweet potato and chickpeas with olive oil, salt, and pepper",
            "Roast for 25-30 minutes until golden",
            "Cook quinoa in water according to package instructions",
            "Massage kale with a pinch of salt until softened",
            "Mix tahini with lemon juice and 2 tbsp water for dressing",
            "Assemble bowls with quinoa, roasted vegetables, and kale",
            "Drizzle with tahini dressing"
        ],
        nutritionBenefits: "Complete protein from quinoa, complex carbs for sustained energy, and iron-rich kale for vitality.",
        tags: ["High Protein", "Energy Boost", "Gluten-Free"]
    },
    {
        id: 3,
        title: "Berry Immune Smoothie",
        description: "Antioxidant-rich smoothie loaded with berries, spinach, and chia seeds to strengthen your immune system.",
        category: "breakfast",
        goals: ["immunity", "energy"],
        time: 5,
        difficulty: "beginner",
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500",
        ingredients: ["1 cup mixed berries", "1 banana", "1 cup spinach", "1 tbsp chia seeds", "1 cup almond milk", "1 tbsp almond butter", "1 tsp honey"],
        instructions: [
            "Add all ingredients to a blender",
            "Blend on high until smooth and creamy",
            "Add more almond milk if too thick",
            "Pour into glasses and serve immediately",
            "Optional: Top with extra berries and chia seeds"
        ],
        nutritionBenefits: "High in vitamin C from berries, omega-3s from chia seeds, and iron from spinach for immune support.",
        tags: ["Quick", "Immune Support", "Vegan"]
    },
    {
        id: 4,
        title: "Healing Ginger Chicken Soup",
        description: "Comforting and nourishing soup with anti-inflammatory ginger, garlic, and vegetables to support immune health.",
        category: "dinner",
        goals: ["immunity", "inflammation"],
        time: 45,
        difficulty: "intermediate",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500",
        ingredients: ["2 chicken breasts", "6 cups chicken broth", "2 inches fresh ginger, minced", "4 garlic cloves, minced", "2 carrots, sliced", "2 celery stalks, chopped", "1 cup mushrooms", "2 cups spinach", "1 lemon, juiced", "Salt and pepper"],
        instructions: [
            "In a large pot, sauté ginger and garlic in olive oil for 2 minutes",
            "Add chicken broth and bring to a boil",
            "Add chicken breasts and simmer for 20 minutes",
            "Remove chicken, shred, and return to pot",
            "Add carrots, celery, and mushrooms",
            "Simmer for 15 minutes until vegetables are tender",
            "Stir in spinach and lemon juice",
            "Season with salt and pepper to taste"
        ],
        nutritionBenefits: "Ginger and garlic provide powerful anti-inflammatory benefits, while the broth is rich in minerals and collagen.",
        tags: ["Immune Support", "Anti-Inflammatory", "Comfort Food"]
    },
    {
        id: 5,
        title: "Digestive Wellness Smoothie",
        description: "Soothing blend of papaya, ginger, and probiotic yogurt to support digestive health and reduce bloating.",
        category: "breakfast",
        goals: ["digestion"],
        time: 5,
        difficulty: "beginner",
        image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=500",
        ingredients: ["1 cup papaya, cubed", "1/2 cup probiotic yogurt", "1 banana", "1/2 inch fresh ginger", "1/2 cup coconut water", "1 tbsp ground flaxseed", "Ice cubes"],
        instructions: [
            "Combine all ingredients in a blender",
            "Blend until smooth and creamy",
            "Add more coconut water if needed for desired consistency",
            "Pour into glasses and serve immediately"
        ],
        nutritionBenefits: "Papaya contains enzymes that aid digestion, ginger soothes the stomach, and probiotics support gut health.",
        tags: ["Digestive Health", "Quick", "Probiotic"]
    },
    {
        id: 6,
        title: "Mediterranean Salmon with Herbs",
        description: "Omega-3 rich salmon baked with Mediterranean herbs, perfect for heart health and reducing inflammation.",
        category: "dinner",
        goals: ["heart", "inflammation"],
        time: 30,
        difficulty: "intermediate",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500",
        ingredients: ["4 salmon fillets", "2 tbsp olive oil", "2 garlic cloves, minced", "1 lemon, sliced", "Fresh dill", "Fresh parsley", "Cherry tomatoes", "Salt and pepper"],
        instructions: [
            "Preheat oven to 400°F (200°C)",
            "Place salmon fillets on a baking sheet lined with parchment",
            "Drizzle with olive oil and season with salt and pepper",
            "Top with minced garlic, lemon slices, and fresh herbs",
            "Arrange cherry tomatoes around the salmon",
            "Bake for 15-20 minutes until salmon flakes easily",
            "Serve with a side of roasted vegetables or quinoa"
        ],
        nutritionBenefits: "Salmon is rich in omega-3 fatty acids that reduce inflammation and support heart health.",
        tags: ["Heart Healthy", "Anti-Inflammatory", "High Protein"]
    },
    {
        id: 7,
        title: "Adaptogenic Energy Balls",
        description: "No-bake energy bites with dates, nuts, and adaptogens for sustained energy and stress relief.",
        category: "snacks",
        goals: ["energy", "stress"],
        time: 15,
        difficulty: "beginner",
        image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500",
        ingredients: ["1 cup dates, pitted", "1 cup almonds", "1/4 cup cacao powder", "2 tbsp chia seeds", "1 tbsp maca powder", "1 tsp vanilla extract", "Pinch of salt", "Shredded coconut for rolling"],
        instructions: [
            "Add almonds to food processor and pulse until coarsely chopped",
            "Add dates, cacao powder, chia seeds, maca powder, vanilla, and salt",
            "Process until mixture sticks together when pressed",
            "Roll into 1-inch balls",
            "Roll in shredded coconut if desired",
            "Refrigerate for 30 minutes before serving",
            "Store in airtight container in fridge for up to 2 weeks"
        ],
        nutritionBenefits: "Maca powder is an adaptogen that helps manage stress and boost energy naturally.",
        tags: ["Energy Boost", "No-Bake", "Vegan"]
    },
    {
        id: 8,
        title: "Restorative Bone Broth",
        description: "Nutrient-dense bone broth simmered with healing herbs for gut health and immune support.",
        category: "beverages",
        goals: ["digestion", "immunity"],
        time: 240,
        difficulty: "advanced",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500",
        ingredients: ["2 lbs beef or chicken bones", "2 tbsp apple cider vinegar", "1 onion, quartered", "3 carrots, chopped", "3 celery stalks", "4 garlic cloves", "Fresh thyme and bay leaves", "10 cups water", "Salt and pepper"],
        instructions: [
            "Place bones in a large pot or slow cooker",
            "Add apple cider vinegar and let sit for 30 minutes",
            "Add vegetables, herbs, and water",
            "Bring to a boil, then reduce to low simmer",
            "Simmer for 12-24 hours (longer for beef bones)",
            "Skim foam from surface periodically",
            "Strain through fine mesh sieve",
            "Season with salt and pepper, store in jars"
        ],
        nutritionBenefits: "Rich in collagen, minerals, and amino acids that support gut health, joint health, and immune function.",
        tags: ["Gut Health", "Immune Support", "Healing"]
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================
let favoriteRecipes = [1, 3, 5]; // IDs of favorite recipes
let currentSection = 'home';
let filteredRecipes = [...recipes];

// ============================================
// DOM ELEMENTS
// ============================================
const navLinks = document.querySelectorAll('.nav-link');
const contentSections = document.querySelectorAll('.content-section');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const recipeModal = document.getElementById('recipeModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderTodayRecipes();
    renderAllRecipes();
    renderFavoriteRecipes();
    setupEventListeners();
    loadUserData();
}

// ============================================
// USER DATA
// ============================================
function loadUserData() {
    // In a real app, this would load from localStorage or API
    const userName = localStorage.getItem('userName') || 'Sarah';
    document.getElementById('userName').textContent = userName;
    document.getElementById('profileName').textContent = userName + ' Johnson';
    document.getElementById('avatarText').textContent = userName.charAt(0).toUpperCase();
}

// ============================================
// NAVIGATION
// ============================================
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const section = this.dataset.section;
            switchSection(section);
        });
    });

    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Modal
    modalClose.addEventListener('click', closeModal);
    recipeModal.addEventListener('click', function(e) {
        if (e.target === recipeModal) {
            closeModal();
        }
    });

    // Filters
    document.getElementById('categoryFilter').addEventListener('change', applyFilters);
    document.getElementById('goalFilter').addEventListener('change', applyFilters);
    document.getElementById('timeFilter').addEventListener('change', applyFilters);
}

function switchSection(section) {
    // Update nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === section) {
            link.classList.add('active');
        }
    });

    // Update content sections
    contentSections.forEach(sec => {
        sec.classList.remove('active');
        if (sec.id === section) {
            sec.classList.add('active');
        }
    });

    currentSection = section;
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
}

// ============================================
// RECIPE RENDERING
// ============================================
function renderTodayRecipes() {
    const container = document.getElementById('todayRecipes');
    const todayRecipes = recipes.slice(0, 3); // Show first 3 recipes
    
    container.innerHTML = todayRecipes.map(recipe => createRecipeCard(recipe)).join('');
    attachRecipeCardListeners();
}

function renderAllRecipes() {
    const container = document.getElementById('allRecipes');
    container.innerHTML = filteredRecipes.map(recipe => createRecipeCard(recipe)).join('');
    attachRecipeCardListeners();
}

function renderFavoriteRecipes() {
    const container = document.getElementById('favoriteRecipes');
    const emptyState = document.getElementById('emptyFavorites');
    const favorites = recipes.filter(r => favoriteRecipes.includes(r.id));
    
    if (favorites.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
    } else {
        container.innerHTML = favorites.map(recipe => createRecipeCard(recipe)).join('');
        emptyState.style.display = 'none';
        attachRecipeCardListeners();
    }
}

function createRecipeCard(recipe) {
    const isFavorite = favoriteRecipes.includes(recipe.id);
    const timeText = recipe.time < 20 ? 'Under 20 min' : recipe.time < 45 ? '20-45 min' : '45+ min';
    
    return `
        <div class="recipe-card" data-recipe-id="${recipe.id}">
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'300\\'%3E%3Crect fill=\\'%23e6d7c4\\' width=\\'400\\' height=\\'300\\'/%3E%3Ctext fill=\\'%238b5a3c\\' font-family=\\'Georgia\\' font-size=\\'24\\' x=\\'50%25\\' y=\\'50%25\\' text-anchor=\\'middle\\' dy=\\'.3em\\'%3E${recipe.title}%3C/text%3E%3C/svg%3E'">
            <button class="recipe-favorite ${isFavorite ? 'active' : ''}" data-recipe-id="${recipe.id}" onclick="event.stopPropagation(); toggleFavorite(${recipe.id})">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="${isFavorite ? 'white' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
            </button>
            <div class="recipe-body">
                <div class="recipe-tags">
                    ${recipe.tags.map(tag => `<span class="recipe-tag">${tag}</span>`).join('')}
                </div>
                <h3 class="recipe-title">${recipe.title}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <div class="meta-item">
                        <span class="meta-icon">⏱️</span>
                        <span>${timeText}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-icon">👨‍🍳</span>
                        <span>${capitalizeFirst(recipe.difficulty)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function attachRecipeCardListeners() {
    document.querySelectorAll('.recipe-card').forEach(card => {
        card.addEventListener('click', function() {
            const recipeId = parseInt(this.dataset.recipeId);
            openRecipeModal(recipeId);
        });
    });
}

// ============================================
// FAVORITES
// ============================================
function toggleFavorite(recipeId) {
    const index = favoriteRecipes.indexOf(recipeId);
    
    if (index > -1) {
        favoriteRecipes.splice(index, 1);
    } else {
        favoriteRecipes.push(recipeId);
    }
    
    // Update all instances of the recipe card
    updateFavoriteButtons(recipeId);
    
    // Re-render favorites section if currently viewing it
    if (currentSection === 'favorites') {
        renderFavoriteRecipes();
    }
    
    // Save to localStorage
    localStorage.setItem('favoriteRecipes', JSON.stringify(favoriteRecipes));
}

function updateFavoriteButtons(recipeId) {
    const isFavorite = favoriteRecipes.includes(recipeId);
    const buttons = document.querySelectorAll(`.recipe-favorite[data-recipe-id="${recipeId}"]`);
    
    buttons.forEach(btn => {
        if (isFavorite) {
            btn.classList.add('active');
            btn.querySelector('svg').setAttribute('fill', 'white');
        } else {
            btn.classList.remove('active');
            btn.querySelector('svg').setAttribute('fill', 'none');
        }
    });
}

// ============================================
// FILTERS
// ============================================
function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const goalFilter = document.getElementById('goalFilter').value;
    const timeFilter = document.getElementById('timeFilter').value;
    
    filteredRecipes = recipes.filter(recipe => {
        let matches = true;
        
        // Category filter
        if (categoryFilter !== 'all' && recipe.category !== categoryFilter) {
            matches = false;
        }
        
        // Goal filter
        if (goalFilter !== 'all' && !recipe.goals.includes(goalFilter)) {
            matches = false;
        }
        
        // Time filter
        if (timeFilter !== 'all') {
            if (timeFilter === 'quick' && recipe.time >= 20) matches = false;
            if (timeFilter === 'moderate' && (recipe.time < 20 || recipe.time > 45)) matches = false;
            if (timeFilter === 'long' && recipe.time < 45) matches = false;
        }
        
        return matches;
    });
    
    renderAllRecipes();
}

// ============================================
// MODAL
// ============================================
function openRecipeModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    const isFavorite = favoriteRecipes.includes(recipe.id);
    
    modalBody.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 20px; margin-bottom: 32px;" onerror="this.style.display='none'">
        
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 24px;">
            <div>
                <h2 style="font-size: 2.25rem; color: #6b4423; margin-bottom: 16px; font-weight: 400;">${recipe.title}</h2>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px;">
                    ${recipe.tags.map(tag => `<span style="padding: 8px 16px; background: linear-gradient(135deg, rgba(139, 90, 60, 0.1), rgba(212, 165, 116, 0.1)); color: #8b5a3c; border-radius: 50px; font-size: 0.85rem; border: 1px solid rgba(139, 90, 60, 0.2);">${tag}</span>`).join('')}
                </div>
            </div>
            <button class="recipe-favorite ${isFavorite ? 'active' : ''}" data-recipe-id="${recipe.id}" onclick="toggleFavorite(${recipe.id})" style="position: static; margin-top: 8px;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="${isFavorite ? 'white' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
            </button>
        </div>
        
        <p style="font-size: 1.125rem; color: #8b5a3c; line-height: 1.7; margin-bottom: 32px;">${recipe.description}</p>
        
        <div style="background: linear-gradient(135deg, rgba(82, 166, 117, 0.08), rgba(127, 168, 79, 0.08)); border-radius: 16px; padding: 24px; margin-bottom: 32px; border: 2px solid rgba(82, 166, 117, 0.2);">
            <h3 style="font-size: 1.35rem; color: #6b4423; margin-bottom: 12px; font-weight: 600;">🌿 Nutrition Benefits</h3>
            <p style="font-size: 1.05rem; color: #8b5a3c; line-height: 1.7;">${recipe.nutritionBenefits}</p>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 32px; margin-bottom: 32px;">
            <div>
                <h3 style="font-size: 1.5rem; color: #6b4423; margin-bottom: 20px; font-weight: 400;">📝 Ingredients</h3>
                <ul style="list-style: none; padding: 0;">
                    ${recipe.ingredients.map(ing => `
                        <li style="padding: 10px 0; border-bottom: 1px solid #f5e6d3; color: #8b5a3c; font-size: 1rem;">
                            <span style="color: #52a675; margin-right: 8px;">✓</span>${ing}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div>
                <h3 style="font-size: 1.5rem; color: #6b4423; margin-bottom: 20px; font-weight: 400;">👨‍🍳 Instructions</h3>
                <ol style="padding-left: 20px;">
                    ${recipe.instructions.map(step => `
                        <li style="padding: 10px 0; color: #8b5a3c; font-size: 1rem; line-height: 1.6;">${step}</li>
                    `).join('')}
                </ol>
            </div>
        </div>
        
        <div style="display: flex; gap: 16px; padding: 24px; background: #f9f0e6; border-radius: 16px;">
            <div style="text-align: center; flex: 1;">
                <div style="font-size: 1.5rem; color: #6b4423; font-weight: 700; margin-bottom: 6px;">⏱️ ${recipe.time} min</div>
                <div style="font-size: 0.9rem; color: #8b5a3c;">Prep + Cook Time</div>
            </div>
            <div style="text-align: center; flex: 1;">
                <div style="font-size: 1.5rem; color: #6b4423; font-weight: 700; margin-bottom: 6px;">👨‍🍳 ${capitalizeFirst(recipe.difficulty)}</div>
                <div style="font-size: 0.9rem; color: #8b5a3c;">Difficulty Level</div>
            </div>
            <div style="text-align: center; flex: 1;">
                <div style="font-size: 1.5rem; color: #6b4423; font-weight: 700; margin-bottom: 6px;">🍽️ ${capitalizeFirst(recipe.category)}</div>
                <div style="font-size: 0.9rem; color: #8b5a3c;">Meal Type</div>
            </div>
        </div>
    `;
    
    recipeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    recipeModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && recipeModal.classList.contains('active')) {
        closeModal();
    }
});

// Load favorites from localStorage on init
if (localStorage.getItem('favoriteRecipes')) {
    favoriteRecipes = JSON.parse(localStorage.getItem('favoriteRecipes'));
}