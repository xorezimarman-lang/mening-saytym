const RECIPES = [{
    id: "horse-steak",
    title: "Жылқы етінен Стейк (Қазақша Гриль)",
    category: "Гриль & Стейк",
    time: "25 мин",
    difficulty: "Орташа",
    basePortions: 2,
    isSteak: true,
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=80",
    description:
      "Сарымсақ, розмарин және сары маймен қуырылған шырынды қазақша жылқы стейкі.",
    ingredients: [
      { name: "Жылқының сүбе еті (вырезка)", amount: 500, unit: "г" },
      { name: "Сары май", amount: 40, unit: "г" },
      { name: "Сарымсақ", amount: 3, unit: "тісше" },
      { name: "Розмарин бұтағы", amount: 2, unit: "дана" },
      { name: "Ірі теңіз тұзы және қара бұрыш", amount: 1, unit: "ш.қ." },
      { name: "Зәйтүн майы", amount: 20, unit: "мл" }
    ],
    steps: [
      "Етті тоңазытқыштан 30 минут бұрын шығарып, бөлме температурасына жеткізіңіз де, қағаз сүлгімен құрғатыңыз.",
      "Екі жағына зәйтүн майын жағып, ірі тұз бен жаңа ұнтақталған қара бұрыш себіңіз.",
      "Қатты қызған шойын табада әр жағын 2–3 минуттан алтын қабық пайда болғанша қуырыңыз.",
      "Отты бәсеңдетіп, табаға сары май, езілген сарымсақ және розмарин салып, еріген майды қасықпен стейк үстіне құйып тұрыңыз.",
      "Дайын стейкті фольга астында 5–7 минут «тындырып» барып кесіңіз."
    ]
  },
  {
    id: "beshbarmak",
    title: "Қазақша Бешбармақ",
    category: "Негізгі ас",
    time: "3 сағ 30 мин",
    difficulty: "Орташа",
    basePortions: 4,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    description:
      "Қазақы дастарханның төрінде тұратын ең құрметті ас: жұмсақ піскен ет, қолдан жайылған қамыр және тұздық.",
    ingredients: [
      { name: "Жылқы немесе сиыр еті", amount: 600, unit: "г" },
      { name: "Бидай ұны", amount: 250, unit: "г" },
      { name: "Жұмыртқа", amount: 1, unit: "дана" },
      { name: "Пияз", amount: 150, unit: "г" },
      { name: "Тұз және қара бұрыш", amount: 1, unit: "ш.қ." },
      { name: "Су", amount: 220, unit: "мл" }
    ],
    steps: [
      "Етті жуып, суық суға салып, баяу отта көбігін алып 2.5–3 сағат қайнатыңыз.",
      "Ұн, жұмыртқа, тұз және сәл сорпа қосып қатты қамыр илеп, 30 минут тындырыңыз.",
      "Пиязды сақина тәрізді турап, майлы сорпаға салып бұқтырыңыз (тұздық).",
      "Қамырды жұқа етіп жайып, ромб немесе шаршы пішінде кесіп, қайнаған сорпада 3–4 минут пісіріңіз.",
      "Табаққа қамырды салып, үстіне туралған ет пен пияз тұздығын құйып, сорпасын кесемен ұсыныңыз."
    ]
  },
  {
    id: "baursak",
    title: "Үлпілдек Баурсақ",
    category: "Қамыр & Тәтті",
    time: "1 сағ 20 мин",
    difficulty: "Жеңіл",
    basePortions: 4,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    description:
      "Іші жұмсақ, сырты алтын түсті қытырлақ баурсақтар — шаймен, қаймақпен немесе балмен таптырмас серік.",
    ingredients: [
      { name: "Жоғары сұрыпты ұн", amount: 300, unit: "г" },
      { name: "Жылы сүт", amount: 150, unit: "мл" },
      { name: "Құрғақ ашытқы", amount: 4, unit: "г" },
      { name: "Сары май немесе өсімдік майы", amount: 25, unit: "г" },
      { name: "Қант", amount: 15, unit: "г" },
      { name: "Қуыруға арналған май", amount: 300, unit: "мл" }
    ],
    steps: [
      "Жылы сүтке қант пен ашытқыны салып, 10 минут көпіршігенше күтіңіз.",
      "Еленген ұн мен ерітілген майды қосып, жұмсақ әрі қолға жабыспайтын қамыр илеңіз.",
      "Қамырды жылы жерде 45–50 минут көтерілгенше қойыңыз.",
      "Қамырды 0.8–1 см қалыңдықта жайып, кішкене бөліктерге кесіңіз.",
      "Қызған майда екі жағы алтын түске енгенше қуырып, қағаз сүлгіге алыңыз."
    ]
  },
  {
    id: "kuyrdak",
    title: "Дәстүрлі Қуырдақ",
    category: "Негізгі ас",
    time: "55 мин",
    difficulty: "Орташа",
    basePortions: 4,
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
    description:
      "Өкпе-бауыр, жүрек, ет және картоп қосылып қуырылатын қанық әрі тойымды ұлттық тағам.",
    ingredients: [
      { name: "Ет және ішек-қарын (бауыр, жүрек)", amount: 500, unit: "г" },
      { name: "Картоп", amount: 400, unit: "г" },
      { name: "Пияз", amount: 160, unit: "г" },
      { name: "Өсімдік майы", amount: 40, unit: "мл" },
      { name: "Зире және тұз", amount: 1, unit: "ш.қ." }
    ],
    steps: [
      "Ет, жүрек және картопты текшелеп тураңыз; бауырды бөлек дайындап қойыңыз.",
      "Қазанға май қыздырып, алдымен ет пен жүректі жақсылап қуырыңыз.",
      "Туралған пиязды қосып, жұмсарғанша бірге қуырыңыз, соңында бауырды салыңыз.",
      "Бөлек табада қызарған картопты қосып, тұз бен зире сеуіп, қақпақ астында 10 минут бұқтырыңыз."
    ]
  },
  {
    id: "nauryz-kozhe",
    title: "Наурыз Көже",
    category: "Сорпа & Көже",
    time: "1 сағ 40 мин",
    difficulty: "Жеңіл",
    basePortions: 4,
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    description:
      "Береке мен молшылықтың символы: сүр ет, дәнді дақылдар және айран қосылған нәрлі көже.",
    ingredients: [
      { name: "Сүр ет немесе сиыр еті", amount: 300, unit: "г" },
      { name: "Бидай жармасы", amount: 80, unit: "г" },
      { name: "Күріш", amount: 60, unit: "г" },
      { name: "Айран немесе шұбат", amount: 400, unit: "мл" },
      { name: "Тұз", amount: 1, unit: "ш.қ." }
    ],
    steps: [
      "Етті суға салып, жұмсарғанша қайнатып, сүйегінен ажыратып тураңыз.",
      "Бидай мен күрішті бөлек-бөлек пісіріп, суын төгіп, сорпаға қосыңыз.",
      "Сорпаны сәл суытып, үстіне айранды баяу құйып, біркелкі болғанша араластырыңыз.",
      "Қайнатпай, жылы күйінде немесе салқындатып дастарханға қойыңыз."
    ]
  },
  {
    id: "shelpek",
    title: "Жұқа Шелпек",
    category: "Қамыр & Тәтті",
    time: "45 мин",
    difficulty: "Жеңіл",
    basePortions: 4,
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    description:
      "Жұма сайын және қонақ келгенде пісірілетін хош иісті, жұмсақ күлше шелпек.",
    ingredients: [
      { name: "Бидай ұны", amount: 280, unit: "г" },
      { name: "Сүт немесе айран", amount: 140, unit: "мл" },
      { name: "Қопсытқыш немесе ас содасы", amount: 3, unit: "г" },
      { name: "Сары май", amount: 20, unit: "г" },
      { name: "Қуыруға арналған май", amount: 200, unit: "мл" }
    ],
    steps: [
      "Ұн, қопсытқыш, тұз, ерітілген май және сүтті қосып, жұмсақ қамыр илеңіз.",
      "Қамырды 20 минут бетін жауып қойыңыз.",
      "Тең бөліктерге бөліп, әрқайсысын дөңгелек етіп 3–4 мм қалыңдықта жайыңыз.",
      "Қызған майда екі жағын тез әрі жұмсақ етіп пісіріп алыңыз."
    ]
  },
  {
    id: "sorpa-kespe",
    title: "Кеспе Көже (Сорпа)",
    category: "Сорпа & Көже",
    time: "1 сағ 15 мин",
    difficulty: "Жеңіл",
    basePortions: 4,
    image:
      "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=900&q=80",
    description:
      "Қол кеспесі бар, картоп пен сәбіз қосылған жылы әрі сіңімді күнделікті сорпа.",
    ingredients: [
      { name: "Сиыр немесе тауық еті", amount: 400, unit: "г" },
      { name: "Ұн (кеспеге)", amount: 120, unit: "г" },
      { name: "Картоп", amount: 240, unit: "г" },
      { name: "Сәбіз", amount: 120, unit: "г" },
      { name: "Аскөк пен тұз", amount: 15, unit: "г" }
    ],
    steps: [
      "Еттен мөлдір сорпа қайнатып, етін бөлек алып тураңыз.",
      "Сорпаға туралған сәбіз бен картопты салып, 15 минут пісіріңіз.",
      "Ұн, жұмыртқа және тұздан қамыр илеп, жіңішке кеспе кесіңіз.",
      "Кеспені сорпаға салып 5–6 минут қайнатыңыз, соңында туралған ет пен аскөк қосыңыз."
    ]
  }
];

