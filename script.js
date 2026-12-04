const translations = {
  fr: {
    hero: "L'art de savourer chaque instant.",
    discover: "Découvrir le menu",
    menu: "Notre Menu",
    search: "Rechercher...",
    all: "Tout",
    breakfast: "Petit-déjeuner",
    pastry: "Pâtisserie",
    main: "Plats",
    dessert: "Desserts",
    drinks: "Boissons",
    empty: "Aucun résultat trouvé.",
    collection: "LA COLLECTION GOURMANDE",
    philosophy: "NOTRE PHILOSOPHIE",
    philosophyTitle: "Le goût de l'élégance.",
    philosophyText: "Chaque création raconte une histoire, chaque saveur devient un souvenir.",
    top: "Retour en haut"
  },

  en: {
    hero: "The art of savouring every moment.",
    discover: "Discover the menu",
    menu: "Our Menu",
    search: "Search the menu...",
    all: "All",
    breakfast: "Breakfast",
    pastry: "Pastries",
    main: "Main courses",
    dessert: "Desserts",
    drinks: "Drinks",
    empty: "No results found.",
    collection: "THE GOURMET SELECTION",
    philosophy: "OUR PHILOSOPHY",
    philosophyTitle: "The taste of elegance.",
    philosophyText: "Every creation tells a story, every flavour becomes a memory.",
    top: "Back to top"
  },

  hy: {
    hero: "Յուրաքանչյուր պահը վայելելու արվեստը։",
    discover: "Բացահայտել մենյուն",
    menu: "Մեր մենյուն",
    search: "Որոնել...",
    all: "Բոլորը",
    breakfast: "Նախաճաշ",
    pastry: "Թխվածքներ",
    main: "Հիմնական ուտեստներ",
    dessert: "Աղանդեր",
    drinks: "Ըմպելիքներ",
    empty: "Արդյունքներ չեն գտնվել։",
    collection: "ՀԱՄԵՂՈՒԹՅՈՒՆՆԵՐԻ ԸՆՏՐԱՆԻ",
    philosophy: "ՄԵՐ ՓԻԼԻՍՈՓԱՅՈՒԹՅՈՒՆԸ",
    philosophyTitle: "Նրբագեղության համը։",
    philosophyText: "Յուրաքանչյուր ստեղծագործություն պատմություն է պատմում, յուրաքանչյուր համ դառնում է հիշողություն։",
    top: "Վերադառնալ վերև"
  }
};

