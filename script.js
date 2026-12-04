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