// Мемлекет (State)
let state = {
  searchQuery: "",
  category: "all",
  activeRecipeId: null,
  currentPortions: 4
};

// DOM элементтері
const recipesGrid = document.getElementById("recipesGrid");
const ingredientSearch = document.getElementById("ingredientSearch");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryTabs = document.getElementById("categoryTabs");
const popularTags = document.getElementById("popularTags");
const resultsInfo = document.getElementById("resultsInfo");
const emptyState = document.getElementById("emptyState");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const openFeaturedBtn = document.getElementById("openFeaturedBtn");

// Модальды терезе элементтері
const recipeModal = document.getElementById("recipeModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalImg = document.getElementById("modalImg");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalTime = document.getElementById("modalTime");
const modalDifficulty = document.getElementById("modalDifficulty");
const modalDesc = document.getElementById("modalDesc");
const portionInput = document.getElementById("portionInput");
const decreasePortion = document.getElementById("decreasePortion");
const increasePortion = document.getElementById("increasePortion");
const ingredientsList = document.getElementById("ingredientsList");
const stepsList = document.getElementById("stepsList");

// Санды әдемі форматтау (мыс: 2.5, 1.25 -> 1.3 немесе бүтін сан)
function formatScaledAmount(baseAmount, basePortions, targetPortions) {
  const scaled = (baseAmount * targetPortions) / basePortions;
  if (Number.isInteger(scaled)) return scaled.toString();
  if (scaled < 1) return scaled.toFixed(1).replace(".", ",");
  return (Math.round(scaled * 10) / 10).toString().replace(".", ",");
}

// Сүзгіленген рецептерді алу
function getFilteredRecipes() {
  const q = state.searchQuery.trim().toLowerCase();

  return RECIPES.filter((recipe) => {
    const matchesCategory = state.category === "all" || recipe.category === state.category;
    if (!matchesCategory) return false;

    if (!q) return true;

    const matchesTitle = recipe.title.toLowerCase().includes(q);
    const matchesDesc = recipe.description.toLowerCase().includes(q);
    const matchesIngredients = recipe.ingredients.some((ing) =>
      ing.name.toLowerCase().includes(q)
    );

    return matchesTitle || matchesDesc || matchesIngredients;
  });
}

// Карточкаларды рендерлеу
function renderRecipes() {
  const filtered = getFilteredRecipes();
  const q = state.searchQuery.trim().toLowerCase();

  recipesGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    resultsInfo.textContent = "0 рецепт табылды";
    return;
  }

  emptyState.classList.add("hidden");

  if (q && state.category !== "all") {
    resultsInfo.textContent = `«${state.category}» · «${state.searchQuery}» бойынша ${filtered.length} рецепт`;
  } else if (q) {
    resultsInfo.textContent = `«${state.searchQuery}» бойынша ${filtered.length} рецепт табылды`;
  } else if (state.category !== "all") {
    resultsInfo.textContent = `${state.category} санатында ${filtered.length} рецепт`;
  } else {
    resultsInfo.textContent = `Барлық ${filtered.length} ұлттық тағам рецепті`;
  }

  filtered.forEach((recipe, index) => {
    const card = document.createElement("article");
    card.className = "recipe-card";
    card.style.animationDelay = `${index * 0.05}s`;

    const ingredientPills = recipe.ingredients
      .slice(0, 4)
      .map((ing) => {
        const isMatched = q && ing.name.toLowerCase().includes(q);
        return `<span class="ing-pill ${isMatched ? "matched" : ""}">${ing.name}</span>`;
      })
      .join("");

    card.innerHTML = `
      <div class="card-media">
        <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" />
        <span class="card-cat-badge">${recipe.category}</span>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>⏱ ${recipe.time}</span>
          <span>•</span>
          <span>${recipe.difficulty}</span>
        </div>
        <h3 class="card-title">${recipe.title}</h3>
        <p class="card-desc">${recipe.description}</p>
        <div class="card-ingredients">${ingredientPills}</div>
        <div class="card-footer">
          <span class="base-portions">База: ${recipe.basePortions} порция</span>
          <button type="button" class="open-recipe-btn" data-id="${recipe.id}">
            Ашу &amp; Есептеу <span>→</span>
          </button>
        </div>
      </div>
    `;

    card.querySelector(".open-recipe-btn").addEventListener("click", () => {
      openRecipeModal(recipe.id);
    });

    card.querySelector(".card-media").addEventListener("click", () => {
      openRecipeModal(recipe.id);
    });

    recipesGrid.appendChild(card);
  });
}