const menuItems = [
  {
    category: "breakfast",
    price: 12,
    image: "photo-1525351484163-7529414344d8",
    name: {
      fr: "Toast à l'avocat",
      en: "Avocado Toast",
      hy: "Ավոկադոյով տոստ"
    },
    description: {
      fr: "Pain artisanal, avocat frais et œuf.",
      en: "Artisan bread, fresh avocado and egg.",
      hy: "Արհեստական հավելումներից զերծ հաց, թարմ ավոկադո և ձու։"
    }
  },
  {
    category: "breakfast",
    price: 10,
    image: "photo-1528207776546-365bb710ee93",
    name: {
      fr: "Pancakes Maison",
      en: "House Pancakes",
      hy: "Ֆիրմային փանքեյքներ"
    },
    description: {
      fr: "Pancakes moelleux et fruits frais.",
      en: "Fluffy pancakes with fresh fruit.",
      hy: "Փափուկ փանքեյքներ՝ թարմ մրգերով։"
    }
  },
  {
    category: "pastry",
    price: 4.5,
    image: "photo-1555507036-ab1f4038808a",
    name: {
      fr: "Croissant au beurre",
      en: "Butter Croissant",
      hy: "Կարագով կրուասան"
    },
    description: {
      fr: "Feuilletage délicat et beurre gourmand.",
      en: "Delicate buttery layers.",
      hy: "Նուրբ շերտավոր խմոր՝ կարագով։"
    }
  },
  {
    category: "pastry",
    price: 6,
    image: "photo-1558326567-98ae2405596b",
    name: {
      fr: "Macarons Parisiens",
      en: "Parisian Macarons",
      hy: "Փարիզյան մակարոններ"
    },
    description: {
      fr: "Une sélection de saveurs raffinées.",
      en: "A selection of refined flavours.",
      hy: "Նրբաճաշակ համերի ընտրանի։"
    }
  },
  {
    category: "main",
    price: 18,
    image: "photo-1473093295043-cdd812d0e601",
    name: {
      fr: "Pâtes au pesto",
      en: "Pesto Pasta",
      hy: "Պեստոյով պաստա"
    },
    description: {
      fr: "Pâtes, basilic et parmesan.",
      en: "Pasta, basil and parmesan.",
      hy: "Պաստա, ռեհան և պարմեզան։"
    }
  },
  {
    category: "main",
    price: 15,
    image: "photo-1512621776951-a57141f2eefd",
    name: {
      fr: "Salade du Jardin",
      en: "Garden Salad",
      hy: "Թարմ բանջարեղենով աղցան"
    },
    description: {
      fr: "Légumes frais et vinaigrette maison.",
      en: "Fresh vegetables and house dressing.",
      hy: "Թարմ բանջարեղեն և ֆիրմային սոուս։"
    }
  },
  {
    category: "dessert",
    price: 9,
    image: "photo-1578985545062-69928b1d9587",
    name: {
      fr: "Délice au chocolat",
      en: "Chocolate Delight",
      hy: "Շոկոլադե աղանդեր"
    },
    description: {
      fr: "Un dessert intense et délicat.",
      en: "A rich and delicate dessert.",
      hy: "Հագեցած և նուրբ շոկոլադե համ։"
    }
  },
  {
    category: "dessert",
    price: 8,
    image: "photo-1565958011703-44f9829ba187",
    name: {
      fr: "Gâteau aux fruits",
      en: "Fruit Cake",
      hy: "Մրգային տորթ"
    },
    description: {
      fr: "Gâteau délicat aux fruits frais.",
      en: "Delicate cake with fresh fruit.",
      hy: "Նուրբ տորթ՝ թարմ մրգերով։"
    }
  },
  {
    category: "drinks",
    price: 5,
    image: "photo-1509042239860-f550ce710b93",
    name: {
      fr: "Cappuccino",
      en: "Cappuccino",
      hy: "Կապուչինո"
    },
    description: {
      fr: "Espresso et mousse de lait.",
      en: "Espresso with silky milk foam.",
      hy: "Էսպրեսո՝ նուրբ կաթնային փրփուրով։"
    }
  },
  {
    category: "drinks",
    price: 4,
    image: "photo-1514432324607-a09d9b4aefdd",
    name: {
      fr: "Espresso",
      en: "Espresso",
      hy: "Էսպրեսո"
    },
    description: {
      fr: "Un café intense et aromatique.",
      en: "Rich and aromatic coffee.",
      hy: "Հագեցած և բուրավետ սուրճ։"
    }
  }
];

let currentLanguage = "fr";
let currentCategory = "all";

try {
  const saved = localStorage.getItem("maison-language");
  if (translations[saved]) currentLanguage = saved;
} catch (error) {}

const menuGrid = document.getElementById("menu-grid");
const searchInput = document.getElementById("menu-search");
const backToTop = document.getElementById("back-to-top");

const languageButtons = document.querySelectorAll("[data-lang]");
const categoryButtons = document.querySelectorAll("[data-category]");

