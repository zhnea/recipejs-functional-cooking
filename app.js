// ------------------ RecipeJS App (IIFE) ------------------
const RecipeApp = (() => {
  console.log("RecipeApp initializing...");

  // ------------------ Configuration & State ------------------
  const state = {
    filter: "all",
    sort: "none"
  };

  // ------------------ Recipe Data ------------------
  const recipes = [
    {
      id: 1,
      title: "Classic Spaghetti Carbonara",
      time: 25,
      difficulty: "easy",
      description: "A creamy Italian pasta dish.",
      category: "pasta",
      ingredients: ["Spaghetti", "Eggs", "Parmesan", "Pancetta", "Black pepper"],
      steps: [
        "Boil pasta",
        "Cook pancetta",
        {
          text: "Prepare sauce",
          substeps: ["Beat eggs with parmesan", "Mix with pancetta"]
        },
        "Combine pasta with sauce",
        "Serve hot"
      ]
    },
    {
      id: 2,
      title: "Chicken Tikka Masala",
      time: 45,
      difficulty: "medium",
      description: "Tender chicken in spiced sauce.",
      category: "curry",
      ingredients: ["Chicken", "Yogurt", "Garam masala", "Tomato puree", "Cream"],
      steps: [
        "Marinate chicken",
        "Cook chicken in oven",
        {
          text: "Prepare sauce",
          substeps: ["Sauté onions and garlic", "Add tomato puree", "Add cream and spices"]
        },
        "Combine chicken with sauce",
        "Garnish and serve"
      ]
    },
    {
      id: 3,
      title: "Homemade Croissants",
      time: 180,
      difficulty: "hard",
      description: "Buttery French pastries.",
      category: "baking",
      ingredients: ["Flour", "Butter", "Yeast", "Milk", "Sugar", "Salt"],
      steps: [
        "Prepare dough",
        "Layer with butter",
        {
          text: "Fold dough multiple times",
          substeps: ["First fold", "Second fold", "Third fold"]
        },
        "Shape croissants",
        "Bake until golden"
      ]
    },
    {
      id: 4,
      title: "Greek Salad",
      time: 15,
      difficulty: "easy",
      description: "Fresh vegetables and feta.",
      category: "salad",
      ingredients: ["Tomatoes", "Cucumber", "Feta cheese", "Olives", "Olive oil"],
      steps: [
        "Chop vegetables",
        "Mix vegetables in a bowl",
        "Add feta and olives",
        "Drizzle olive oil",
        "Serve fresh"
      ]
    },
    {
      id: 5,
      title: "Beef Wellington",
      time: 120,
      difficulty: "hard",
      description: "Beef wrapped in pastry.",
      category: "meat",
      ingredients: ["Beef fillet", "Mushrooms", "Puff pastry", "Eggs", "Mustard"],
      steps: [
        "Sear beef fillet",
        "Prepare mushroom duxelles",
        "Wrap beef with pastry",
        "Bake in oven",
        "Rest and serve"
      ]
    },
    {
      id: 6,
      title: "Vegetable Stir Fry",
      time: 20,
      difficulty: "easy",
      description: "Quick mixed vegetables.",
      category: "vegetarian",
      ingredients: ["Broccoli", "Carrots", "Bell peppers", "Soy sauce", "Garlic"],
      steps: [
        "Chop vegetables",
        "Heat pan with oil",
        "Stir fry vegetables",
        "Add soy sauce and seasoning",
        "Serve hot"
      ]
    },
    {
      id: 7,
      title: "Pad Thai",
      time: 30,
      difficulty: "medium",
      description: "Thai noodles with sauce.",
      category: "noodles",
      ingredients: ["Rice noodles", "Tofu", "Eggs", "Tamarind paste", "Peanuts"],
      steps: [
        "Soak noodles",
        "Cook tofu and eggs",
        {
          text: "Prepare sauce",
          substeps: ["Mix tamarind paste", "Add fish sauce", "Add sugar"]
        },
        "Combine noodles with sauce",
        "Garnish with peanuts and lime"
      ]
    },
    {
      id: 8,
      title: "Margherita Pizza",
      time: 60,
      difficulty: "medium",
      description: "Classic pizza.",
      category: "pizza",
      ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil", "Olive oil"],
      steps: [
        "Prepare dough",
        "Spread tomato sauce",
        "Add mozzarella and basil",
        "Bake in oven",
        "Drizzle olive oil and serve"
      ]
    }
  ];

  // ------------------ DOM Elements ------------------
  const recipeContainer = document.querySelector("#recipe-container");
  const filterButtons = document.querySelectorAll(".filters button");
  const sortButtons = document.querySelectorAll(".sorts button");

  // ------------------ Helper Functions ------------------

  // Recursive function to render steps
  const renderSteps = (steps, level = 0) => {
    // Using a class for indentation is cleaner than inline styles, 
    // but kept inline here for portability as per original.
    const indent = level * 20;
    
    return `
      <ol>
        ${steps.map(step => {
          if (typeof step === "string") {
            return `<li style="margin-left:${indent}px">${step}</li>`;
          } else if (step.text && step.substeps) {
            return `
              <li style="margin-left:${indent}px">
                <strong>${step.text}</strong>
                ${renderSteps(step.substeps, level + 1)}
              </li>`;
          }
          return "";
        }).join("")}
      </ol>
    `;
  };

  // Create HTML for a recipe card
  const createRecipeCard = (recipe) => `
    <div class="recipe-card" id="recipe-${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱ ${recipe.time} min</span> | 
        <span class="badge ${recipe.difficulty}">${recipe.difficulty}</span>
      </div>
      <p>${recipe.description}</p>
      
      <div class="card-actions">
        <button class="toggle-btn" data-id="${recipe.id}" data-type="steps">Show Steps</button>
        <button class="toggle-btn" data-id="${recipe.id}" data-type="ingredients">Show Ingredients</button>
      </div>

      <div class="details-container steps-wrapper hidden" data-id="${recipe.id}">
        <h4>Steps:</h4>
        ${renderSteps(recipe.steps)}
      </div>
      
      <div class="details-container ingredients-wrapper hidden" data-id="${recipe.id}">
        <h4>Ingredients:</h4>
        <ul>
          ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  // ------------------ Core Logic ------------------

  const getFilteredAndSortedRecipes = () => {
    let result = [...recipes];

    // Filter
    if (state.filter !== "all") {
      if (state.filter === "quick") {
        result = result.filter(r => r.time <= 30);
      } else {
        result = result.filter(r => r.difficulty === state.filter);
      }
    }

    // Sort
    if (state.sort === "name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (state.sort === "time") {
      result.sort((a, b) => a.time - b.time);
    }

    return result;
  };

  const render = () => {
    const processedRecipes = getFilteredAndSortedRecipes();
    recipeContainer.innerHTML = processedRecipes.map(createRecipeCard).join("");
  };

  // ------------------ Event Listeners ------------------

  // 1. Toggle Content (Delegation)
  recipeContainer.addEventListener("click", (e) => {
    if (!e.target.classList.contains("toggle-btn")) return;

    const btn = e.target;
    const id = btn.dataset.id;
    const type = btn.dataset.type; // 'steps' or 'ingredients'
    
    // Select the specific container based on type and ID
    const wrapperClass = type === 'steps' ? '.steps-wrapper' : '.ingredients-wrapper';
    const container = document.querySelector(`${wrapperClass}[data-id='${id}']`);

    if (container) {
      // Toggle visibility class
      container.classList.toggle("hidden");
      
      // Update Button Text
      const isHidden = container.classList.contains("hidden");
      const label = type.charAt(0).toUpperCase() + type.slice(1);
      btn.textContent = (isHidden ? "Show " : "Hide ") + label;
    }
  });

  // 2. Filters
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      render();
    });
  });

  // 3. Sorting
  sortButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      sortButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.sort = btn.dataset.sort;
      render();
    });
  });

  // ------------------ Initialization ------------------
  const init = () => {
    console.log("RecipeApp ready!");
    render();
  };

  return { init };
})();

// Start App
RecipeApp.init();