// Модальды терезені ашу
function openRecipeModal(recipeId) {
  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!recipe) return;

  state.activeRecipeId = recipe.id;
  state.currentPortions = recipe.basePortions;

  modalImg.src = recipe.image;
  modalImg.alt = recipe.title;
  modalCategory.textContent = recipe.category;
  modalTitle.textContent = recipe.title;
  modalTime.textContent = `⏱ ${recipe.time}`;
  modalDifficulty.textContent = `Күрделілігі: ${recipe.difficulty}`;
  modalDesc.textContent = recipe.description;
  portionInput.value = state.currentPortions;

  stepsList.innerHTML = recipe.steps.map((step) => `<li>${step}</li>`).join("");

  renderScaledIngredients(false);

  recipeModal.classList.remove("hidden");
  recipeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// Порция калькуляторы бойынша ингредиенттерді жаңарту
function renderScaledIngredients(animate = true) {
  const recipe = RECIPES.find((r) => r.id === state.activeRecipeId);
  if (!recipe) return;

  const portions = Math.max(1, Math.min(50, Number(state.currentPortions) || 1));
  state.currentPortions = portions;
  portionInput.value = portions;

  ingredientsList.innerHTML = recipe.ingredients
    .map((ing) => {
      const valueText = formatScaledAmount(ing.amount, recipe.basePortions, portions);
      return `
        <li class="ingredient-row">
          <span>${ing.name}</span>
          <span class="ingredient-amount ${animate ? "pulse" : ""}">${valueText} ${ing.unit}</span>
        </li>
      `;
    })
    .join("");

  if (animate) {
    setTimeout(() => {
      document.querySelectorAll(".ingredient-amount.pulse").forEach((el) => {
        el.classList.remove("pulse");
      });
    }, 220);
  }
}

// Модальды жабу
function closeRecipeModal() {
  recipeModal.classList.add("hidden");
  recipeModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  state.activeRecipeId = null;
}

// Іздеу оқиғалары
ingredientSearch.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  clearSearchBtn.classList.toggle("hidden", !state.searchQuery.trim());
  syncTagChips();
  renderRecipes();
});

clearSearchBtn.addEventListener("click", () => {
  state.searchQuery = "";
  ingredientSearch.value = "";
  clearSearchBtn.classList.add("hidden");
  syncTagChips();
  renderRecipes();
  ingredientSearch.focus();
});

// Танымал тегтер
popularTags.addEventListener("click", (e) => {
  const btn = e.target.closest(".tag-chip");
  if (!btn) return;

  const query = btn.dataset.query;
  if (state.searchQuery.toLowerCase() === query.toLowerCase()) {
    state.searchQuery = "";
    ingredientSearch.value = "";
  } else {
    state.searchQuery = query;
    ingredientSearch.value = query;
  }

  clearSearchBtn.classList.toggle("hidden", !state.searchQuery.trim());
  syncTagChips();
  renderRecipes();
});