function normalizeText(text) {
  return text.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function renderMenu() {
  const query = normalizeText(searchInput.value.trim());

  const filtered = menuItems.filter(item => {
    const categoryMatch =
      currentCategory === "all" ||
      item.category === currentCategory;

    const searchable = normalizeText(
      Object.values(item.name).join(" ") + " " +
      Object.values(item.description).join(" ")
    );

    return categoryMatch && searchable.includes(query);
  });

  menuGrid.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = translations[currentLanguage].empty;
    menuGrid.appendChild(empty);
    return;
  }

  filtered.forEach((item, index) => {
    const card = document.createElement("article");

    card.className = "menu-card";
    card.style.animationDelay = `${index * 0.05}s`;

    const price = new Intl.NumberFormat(
      currentLanguage === "hy" ? "hy-AM" :
      currentLanguage === "fr" ? "fr-FR" : "en-GB",
      {
        style: "currency",
        currency: "EUR"
      }
    ).format(item.price);

    card.innerHTML = `
      <img
        src="https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=700&q=85"
        alt="${item.name[currentLanguage]}"
        loading="lazy"
      >
      <div class="card-content">
        <h3>${item.name[currentLanguage]}</h3>
        <p>${item.description[currentLanguage]}</p>
        <span class="price">${price}</span>
      </div>
    `;

    const img = card.querySelector("img");

    img.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.style.cssText =
        "aspect-ratio:4/3;background:#18372D;color:#C5A572;display:grid;place-items:center;font-size:32px;";
      fallback.textContent = "✦";
      img.replaceWith(fallback);
    });

    menuGrid.appendChild(card);
  });
}

function changeLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;

  document.documentElement.lang = language;

  try {
    localStorage.setItem("maison-language", language);
  } catch (error) {}

  const t = translations[language];

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (t[key]) element.textContent = t[key];
  });

  languageButtons.forEach(button => {
    const active = button.dataset.lang === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });

  categoryButtons.forEach(button => {
    button.textContent = t[button.dataset.category];
  });

  searchInput.placeholder = t.search;
  searchInput.setAttribute("aria-label", t.search);

  document.querySelector(".section-heading span").textContent =
    t.collection;

  document.querySelector(".philosophy span").textContent =
    t.philosophy;

  document.querySelector(".philosophy h2").textContent =
    t.philosophyTitle;

  document.querySelector(".philosophy p").textContent =
    t.philosophyText;

  backToTop.setAttribute("aria-label", t.top);

  renderMenu();
}

languageButtons.forEach(button => {
  button.addEventListener("click", () => {
    changeLanguage(button.dataset.lang);
  });
});

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    categoryButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", active);
    });

    renderMenu();
  });
});

searchInput.addEventListener("input", renderMenu);