function syncTagChips() {
  const q = state.searchQuery.trim().toLowerCase();
  document.querySelectorAll(".tag-chip").forEach((chip) => {
    chip.classList.toggle("active", q && chip.dataset.query.toLowerCase() === q);
  });
}

// Санат қойындылары
categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;

  document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  state.category = btn.dataset.category;
  renderRecipes();
});

// Сүзгілерді тазарту
resetFiltersBtn.addEventListener("click", () => {
  state.searchQuery = "";
  state.category = "all";
  ingredientSearch.value = "";
  clearSearchBtn.classList.add("hidden");
  document.querySelectorAll(".cat-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.category === "all");
  });
  syncTagChips();
  renderRecipes();
});

// Порция батырмалары мен қолмен енгізу
decreasePortion.addEventListener("click", () => {
  if (state.currentPortions > 1) {
    state.currentPortions -= 1;
    renderScaledIngredients(true);
  }
});

increasePortion.addEventListener("click", () => {
  if (state.currentPortions < 50) {
    state.currentPortions += 1;
    renderScaledIngredients(true);
  }
});

portionInput.addEventListener("input", (e) => {
  const val = parseInt(e.target.value, 10);
  if (!Number.isNaN(val) && val >= 1) {
    state.currentPortions = Math.min(50, val);
    renderScaledIngredients(true);
  }
});

portionInput.addEventListener("blur", () => {
  const val = parseInt(portionInput.value, 10);
  if (Number.isNaN(val) || val < 1) {
    state.currentPortions = 1;
    renderScaledIngredients(true);
  }
});

// Модальды басқару
closeModalBtn.addEventListener("click", closeRecipeModal);
recipeModal.addEventListener("click", (e) => {
  if (e.target === recipeModal) closeRecipeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !recipeModal.classList.contains("hidden")) {
    closeRecipeModal();
  }
});

openFeaturedBtn.addEventListener("click", () => {
  openRecipeModal("beshbarmak");
});

// Scroll Reveal анимациясы
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Бастапқы іске қосу
renderRecipes();
// Стейк-хаус (Dark Grill) режимін қосу/өшіру
const themeToggleBtn = document.getElementById("themeToggleBtn");
if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isSteak = document.body.classList.toggle("steak-theme");
    themeToggleBtn.textContent = isSteak ? "☀️ Дастархан режимі" : "🥩 Стейк режимі";
  });
}
const gridEl = document.getElementById("recipesGrid");
if (gridEl && !document.getElementById("categoryTabs")) {
  const tabsWrap = document.createElement("div");
  tabsWrap.className = "category-tabs";
  tabsWrap.id = "categoryTabs";
  tabsWrap.innerHTML = `
    <button type="button" class="cat-btn active" data-category="all">Барлығы</button>
    <button type="button" class="cat-btn" data-category="Негізгі ас">Негізгі ас</button>
    <button type="button" class="cat-btn" data-category="Қамыр & Тәтті">Қамыр & Тәтті</button>
    <button type="button" class="cat-btn" data-category="Сорпа & Көже">Сорпа & Көже</button>
    <button type="button" class="cat-btn" data-category="Гриль & Стейк">Гриль & Стейк</button>
  `;
  gridEl.parentNode.insertBefore(tabsWrap, gridEl);
}
(function injectOrnamentDivider() {
  const grid = document.getElementById("recipesGrid");
  if (!grid || document.querySelector(".ornament-divider")) return;

  const divider = document.createElement("div");
  divider.className = "ornament-divider";
  divider.setAttribute("aria-hidden", "true");
  divider.innerHTML = `
    <span class="ornament-line"></span>
    <svg class="ornament-svg" viewBox="0 0 180 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M90 16C90 9.5 84.5 5 78 5C72.5 5 68.5 9 68.5 14C68.5 18 71.5 21 75.5 21C78.8 21 81.2 18.6 81.2 15.6C81.2 13.4 79.5 11.8 77.4 11.8C75.8 11.8 74.6 13 74.6 14.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M90 16C90 9.5 95.5 5 102 5C107.5 5 111.5 9 111.5 14C111.5 18 108.5 21 104.5 21C101.2 21 98.8 18.6 98.8 15.6C98.8 13.4 100.5 11.8 102.6 11.8C104.2 11.8 105.4 13 105.4 14.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M64 16H24C19.5 16 16 12.5 16 8C16 5.8 17.8 4 20 4C21.8 4 23.2 5.4 23.2 7.2C23.2 8.5 22.2 9.5 20.9 9.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M116 16H156C160.5 16 164 12.5 164 8C164 5.8 162.2 4 160 4C158.2 4 156.8 5.4 156.8 7.2C156.8 8.5 157.8 9.5 159.1 9.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M90 23L94 27L90 31L86 27L90 23Z" fill="currentColor"/>
    </svg>
    <span class="ornament-line"></span>
  `;

  grid.parentNode.insertBefore(divider, grid);
})();
/* =========================================
   ПІСІРУ ТАЙМЕРІ (МОДАЛЬДЫ ТЕРЕЗЕ ІШІНДЕ)
   ========================================= */