window.addEventListener("scroll", () => {
  backToTop.classList.toggle(
    "visible",
    window.scrollY > 400
  );
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

changeLanguage(currentLanguage);
/* MAISON ECLAT — Interactive Dish Experience */

(() => {

const details = [
  {
    kcal: 420, weight: "220 g", time: 12,
    protein: 14, fat: 24, carbs: 37,
    ingredients: [
      "Pain artisanal, avocat, œuf, citron, huile d'olive.",
      "Artisan bread, avocado, egg, lemon, olive oil.",
      "Հաց, ավոկադո, ձու, կիտրոն, ձիթապտղի յուղ։"
    ],
    allergens: [
      "Gluten, œufs",
      "Gluten, eggs",
      "Գլյուտեն, ձու"
    ],
    pairing: 8
  },
  {
    kcal: 380, weight: "180 g", time: 15,
    protein: 9, fat: 12, carbs: 59,
    ingredients: [
      "Farine, lait, œufs, beurre, sucre, fruits frais.",
      "Flour, milk, eggs, butter, sugar, fresh fruit.",
      "Ալյուր, կաթ, ձու, կարագ, շաքար, թարմ մրգեր։"
    ],
    allergens: [
      "Gluten, lait, œufs",
      "Gluten, milk, eggs",
      "Գլյուտեն, կաթ, ձու"
    ],
    pairing: 8
  },
  {
    kcal: 320, weight: "80 g", time: 5,
    protein: 6, fat: 17, carbs: 36,
    ingredients: [
      "Farine de blé, beurre, lait, sucre, levure, sel.",
      "Wheat flour, butter, milk, sugar, yeast, salt.",
      "Ցորենի ալյուր, կարագ, կաթ, շաքար, խմորիչ, աղ։"
    ],
    allergens: [
      "Gluten, lait",
      "Gluten, milk",
      "Գլյուտեն, կաթ"
    ],
    pairing: 8
  },
  {
    kcal: 240, weight: "60 g", time: 5,
    protein: 4, fat: 12, carbs: 29,
    ingredients: [
      "Amandes, blancs d'œufs, sucre, crème.",
      "Almonds, egg whites, sugar, cream.",
      "Նուշ, ձվի սպիտակուց, շաքար, սերուցք։"
    ],
    allergens: [
      "Amandes, œufs, lait",
      "Almonds, eggs, milk",
      "Նուշ, ձու, կաթ"
    ],
    pairing: 9
  },
  {
    kcal: 580, weight: "300 g", time: 20,
    protein: 19, fat: 28, carbs: 63,
    ingredients: [
      "Pâtes, basilic, parmesan, pignons, ail, huile d'olive.",
      "Pasta, basil, parmesan, pine nuts, garlic, olive oil.",
      "Պաստա, ռեհան, պարմեզան, սոճու ընկույզ, սխտոր, ձիթապտղի յուղ։"
    ],
    allergens: [
      "Gluten, lait, pignons",
      "Gluten, milk, pine nuts",
      "Գլյուտեն, կաթ, սոճու ընկույզ"
    ],
    pairing: 5
  },
  {
    kcal: 210, weight: "200 g", time: 10,
    protein: 4, fat: 14, carbs: 17,
    ingredients: [
      "Laitue, tomates, concombre, carottes, citron, huile d'olive.",
      "Lettuce, tomatoes, cucumber, carrots, lemon, olive oil.",
      "Հազար, լոլիկ, վարունգ, գազար, կիտրոն, ձիթապտղի յուղ։"
    ],
    allergens: [
      "À confirmer",
      "To be confirmed",
      "Ենթակա է ճշտման"
    ],
    pairing: 4
  },
  {
    kcal: 450, weight: "130 g", time: 8,
    protein: 6, fat: 26, carbs: 48,
    ingredients: [
      "Chocolat noir, beurre, farine, œufs, sucre, crème.",
      "Dark chocolate, butter, flour, eggs, sugar, cream.",
      "Սև շոկոլադ, կարագ, ալյուր, ձու, շաքար, սերուցք։"
    ],
    allergens: [
      "Gluten, œufs, lait",
      "Gluten, eggs, milk",
      "Գլյուտեն, ձու, կաթ"
    ],
    pairing: 9
  },
  {
    kcal: 340, weight: "120 g", time: 5,
    protein: 5, fat: 16, carbs: 44,
    ingredients: [
      "Farine, œufs, beurre, crème, sucre, fruits frais.",
      "Flour, eggs, butter, cream, sugar, fresh fruit.",
      "Ալյուր, ձու, կարագ, սերուցք, շաքար, թարմ մրգեր։"
    ],
    allergens: [
      "Gluten, œufs, lait",
      "Gluten, eggs, milk",
      "Գլյուտեն, ձու, կաթ"
    ],
    pairing: 8
  },
  {
    kcal: 120, weight: "200 ml", time: 5,
    protein: 6, fat: 6, carbs: 10,
    ingredients: [
      "Espresso, lait entier, mousse de lait.",
      "Espresso, whole milk, milk foam.",
      "Էսպրեսո, անարատ կաթ, կաթնային փրփուր։"
    ],
    allergens: ["Lait", "Milk", "Կաթ"],
    pairing: 2
  },
  {
    kcal: 3, weight: "30 ml", time: 3,
    protein: 0, fat: 0, carbs: 0,
    ingredients: [
      "Café fraîchement moulu, eau.",
      "Freshly ground coffee, water.",
      "Թարմ աղացած սուրճ, ջուր։"
    ],
    allergens: [
      "À confirmer",
      "To be confirmed",
      "Ենթակա է ճշտման"
    ],
    pairing: 3
  }
];

const labels = {
  fr: {
    view: "Voir les détails",
    calories: "Calories",
    portion: "Portion",
    time: "Service",
    ingredients: "Ingrédients",
    nutrition: "Valeurs nutritionnelles",
    protein: "Protéines",
    fat: "Lipides",
    carbs: "Glucides",
    allergens: "Allergènes",
    pairing: "Suggestion du chef",
    save: "Ajouter aux favoris",
    saved: "Ajouté aux favoris",
    close: "Fermer",
    note: "Données indicatives. Allergènes à confirmer."
  },
  en: {
    view: "View details",
    calories: "Calories",
    portion: "Portion",
    time: "Service",
    ingredients: "Ingredients",
    nutrition: "Nutritional values",
    protein: "Protein",
    fat: "Fat",
    carbs: "Carbs",
    allergens: "Allergens",
    pairing: "Chef's recommendation",
    save: "Add to favorites",
    saved: "Added to favorites",
    close: "Close",
    note: "Illustrative values. Allergens require confirmation."
  },
  hy: {
    view: "Դիտել մանրամասները",
    calories: "Կալորիականություն",
    portion: "Չափաբաժին",
    time: "Մատուցում",
    ingredients: "Բաղադրություն",
    nutrition: "Սննդային արժեք",
    protein: "Սպիտակուց",
    fat: "Ճարպ",
    carbs: "Ածխաջուր",
    allergens: "Ալերգեններ",
    pairing: "Շեֆ-խոհարարի առաջարկը",
    save: "Ավելացնել նախընտրածներին",
    saved: "Ավելացված է նախընտրածներին",
    close: "Փակել",
    note: "Օրինակային տվյալներ։ Ալերգենները ենթակա են ճշտման։"
  }
};

let favorites = [];

try {
  const stored = JSON.parse(
    localStorage.getItem("maison-favorites") || "[]"
  );
  if (Array.isArray(stored)) favorites = stored;
} catch (e) {}

const dialog = document.createElement("dialog");
dialog.className = "me-dish-dialog";
dialog.setAttribute("aria-labelledby", "me-dish-title");
document.body.appendChild(dialog);

let activeIndex = null;
let previousFocus = null;
let previousOverflow = "";

function openDish(index) {

  const item = menuItems[index];
  const info = details[index];

  if (!item || !info) return;

  activeIndex = index;

  const lang = currentLanguage;
  const l = labels[lang];
  const n = {fr: 0, en: 1, hy: 2}[lang];

  const price = new Intl.NumberFormat(
    lang === "hy" ? "hy-AM" :
    lang === "fr" ? "fr-FR" : "en-GB",
    {style: "currency", currency: "EUR"}
  ).format(item.price);

  dialog.innerHTML = `
    <div class="me-dish-photo">
      <img
        src="https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1000&q=85"
        alt="${item.name[lang]}"
      >
      <button class="me-dish-close"
        aria-label="${l.close}">×</button>
    </div>

    <div class="me-dish-body">

      <div class="me-dish-brand">
        MAISON ÉCLAT
      </div>

      <h2 id="me-dish-title">
        ${item.name[lang]}
      </h2>

      <div class="me-dish-price">
        ${price}
      </div>

      <p>${item.description[lang]}</p>

      <div class="me-dish-stats">
        <div>
          <strong>${info.kcal} kcal</strong>
          <small>${l.calories}</small>
        </div>
        <div>
          <strong>${info.weight}</strong>
          <small>${l.portion}</small>
        </div>
        <div>
          <strong>${info.time} min</strong>
          <small>${l.time}</small>
        </div>
      </div>

      <section class="me-dish-section">
        <h3>${l.ingredients}</h3>
        <p>${info.ingredients[n]}</p>
      </section>

      <section class="me-dish-section">
        <h3>${l.nutrition}</h3>

        <div class="me-dish-stats">
          <div>
            <strong>${info.protein} g</strong>
            <small>${l.protein}</small>
          </div>
          <div>
            <strong>${info.fat} g</strong>
            <small>${l.fat}</small>
          </div>
          <div>
            <strong>${info.carbs} g</strong>
            <small>${l.carbs}</small>
          </div>
        </div>
      </section>

      <section class="me-dish-allergens">
        <h3>⚠ ${l.allergens}</h3>
        <p>${info.allergens[n]}</p>
      </section>

      <section class="me-dish-pairing">
        <h3>✦ ${l.pairing}</h3>
        <button class="me-pairing-link">
          ${menuItems[info.pairing].name[lang]} →
        </button>
      </section>

      <button class="me-dish-favorite"
        aria-pressed="${favorites.includes(index)}">
        ${favorites.includes(index)
          ? "♥ " + l.saved
          : "♡ " + l.save}
      </button>

      <p class="me-dish-note">${l.note}</p>

    </div>
  `;

  dialog.querySelector(".me-dish-close")
    .addEventListener("click", () => dialog.close());

  dialog.querySelector(".me-pairing-link")
    .addEventListener("click", () => {
      openDish(info.pairing);
    });

  dialog.querySelector(".me-dish-favorite")
    .addEventListener("click", function () {

      if (favorites.includes(index)) {
        favorites = favorites.filter(i => i !== index);
      } else {
        favorites.push(index);
      }

      try {
        localStorage.setItem(
          "maison-favorites",
          JSON.stringify(favorites)
        );
      } catch (e) {}

      const saved = favorites.includes(index);

      this.textContent = saved
        ? "♥ " + l.saved
        : "♡ " + l.save;

      this.setAttribute("aria-pressed", saved);
      enhanceCards();
    });

  if (!dialog.open) {
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }

  dialog.scrollTop = 0;
  dialog.querySelector(".me-dish-close").focus({
    preventScroll: true
  });
}

dialog.addEventListener("close", () => {
  document.body.style.overflow = previousOverflow;
  activeIndex = null;

  if (previousFocus && previousFocus.isConnected) {
    previousFocus.focus({preventScroll: true});
  }
});

dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();

    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      dialog.close();
    }
  }
});

function enhanceCards() {

  document.querySelectorAll(".menu-card")
    .forEach(card => {

      const title = card.querySelector("h3");
      if (!title) return;

      const index = menuItems.findIndex(item =>
        Object.values(item.name).includes(
          title.textContent.trim()
        )
      );

      if (index < 0) return;

      let button = card.querySelector(".me-view-details");

      if (!button) {

        button = document.createElement("button");
        button.type = "button";
        button.className = "me-view-details";

        const content = card.querySelector(".card-content");

        (content || card).appendChild(button);

        card.addEventListener("click", event => {
          if (event.target.closest("a")) return;
          openDish(index);
        });

        card.style.cursor = "pointer";
      }

      button.textContent =
        (favorites.includes(index) ? "♥ " : "") +
        labels[currentLanguage].view + " →";

      button.setAttribute(
        "aria-label",
        labels[currentLanguage].view + ": " +
        menuItems[index].name[currentLanguage]
      );

    });
}

const observer = new MutationObserver(enhanceCards);

observer.observe(menuGrid, {
  childList: true
});

enhanceCards();
/* MAISON ECLAT — MY ORDER */

const orderLabels = {
  fr: {
    title: "Ma commande",
    add: "Ajouter à ma commande",
    added: "Ajouté ✓",
    total: "Total",
    nutrition: "Valeurs nutritionnelles totales",
    empty: "Votre commande est vide.",
    clear: "Vider la commande",
    close: "Fermer",
    note: "Commande indicative, non transmise au restaurant."
  },
  en: {
    title: "My Order",
    add: "Add to Order",
    added: "Added ✓",
    total: "Total",
    nutrition: "Total Nutrition",
    empty: "Your order is empty.",
    clear: "Clear Order",
    close: "Close",
    note: "Personal order list. Not sent to the restaurant."
  },
  hy: {
    title: "Իմ պատվերը",
    add: "Ավելացնել պատվերին",
    added: "Ավելացված է ✓",
    total: "Ընդհանուր արժեք",
    nutrition: "Ընդհանուր սննդային արժեք",
    empty: "Ձեր պատվերը դատարկ է։",
    clear: "Մաքրել պատվերը",
    close: "Փակել",
    note: "Անձնական պատվերի ցանկ։ Չի ուղարկվում ռեստորան։"
  }
};