(function initCookingTimer() {
  const modalBody = document.querySelector(".modal-body");
  const stepsBox = document.querySelector(".steps-box");
  if (!modalBody || !stepsBox || document.getElementById("cookingTimerBox")) return;

  const timerBox = document.createElement("div");
  timerBox.id = "cookingTimerBox";
  timerBox.className = "timer-box";
  timerBox.innerHTML = `
    <div class="timer-top">
      <div>
        <h3>Пісіру таймері</h3>
        <p class="timer-hint">Ет қайнату, қамыр тындыру немесе стейк уақытын белгілеңіз</p>
      </div>
      <div class="timer-presets" aria-label="Дайын уақыттар">
        <button type="button" class="preset-btn" data-min="5">5 мин</button>
        <button type="button" class="preset-btn active" data-min="10">10 мин</button>
        <button type="button" class="preset-btn" data-min="20">20 мин</button>
        <button type="button" class="preset-btn" data-min="30">30 мин</button>
      </div>
    </div>

    <div class="timer-display-row">
      <div class="timer-readout" id="timerReadout">10:00</div>
      <div class="timer-controls">
        <button type="button" class="btn-primary btn-sm" id="timerToggleBtn">Бастау</button>
        <button type="button" class="btn-secondary btn-sm" id="timerResetBtn">Қайта бастау</button>
      </div>
    </div>
    <p class="timer-status" id="timerStatus" aria-live="polite">Дайын — уақытты таңдап, «Бастау» басыңыз</p>
  `;

  modalBody.insertBefore(timerBox, stepsBox);

  const readoutEl = document.getElementById("timerReadout");
  const toggleBtn = document.getElementById("timerToggleBtn");
  const resetBtn = document.getElementById("timerResetBtn");
  const statusEl = document.getElementById("timerStatus");
  const presetBtns = timerBox.querySelectorAll(".preset-btn");

  let selectedMinutes = 10;
  let remainingSeconds = selectedMinutes * 60;
  let intervalId = null;

  function formatTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function updateDisplay() {
    readoutEl.textContent = formatTime(remainingSeconds);
    readoutEl.classList.toggle("running", Boolean(intervalId));
  }

  function playAlertBeep() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [587.33, 783.99, 587.33]; // D5, G5, D5
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const startAt = ctx.currentTime + idx * 0.22;
        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.exponentialRampToValueAtTime(0.18, startAt + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + 0.21);
      });
    } catch (_) {
      // Дыбыс шектеулері болса, үнсіз өтеді
    }
  }

  function stopTimer() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    toggleBtn.textContent = "Бастау";
    readoutEl.classList.remove("running");
  }

  function setPresetMinutes(mins) {
    stopTimer();
    selectedMinutes = mins;
    remainingSeconds = mins * 60;
    presetBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.min) === mins);
    });
    statusEl.textContent = `${mins} минутқа орнатылды`;
    updateDisplay();
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setPresetMinutes(Number(btn.dataset.min));
    });
  });

  toggleBtn.addEventListener("click", () => {
    if (intervalId) {
      stopTimer();
      statusEl.textContent = "Таймер кідіртілді";
      return;
    }

    if (remainingSeconds <= 0) {
      remainingSeconds = selectedMinutes * 60;
    }

    toggleBtn.textContent = "Кідірту";
    statusEl.textContent = "Уақыт жүріп жатыр...";
    updateDisplay();

    intervalId = setInterval(() => {
      remainingSeconds -= 1;
      updateDisplay();

      if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        updateDisplay();
        stopTimer();
        statusEl.textContent = "Уақыт аяқталды! Тағамды тексеріңіз.";
        playAlertBeep();
      }
    }, 1000);
  });

  resetBtn.addEventListener("click", () => {
    stopTimer();
    remainingSeconds = selectedMinutes * 60;
    statusEl.textContent = "Таймер бастапқы уақытқа қайтарылды";
    updateDisplay();
  });

  // Модаль жабылғанда немесе жаңа рецепт ашылғанда таймерді тазарту
  const modalEl = document.getElementById("recipeModal");
  const closeBtn = document.getElementById("closeModalBtn");

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      stopTimer();
      setPresetMinutes(10);
      statusEl.textContent = "Дайын — уақытты таңдап, «Бастау» басыңыз";
    });
  }

  if (modalEl) {
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) {
        stopTimer();
        setPresetMinutes(10);
        statusEl.textContent = "Дайын — уақытты таңдап, «Бастау» басыңыз";
      }
    });
  }

  updateDisplay();
})();
/* =========================================
   ДАЙЫНДАУ ҚАДАМДАРЫН БЕЛГІЛЕУ (CHECKABLE STEPS)
   ========================================= */
(function initCheckableSteps() {
  const stepsListEl = document.getElementById("stepsList");
  const modalEl = document.getElementById("recipeModal");
  const closeBtn = document.getElementById("closeModalBtn");
  if (!stepsListEl) return;

  function enhanceSteps() {
    const items = stepsListEl.querySelectorAll("li");
    items.forEach((li) => {
      if (li.dataset.stepEnhanced === "true") return;
      li.dataset.stepEnhanced = "true";
      li.classList.add("step-item");
      li.setAttribute("role", "button");
      li.setAttribute("tabindex", "0");
      li.setAttribute("aria-pressed", "false");

      const text = li.innerHTML;
      li.innerHTML = `
        <span class="step-check" aria-hidden="true">✓</span>
        <span class="step-text">${text}</span>
      `;

      const toggleStep = () => {
        const isDone = li.classList.toggle("completed");
        li.setAttribute("aria-pressed", String(isDone));
      };

      li.addEventListener("click", toggleStep);
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleStep();
        }
      });
    });
  }

  function resetStepsState() {
    stepsListEl.querySelectorAll("li.step-item").forEach((li) => {
      li.classList.remove("completed");
      li.setAttribute("aria-pressed", "false");
    });
  }

  // Жаңа рецепт ашылғанда қадамдарды баптау және тазарту
  const observer = new MutationObserver(() => {
    enhanceSteps();
  });

  observer.observe(stepsListEl, { childList: true });
  enhanceSteps();

  if (closeBtn) {
    closeBtn.addEventListener("click", resetStepsState);
  }
  if (modalEl) {
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) resetStepsState();
    });
  }
})();
/* =========================================
   ЕСЕПТЕЛГЕН ИНГРЕДИЕНТТЕРДІ КӨШІРУ
   ========================================= */