let myOrder = {};

try {
  const storedOrder = JSON.parse(
    localStorage.getItem("maison-order") || "{}"
  );

  Object.entries(storedOrder || {}).forEach(([id, qty]) => {
    if (
      menuItems[id] &&
      details[id] &&
      Number.isInteger(qty) &&
      qty > 0
    ) {
      myOrder[id] = Math.min(qty, 99);
    }
  });
} catch (e) {}

const orderButton = document.createElement("button");

orderButton.type = "button";
orderButton.className = "me-order-floating";

document.body.appendChild(orderButton);

const orderDialog = document.createElement("dialog");

orderDialog.className = "me-order-dialog";
orderDialog.setAttribute(
  "aria-labelledby",
  "me-order-title"
);

document.body.appendChild(orderDialog);

let orderOverflow = "";
let orderFocus = null;

function orderMoney(value) {
  return new Intl.NumberFormat(
    currentLanguage === "hy" ? "hy-AM" :
    currentLanguage === "fr" ? "fr-FR" : "en-GB",
    {
      style: "currency",
      currency: "EUR"
    }
  ).format(value);
}

function updateOrderButton() {

  const count = Object.values(myOrder)
    .reduce((sum, qty) => sum + qty, 0);

  const l = orderLabels[currentLanguage];

  orderButton.innerHTML = `
    <span>🛍</span>
    <span>${l.title}</span>
    <strong>${count}</strong>
  `;
}

function saveOrder() {

  try {
    localStorage.setItem(
      "maison-order",
      JSON.stringify(myOrder)
    );
  } catch (e) {}

  updateOrderButton();
}

function changeOrderQuantity(index, amount) {

  const qty = Math.min(
    99,
    (myOrder[index] || 0) + amount
  );

  if (qty <= 0) {
    delete myOrder[index];
  } else {
    myOrder[index] = qty;
  }

  saveOrder();

  if (orderDialog.open) {
    renderOrder();
  }
}

function addOrderButtonToDish() {

  if (activeIndex === null) return;

  const body = dialog.querySelector(
    ".me-dish-body"
  );

  if (!body) return;

  if (body.querySelector(".me-add-order")) return;

  const index = activeIndex;
  const l = orderLabels[currentLanguage];

  const button = document.createElement("button");

  button.type = "button";
  button.className = "me-add-order";

  button.textContent = "+ " + l.add;

  button.addEventListener("click", () => {

    changeOrderQuantity(index, 1);

    button.textContent = l.added;

    setTimeout(() => {
      button.textContent = "+ " + l.add;
    }, 1000);

  });

  const favorite = body.querySelector(
    ".me-dish-favorite"
  );

  body.insertBefore(button, favorite);
}

const orderDishObserver = new MutationObserver(
  addOrderButtonToDish
);

orderDishObserver.observe(dialog, {
  childList: true
});