(function initCopyIngredients() {
  const calcHeader = document.querySelector(".calc-header");
  const ingredientsListEl = document.getElementById("ingredientsList");
  const modalTitleEl = document.getElementById("modalTitle");
  const portionInputEl = document.getElementById("portionInput");

  if (!calcHeader || !ingredientsListEl || document.getElementById("copyIngredientsBtn")) {
    return;
  }

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.id = "copyIngredientsBtn";
  copyBtn.className = "btn-secondary btn-sm copy-ing-btn";
  copyBtn.textContent = "Тізімді көшіру";
  calcHeader.appendChild(copyBtn);

  function buildIngredientsText() {
    const title = modalTitleEl ? modalTitleEl.textContent.trim() : "Рецепт";
    const portions = portionInputEl ? portionInputEl.value : "";
    const rows = Array.from(ingredientsListEl.querySelectorAll(".ingredient-row"));

    const lines = rows.map((row) => {
      const spans = row.querySelectorAll("span");
      const name = spans[0] ? spans[0].textContent.trim() : "";
      const amount = spans[1] ? spans[1].textContent.trim() : "";
      return `• ${name} — ${amount}`;
    });

    const header = portions ? `${title} (${portions} порция):` : `${title}:`;
    return [header, ...lines].join("\n");
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  copyBtn.addEventListener("click", async () => {
    const text = buildIngredientsText();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }
      copyBtn.textContent = "Көшірілді ✓";
      copyBtn.classList.add("copied");
      setTimeout(() => {
        copyBtn.textContent = "Тізімді көшіру";
        copyBtn.classList.remove("copied");
      }, 1800);
    } catch (_) {
      fallbackCopy(text);
      copyBtn.textContent = "Көшірілді ✓";
      setTimeout(() => {
        copyBtn.textContent = "Тізімді көшіру";
      }, 1800);
    }
  });
})();
/* =========================================
   ШАЙ ЖӘНЕ СУСЫН ҮЙЛЕСТІРУ КЕҢЕСІ
   ========================================= */
(function initDrinkPairing() {
  const modalBody = document.querySelector(".modal-body");
  const modalTitleEl = document.getElementById("modalTitle");
  const modalEl = document.getElementById("recipeModal");
  if (!modalBody || !modalTitleEl || !modalEl) return;

  const DRINK_PAIRINGS = {
    "Қазақша Бешбармақ": {
      drink: "Сүт қатқан қою үнді/кения шайы немесе салқын шұбат",
      note: "Етті тағамнан кейін ыстық сүтті шай ас қорытуды жеңілдетеді, ал салқын шұбат дәм тепе-теңдігін сақтайды."
    },
    "Үлпілдек Баурсақ": {
      drink: "Бал немесе қаймақ қосылған хош иісті қара шай",
      note: "Жаңа піскен ыстық баурсақпен қою қара шай немесе самаурын шайы ерекше үйлеседі."
    },
    "Дәстүрлі Қуырдақ": {
      drink: "Айран, қымыз немесе лимон қосылған көк шай",
      note: "Қуырылған қанық тағаммен қышқылтым айран немесе қымыз өте жақсы жарасады."
    },
    "Наурыз Көже": {
      drink: "Жылы шөп шайы (жалбыз, киікоты)",
      note: "Көженің өзі құрамында айран/шұбат болғандықтан, соңынан жеңіл киікоты шайын ішкен дұрыс."
    },
    "Жұқа Шелпек": {
      drink: "Кілегейлі ыстық шай немесе сүтті шай",
      note: "Жұмсақ шелпекке қаймақ жағып, қою сүтті шаймен ұсынған жөн."
    },
    "Кеспе Көже (Сорпа)": {
      drink: "Қарақат жапырағы қосылған шай",
      note: "Ыстық сорпадан кейін хош иісті жидек жапырақты шай сергітеді."
    },
    "Жылқы етінен Стейк (Қазақша Гриль)": {
      drink: "Салқын қымыз немесе анар шырыны",
      note: "Грильде піскен жылқы етінің дәмін қышқылтым қымыз немесе табиғи анар шырыны тамаша ашады."
    }
  };

  const DEFAULT_PAIRING = {
    drink: "Сүт қатқан дәстүрлі қара шай",
    note: "Қазақ дастарханының кез келген тағамына хош иісті ыстық шай жарасады."
  };

  let pairingBox = document.getElementById("drinkPairingBox");
  if (!pairingBox) {
    pairingBox = document.createElement("div");
    pairingBox.id = "drinkPairingBox";
    pairingBox.className = "pairing-box";
    pairingBox.innerHTML = `
      <div class="pairing-icon" aria-hidden="true">🫖</div>
      <div class="pairing-content">
        <span class="pairing-label">Дастархан үйлесімі · Шай &amp; Сусын</span>
        <h4 id="pairingDrinkTitle"></h4>
        <p id="pairingDrinkNote"></p>
      </div>
    `;
    modalBody.appendChild(pairingBox);
  }

  function updatePairing() {
    const title = modalTitleEl.textContent.trim();
    const info = DRINK_PAIRINGS[title] || DEFAULT_PAIRING;
    const titleTarget = document.getElementById("pairingDrinkTitle");
    const noteTarget = document.getElementById("pairingDrinkNote");
    if(titleTarget) titleTarget.textContent = info.drink;
    if (noteTarget) noteTarget.textContent = info.note;
  }

  const titleObserver = new MutationObserver(updatePairing);
  titleObserver.observe(modalTitleEl, { childList: true, characterData: true, subtree: true });
  updatePairing();
})();
/* =========================================
   ТАҢДАУЛЫ РЕЦЕПТЕР (LOCALSTORAGE)
   ========================================= */
(function initFavorites() {
  const STORAGE_KEY = "dastarkhan_favorite_recipes_v1";
  const recipesGridEl = document.getElementById("recipesGrid");
  const categoryTabsEl = document.getElementById("categoryTabs");
  if (!recipesGridEl) return;

  let onlyFavorites = false;

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveFavorites(favSet) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favSet)));
    } catch (_) {
      // Жады шектеулі болса үнсіз өтеді
    }
  }

  const favorites = loadFavorites();

  // Санат қатарына «Таңдаулылар» батырмасын қосу
  let favFilterBtn = document.getElementById("favoritesFilterBtn");
  if (categoryTabsEl && !favFilterBtn) {
    favFilterBtn = document.createElement("button");
    favFilterBtn.type = "button";
    favFilterBtn.id = "favoritesFilterBtn";
    favFilterBtn.className = "cat-btn fav-filter-btn";
    categoryTabsEl.appendChild(favFilterBtn);

    favFilterBtn.addEventListener("click", () => {
      onlyFavorites = !onlyFavorites;
      if (onlyFavorites) {
        categoryTabsEl.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
        favFilterBtn.classList.add("active");
      } else {
        favFilterBtn.classList.remove("active");
        const allBtn = categoryTabsEl.querySelector('[data-category="all"]');
        if (allBtn) allBtn.classList.add("active");
      }
      updateFavFilterLabel();
      applyFavoritesFilter();
    });
  }

  function updateFavFilterLabel() {
    if (!favFilterBtn) return;
    favFilterBtn.textContent = `♥ Таңдаулылар (${favorites.size})`;
  }

  // Әр карточкаға «Таңдаулы» батырмасын орнату
  function decorateCards() {
    const cards = recipesGridEl.querySelectorAll(".recipe-card");
    cards.forEach((card, idx) => {
      const openBtn = card.querySelector(".open-recipe-btn");
      const recipeId = openBtn?.dataset.id || `recipe-${idx}`;
      card.dataset.recipeId = recipeId;

      const media = card.querySelector(".card-media");
      if (!media || media.querySelector(".fav-card-btn")) return;

      const favBtn = document.createElement("button");
      favBtn.type = "button";
      favBtn.className = "fav-card-btn";
      favBtn.setAttribute("aria-label", "Таңдаулыға қосу");

      const syncBtnState = () => {
        const active = favorites.has(recipeId);
        favBtn.classList.toggle("active", active);
        favBtn.textContent = active ? "♥" : "♡";
        favBtn.setAttribute("aria-pressed", String(active));
      };

      syncBtnState();

      favBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (favorites.has(recipeId)) {
          favorites.delete(recipeId);
        } else {
          favorites.add(recipeId);
        }
        saveFavorites(favorites);
        syncBtnState();
        updateFavFilterLabel();
        applyFavoritesFilter();
      });

      media.appendChild(favBtn);
    });
  }

  function applyFavoritesFilter() {
    const cards = recipesGridEl.querySelectorAll(".recipe-card");
    const emptyEl = document.getElementById("emptyState");
    const infoEl = document.getElementById("resultsInfo");

    if (!onlyFavorites) {
      cards.forEach((c) => {
        c.style.display = "";
      });
      return;
    }

    let visibleCount = 0;
    cards.forEach((card) => {
      const id = card.dataset.recipeId;
      const show = favorites.has(id);
      card.style.display = show ? "" : "none";
      if (show) visibleCount += 1;
    });if (infoEl) {
      infoEl.textContent = `Таңдаулы рецептер: ${visibleCount}`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle("hidden", visibleCount > 0);
    }
  }

  // Басқа сүзгі/іздеу басқанда «Таңдаулылар» режимін өшіру
  if (categoryTabsEl) {
    categoryTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-btn");
      if (btn && btn.id !== "favoritesFilterBtn" && onlyFavorites) {
        onlyFavorites = false;
        if (favFilterBtn) favFilterBtn.classList.remove("active");
        setTimeout(() => {
          decorateCards();
          applyFavoritesFilter();
        }, 0);
      }
    });
  }

  const searchInput = document.getElementById("ingredientSearch");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (onlyFavorites) {
        onlyFavorites = false;
        if (favFilterBtn) favFilterBtn.classList.remove("active");
        const allBtn = categoryTabsEl?.querySelector('[data-category="all"]');
        if (allBtn) allBtn.classList.add("active");
      }
      setTimeout(() => {
        decorateCards();
      }, 0);
    });
  }

  const observer = new MutationObserver(() => {
    decorateCards();
    if (onlyFavorites) applyFavoritesFilter();
  });
  observer.observe(recipesGridEl, { childList: true });

  updateFavFilterLabel();
  decorateCards();
})();
/* =========================================
   АКЦЕНТ ТҮС ТАҢДАУ (ACCENT COLOR SWITCHER)
   ========================================= */