function renderOrder() {

  const lang = currentLanguage;
  const l = orderLabels[lang];
  const nutritionLabels = labels[lang];

  let total = 0;
  let kcal = 0;
  let protein = 0;
  let fat = 0;
  let carbs = 0;

  const rows = Object.entries(myOrder)
    .map(([index, qty]) => {

      const item = menuItems[index];
      const info = details[index];

      if (!item || !info) return "";

      total += Number(item.price) * qty;
      kcal += info.kcal * qty;
      protein += info.protein * qty;
      fat += info.fat * qty;
      carbs += info.carbs * qty;

      return `
        <div class="me-order-item">

          <img
            src="https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=240&q=80"
            alt="${item.name[lang]}"
          >

          <div class="me-order-info">

            <h3>${item.name[lang]}</h3>

            <p>${orderMoney(item.price * qty)}</p>

            <small>${info.kcal * qty} kcal</small>

            <div class="me-order-quantity">

              <button
                data-index="${index}"
                data-amount="-1"
                aria-label="− ${item.name[lang]}"
              >−</button>

              <strong>${qty}</strong>

              <button
                data-index="${index}"
                data-amount="1"
                aria-label="+ ${item.name[lang]}"
              >+</button>

            </div>

          </div>

        </div>
      `;

    }).join("");

  orderDialog.innerHTML = `

    <div class="me-order-header">

      <button
        class="me-order-close"
        aria-label="${l.close}"
      >×</button>

      <small>MAISON ÉCLAT</small>

      <h2 id="me-order-title">${l.title}</h2>

    </div>

    <div class="me-order-body">

      ${rows || `
        <p class="me-order-empty">${l.empty}</p>
      `}

      <div class="me-order-total">

        <span>${l.total}</span>

        <strong>${orderMoney(total)}</strong>

      </div>

      <div class="me-order-nutrition">

        <h3>${l.nutrition}</h3>

        <div class="me-order-calories">
          ${kcal} kcal
        </div>

        <div class="me-order-macros">

          <div>
            <strong>${protein} g</strong>
            <small>${nutritionLabels.protein}</small>
          </div>

          <div>
            <strong>${fat} g</strong>
            <small>${nutritionLabels.fat}</small>
          </div>

          <div>
            <strong>${carbs} g</strong>
            <small>${nutritionLabels.carbs}</small>
          </div>

        </div>

      </div>

      <button class="me-order-clear">
        ${l.clear}
      </button>

      <p class="me-order-note">
        ${l.note}<br>
        ${nutritionLabels.note}
      </p>

    </div>

  `;
}

orderDialog.addEventListener("click", event => {

  const button = event.target.closest("button");

  if (!button) return;

  if (button.matches(".me-order-close")) {
    orderDialog.close();
    return;
  }

  if (button.matches(".me-order-clear")) {

    myOrder = {};
    saveOrder();
    renderOrder();
    return;
  }

  if (button.hasAttribute("data-index")) {

    changeOrderQuantity(
      Number(button.dataset.index),
      Number(button.dataset.amount)
    );

  }

});

orderButton.addEventListener("click", () => {

  renderOrder();

  orderFocus = document.activeElement;
  orderOverflow = document.body.style.overflow;

  orderDialog.showModal();

  document.body.style.overflow = "hidden";

});

orderDialog.addEventListener("close", () => {

  document.body.style.overflow = orderOverflow;

  if (orderFocus && orderFocus.isConnected) {
    orderFocus.focus({preventScroll: true});
  }

});

const orderLanguageObserver = new MutationObserver(
  updateOrderButton
);

orderLanguageObserver.observe(
  document.documentElement,
  {
    attributes: true,
    attributeFilter: ["lang"]
  }
);

document.querySelectorAll("[data-lang]")
  .forEach(button => {

    button.addEventListener("click", () => {
      setTimeout(updateOrderButton, 0);
    });

  });

updateOrderButton();
})();