(function initAccentSwitcher() {
  const STORAGE_KEY = "dastarkhan_accent_theme_v1";
  const ACCENTS = [
    { id: "terracotta", label: "Терракота", color: "#b84a27" },
    { id: "caspian", label: "Каспий көгі", color: "#1b6ca8" },
    { id: "emerald", label: "Дала жасылы", color: "#247a57" },
    { id: "pomegranate", label: "Нар қызыл", color: "#a62639" }
  ];

  const navActions = document.querySelector(".nav-actions");
  if (!navActions || document.getElementById("accentSwitcher")) return;

  function loadAccent() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "terracotta";
    } catch (_) {
      return "terracotta";
    }
  }

  function saveAccent(accentId) {
    try {
      localStorage.setItem(STORAGE_KEY, accentId);
    } catch (_) {
      // Жады шектеулі болса үнсіз өтеді
    }
  }

  let currentAccent = loadAccent();

  const switcher = document.createElement("div");
  switcher.id = "accentSwitcher";
  switcher.className = "accent-switcher";
  switcher.setAttribute("role", "group");
  switcher.setAttribute("aria-label", "Акцент түсті таңдау");

  ACCENTS.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "accent-dot-btn";
    btn.dataset.accent = item.id;
    btn.title = item.label;
    btn.setAttribute("aria-label", item.label);
    btn.style.setProperty("--swatch-color", item.color);

    btn.addEventListener("click", () => {
      applyAccent(item.id);
    });

    switcher.appendChild(btn);
  });

  navActions.insertBefore(switcher, navActions.firstChild);

  function applyAccent(accentId) {
    const valid = ACCENTS.some((a) => a.id === accentId) ? accentId : "terracotta";
    currentAccent = valid;

    ACCENTS.forEach((a) => {
      document.body.classList.remove(`accent-${a.id}`);
    });

    if (valid !== "terracotta") {
      document.body.classList.add(`accent-${valid}`);
    }

    switcher.querySelectorAll(".accent-dot-btn").forEach((btn) => {
      const isActive = btn.dataset.accent === valid;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    saveAccent(valid);
  }

  applyAccent(currentAccent);
})();
/* =========================================
   ПІКІРЛЕР / ОТЗЫВТАР (LOCALSTORAGE)
   ========================================= */
(function initReviews() {
  const STORAGE_KEY = "dastarkhan_reviews_v1";
  const formEl = document.getElementById("reviewForm");
  const listEl = document.getElementById("reviewsList");
  const countEl = document.getElementById("reviewsCountText");
  const nameInput = document.getElementById("reviewerName");
  const dishSelect = document.getElementById("reviewDish");
  const textInput = document.getElementById("reviewText");
  const ratingPicker = document.getElementById("ratingPicker");

  if (!formEl || !listEl) return;

  const DEFAULT_REVIEWS = [
    {
      id: "seed-1",
      author: "Мәдина",
      dish: "Қазақша Бешбармақ",
      rating: 5,
      comment: "Қонақ көп келгенде порция калькуляторы өте қатты көмектеседі, мөлшері дәл шықты.",
      date: "2 күн бұрын",
      isSeed: true
    },
    {
      id: "seed-2",
      author: "Әлихан",
      dish: "Үлпілдек Баурсақ",
      rating: 5,
      comment: "Рецепт бойынша жасап көрдім — баурсақ үлпілдек әрі дәмді болды. Таймері де ыңғайлы.",
      date: "5 күн бұрын",
      isSeed: true
    }
  ];

  let selectedRating = 5;

  function loadReviews() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [...DEFAULT_REVIEWS];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...DEFAULT_REVIEWS];
    } catch (_) {
      return [...DEFAULT_REVIEWS];
    }
  }

  function saveReviews(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {
      // Жады шектеулі болса үнсіз өтеді
    }
  }

  let reviews = loadReviews();

  function syncStars(val) {
    selectedRating = val;
    if (!ratingPicker) return;
    ratingPicker.querySelectorAll(".star-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.rating) <= val);
    });
  }

  if (ratingPicker) {
    ratingPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".star-btn");
      if (!btn) return;
      syncStars(Number(btn.dataset.rating));
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderReviews() {
    if (countEl) {
      countEl.textContent = `Барлығы ${reviews.length} пікір`;
    }

    if (reviews.length === 0) {
      listEl.innerHTML = `
        <div class="review-card">
          <p class="review-comment">Әзірге пікір жоқ — бірінші болып өз ойыңызды жазыңыз!</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = reviews
      .map((item) => {
        const stars = "★".repeat(item.rating) + "☆".repeat(5 - item.rating);
        return `
          <article class="review-card" data-id="${escapeHtml(item.id)}">
            <div class="review-card-top">
              <div class="reviewer-meta">
                <strong>${escapeHtml(item.author)}</strong>
                <span>${escapeHtml(item.date || "Жақында")}</span>
                <span class="review-dish-tag">${escapeHtml(item.dish)}</span>
              </div>
              <div class="review-stars" aria-label="${item.rating} жұлдыз">${stars}</div>
            </div>
            <p class="review-comment">${escapeHtml(item.comment)}</p>
            ${
              !item.isSeed
                ? `<button type="button" class="review-delete-btn" data-delete="${escapeHtml(item.id)}">Өшіру</button>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = nameInput.value.trim();
    const comment = textInput.value.trim();
    const dish = dishSelect ? dishSelect.value : "Жалпы дастархан";

    if (!author || !comment) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      author,
      dish,
      rating: selectedRating,
      comment,
      date: "Бүгін",
      isSeed: false
    };

    reviews = [newReview, ...reviews];
    saveReviews(reviews);
    renderReviews();

    formEl.reset();
    syncStars(5);
  });

  listEl.addEventListener("click", (e) => {
    const delBtn = e.target.closest(".review-delete-btn");
    if (!delBtn) return;
    const id = delBtn.dataset.delete;
    reviews = reviews.filter((r) => r.id !== id);
    saveReviews(reviews);
    renderReviews();
  });

  syncStars(5);
  renderReviews();
})();