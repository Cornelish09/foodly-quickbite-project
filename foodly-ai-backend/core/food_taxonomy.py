"""
food_taxonomy.py
────────────────
Big Data taxonomy makanan untuk Foodly AI.

Strategi:
- Setiap makanan punya 8-15 sinonim (Indonesia + English + deskripsi visual)
- Deskripsi visual penting karena CLIP mengenali TAMPILAN gambar,
  bukan nama makanan — jadi "spicy smashed fried chicken with chili"
  lebih dikenali CLIP daripada "ayam geprek"
- Semakin banyak sinonim visual → semakin akurat zero-shot CLIP

Cara tambah menu baru:
    "nama_kanonik": [
        "nama Indonesia",
        "nama English",
        "deskripsi visual (apa yang terlihat di gambar)",
        "variasi nama",
        ...
    ]
"""

FOOD_TAXONOMY: dict[str, list[str]] = {

    # ════════════════════════════════════════════════════════════════════
    # AYAM & UNGGAS
    # ════════════════════════════════════════════════════════════════════

    "ayam geprek": [
        "ayam geprek",
        "smashed fried chicken with chili",
        "geprek",
        "crispy chicken smashed with spicy chili sambal",
        "fried chicken crushed with red chili paste",
        "ayam geprek sambal",
        "chicken geprek",
        "indonesian spicy smashed chicken",
        "ayam goreng geprek",
        "smashed chicken chili rice",
        "crispy chicken with sambal and rice",
        "ayam geprek rice plate",
        # Sinonim visual tambahan — deskripsi apa yang TERLIHAT di gambar
        # karena CLIP mengenali VISUAL, bukan nama makanan
        "flat crispy fried chicken covered in crushed red chili with white rice",
        "smashed chicken breast with red chili sauce and cucumber slices on wooden plate",
        "golden fried chicken topped with ground chili sambal and steamed rice",
        "crispy chicken covered with vibrant red orange chili paste",
        "indonesian fried chicken smashed flat with raw chili garlic topping",
        "chicken with crushed red chili sambal rice and cucumber on round wooden plate",
        "geprek chicken indonesian street food with sambal and lime",
        "flat crispy chicken fillet with chunky red pepper sambal",
        "fried chicken smashed with mortar and covered in bright red chili",
    ],

    "ayam penyet": [
        "ayam penyet",
        "pressed fried chicken",
        "penyet",
        "indonesian pressed chicken sambal",
        "fried chicken pressed with chili sambal",
        "ayam penyet sambal",
        "smashed chicken with peanut chili",
        "ayam penyet rice",
    ],

    "ayam goreng": [
        "ayam goreng",
        "indonesian fried chicken",
        "fried chicken",
        "crispy fried chicken piece",
        "golden fried chicken",
        "ayam goreng crispy",
        "deep fried chicken",
        "whole fried chicken leg",
        "fried chicken thigh",
    ],

    "fried chicken": [
        "fried chicken",
        "crispy fried chicken american style",
        "kentucky fried chicken",
        "kfc style chicken",
        "breaded fried chicken",
        "chicken strips",
        "ayam krispi",
        "chicken nugget",
        "crispy chicken fillet",
        "golden crispy chicken",
    ],

    "ayam bakar": [
        "ayam bakar",
        "grilled chicken",
        "indonesian grilled chicken",
        "charcoal grilled chicken",
        "bbq chicken",
        "ayam bakar kecap",
        "grilled chicken with soy sauce",
        "charred grilled chicken",
        "ayam bakar madu",
    ],

    "pecel ayam": [
        "pecel ayam",
        "grilled chicken with peanut sauce",
        "ayam pecel",
        "chicken with peanut sambal",
        "grilled chicken peanut",
        "ayam goreng pecel",
    ],

    "pecel lele": [
        "pecel lele",
        "catfish with peanut sauce",
        "lele goreng",
        "fried catfish indonesian",
        "crispy fried catfish",
        "lele bakar",
        "catfish sambal",
        "indonesian catfish dish",
    ],

    "sate ayam": [
        "sate ayam",
        "chicken satay",
        "satay",
        "indonesian chicken skewer",
        "grilled chicken skewer peanut sauce",
        "sate",
        "sate kambing",
        "sate sapi",
        "meat skewer with peanut sauce",
        "bbq skewer indonesian",
        "grilled skewered meat",
    ],

    "opor ayam": [
        "opor ayam",
        "chicken in coconut milk",
        "opor",
        "white chicken curry coconut",
        "creamy coconut chicken",
        "gulai ayam putih",
        "indonesian coconut milk chicken",
        "mild chicken curry coconut milk",
    ],

    # ════════════════════════════════════════════════════════════════════
    # BAKSO & BAKMI
    # ════════════════════════════════════════════════════════════════════

    "bakso": [
        "bakso",
        "indonesian meatball soup",
        "mie bakso",
        "meatball noodle soup",
        "beef meatball soup",
        "bakso sapi",
        "bakso ayam",
        "bakso kuah",
        "meatball broth noodle",
        "indonesian beef ball soup",
        "bakso urat",
        "bakso mercon",
        "round meatball in clear broth",
        "noodle with meatballs soup bowl",
    ],

    "mie ayam": [
        "mie ayam",
        "chicken noodle indonesian",
        "indonesian chicken noodle bowl",
        "bakmi ayam",
        "mie pangsit",
        "yellow noodle chicken topping",
        "chicken noodle with wonton",
        "mie ayam bakso",
        "egg noodle chicken",
        "dry chicken noodle bowl",
    ],

    "mie goreng": [
        "mie goreng",
        "indonesian fried noodle",
        "fried noodle",
        "stir fried noodle",
        "bakmi goreng",
        "fried yellow noodle",
        "mie goreng spesial",
        "indomie goreng",
        "wok fried noodle",
        "noodle stir fry with egg",
    ],

    "mie rebus": [
        "mie rebus",
        "boiled noodle soup",
        "mie kuah",
        "noodle in soup",
        "mie rebus special",
        "soupy noodle bowl",
    ],

    # ════════════════════════════════════════════════════════════════════
    # NASI
    # ════════════════════════════════════════════════════════════════════

    "nasi goreng": [
        "nasi goreng",
        "indonesian fried rice",
        "fried rice",
        "stir fried rice",
        "nasi goreng spesial",
        "nasi goreng kampung",
        "fried rice with egg",
        "indonesian style fried rice with soy sauce",
        "dark fried rice indonesian",
        "nasi goreng telur",
        "wok fried rice",
        "fried rice with vegetables egg",
    ],

    "nasi padang": [
        "nasi padang",
        "padang rice",
        "nasi minang",
        "minangkabau rice dish",
        "rice with rendang and curry",
        "padang style rice with multiple dishes",
        "indonesian rice with various curries",
        "nasi campur padang",
    ],

    "nasi uduk": [
        "nasi uduk",
        "coconut milk rice",
        "coconut rice",
        "nasi uduk betawi",
        "fragrant coconut rice",
        "white fluffy coconut rice with sides",
        "steamed coconut milk rice",
    ],

    "nasi kuning": [
        "nasi kuning",
        "yellow rice",
        "turmeric rice",
        "indonesian yellow rice",
        "festive yellow rice cone",
        "nasi kuning tumpeng",
        "golden yellow rice",
    ],

    "nasi campur": [
        "nasi campur",
        "mixed rice",
        "nasi rames",
        "rice with mixed toppings",
        "indonesian mixed rice plate",
        "rice with various dishes",
        "nasi campur bali",
    ],

    "nasi putih": [
        "nasi putih",
        "white rice",
        "plain steamed rice",
        "steamed white rice",
    ],

    # ════════════════════════════════════════════════════════════════════
    # MAKANAN BERKUAH
    # ════════════════════════════════════════════════════════════════════

    "soto ayam": [
        "soto ayam",
        "indonesian chicken soup",
        "soto",
        "clear chicken broth soup",
        "soto betawi",
        "soto lamongan",
        "soto kuah bening",
        "indonesian turmeric chicken soup",
        "yellow chicken broth soup",
        "soto ayam with rice cake",
    ],

    "rawon": [
        "rawon",
        "indonesian black beef soup",
        "black beef soup",
        "rawon sapi",
        "dark black broth beef soup",
        "keluak beef soup",
        "indonesian black nut beef broth",
        "dark soup with beef chunks",
    ],

    "gulai": [
        "gulai",
        "indonesian curry",
        "gulai kambing",
        "gulai sapi",
        "thick yellow curry",
        "indonesian coconut curry",
        "curry indonesia",
        "gulai ayam",
        "yellow coconut milk curry",
        "rich indonesian curry dish",
    ],

    "rendang": [
        "rendang",
        "indonesian beef rendang",
        "dry beef curry",
        "rendang sapi",
        "slow cooked spiced beef",
        "dark dry spiced beef",
        "minangkabau rendang",
        "caramelized spicy beef",
        "rendang ayam",
        "dry coconut milk beef",
    ],

    "soto betawi": [
        "soto betawi",
        "betawi coconut milk soup",
        "creamy beef soup jakarta",
        "coconut milk beef offal soup",
        "soto betawi susu",
        "jakarta beef coconut soup",
    ],

    "bubur ayam": [
        "bubur ayam",
        "chicken porridge",
        "rice porridge chicken",
        "congee chicken",
        "indonesian chicken congee",
        "soft rice porridge with chicken topping",
        "bubur ayam jakarta",
        "porridge with shredded chicken",
        "white congee chicken topping cakwe",
    ],

    "lontong sayur": [
        "lontong sayur",
        "rice cake vegetable soup",
        "lontong",
        "compressed rice with vegetable curry",
        "rice cake in coconut milk vegetables",
        "lontong opor",
        "lontong cap go meh",
    ],

    "sup ayam": [
        "sup ayam",
        "chicken soup",
        "clear chicken vegetable soup",
        "bening chicken soup",
        "indonesian chicken clear soup",
        "soup with chicken and vegetables",
    ],

    # ════════════════════════════════════════════════════════════════════
    # SEAFOOD
    # ════════════════════════════════════════════════════════════════════

    "ikan bakar": [
        "ikan bakar",
        "grilled fish",
        "indonesian grilled fish",
        "charcoal grilled fish",
        "bbq fish",
        "ikan bakar kecap",
        "grilled whole fish with sambal",
    ],

    "ikan goreng": [
        "ikan goreng",
        "fried fish",
        "indonesian fried fish",
        "crispy fried fish",
        "deep fried fish",
        "golden fried fish",
    ],

    "udang goreng": [
        "udang goreng",
        "fried shrimp",
        "crispy fried shrimp",
        "indonesian fried prawn",
        "udang tepung",
        "breaded shrimp",
    ],

    "cumi goreng": [
        "cumi goreng",
        "fried squid",
        "crispy calamari",
        "fried calamari",
        "tepung cumi",
        "fried squid rings",
    ],

    # ════════════════════════════════════════════════════════════════════
    # GADO GADO & SALAD
    # ════════════════════════════════════════════════════════════════════

    "gado-gado": [
        "gado-gado",
        "gado gado",
        "indonesian peanut salad",
        "vegetables with peanut sauce",
        "mixed vegetable peanut dressing",
        "indonesian salad peanut sauce",
        "tofu tempeh vegetables peanut",
        "gado gado jakarta",
    ],

    "ketoprak": [
        "ketoprak",
        "tofu noodle peanut sauce jakarta",
        "rice cake tofu peanut",
        "ketoprak jakarta",
        "cold noodle tofu peanut sweet soy",
    ],

    "karedok": [
        "karedok",
        "sundanese raw vegetable peanut salad",
        "raw vegetables peanut sauce sundanese",
    ],

    # ════════════════════════════════════════════════════════════════════
    # MAKANAN INTERNASIONAL
    # ════════════════════════════════════════════════════════════════════

    "pizza": [
        "pizza",
        "pizza slice",
        "margherita pizza",
        "pepperoni pizza",
        "cheesy pizza",
        "pizza with melted cheese",
        "italian pizza",
        "pizza pie",
        "round pizza with toppings",
        "baked pizza dough cheese tomato",
        "pizza whole",
        "wood fired pizza",
    ],

    "burger": [
        "burger",
        "hamburger",
        "beef burger",
        "cheeseburger",
        "chicken burger",
        "burger with bun and patty",
        "stacked burger",
        "double patty burger",
        "burger with fries",
        "gourmet burger",
        "beef patty sesame bun",
    ],

    "pasta": [
        "pasta",
        "spaghetti",
        "carbonara pasta",
        "spaghetti bolognese",
        "fettuccine",
        "pasta with sauce",
        "creamy pasta",
        "tomato pasta",
        "aglio olio",
        "penne pasta",
        "pasta dish with parmesan",
    ],

    "steak": [
        "steak",
        "beef steak",
        "grilled beef steak",
        "tenderloin steak",
        "sirloin steak",
        "steak with vegetables",
        "grilled meat steak",
        "ribeye steak",
        "steak medium rare",
    ],

    "sushi": [
        "sushi",
        "japanese sushi roll",
        "sushi maki",
        "nigiri sushi",
        "sushi with salmon",
        "california roll",
        "japanese rice roll seaweed",
        "sushi platter",
    ],

    "ramen": [
        "ramen",
        "japanese ramen noodle",
        "tonkotsu ramen",
        "ramen noodle soup",
        "japanese noodle bowl",
        "ramen with chashu pork",
        "ramen soft boiled egg",
    ],

    "dim sum": [
        "dim sum",
        "chinese dumpling",
        "siomay",
        "hakau",
        "steamed dumpling",
        "har gow",
        "shumai",
        "dim sum basket",
        "steamed bao",
    ],

    "french fries": [
        "french fries",
        "kentang goreng",
        "fries",
        "potato fries",
        "crispy french fries",
        "golden potato sticks",
        "thick cut fries",
        "waffle fries",
    ],

    "sandwich": [
        "sandwich",
        "club sandwich",
        "sandwich with fillings",
        "toast sandwich",
        "blt sandwich",
        "grilled sandwich",
        "sub sandwich",
    ],

    "hotdog": [
        "hotdog",
        "hot dog",
        "sausage bun",
        "frankfurter bun",
    ],

    # ════════════════════════════════════════════════════════════════════
    # SNACK & JAJANAN
    # ════════════════════════════════════════════════════════════════════

    "siomay": [
        "siomay",
        "indonesian steamed dumpling",
        "siomay bandung",
        "fish dumpling peanut sauce",
        "steamed fish cake peanut",
    ],

    "pempek": [
        "pempek",
        "palembang fish cake",
        "pempek kapal selam",
        "fish cake vinegar sauce",
        "pempek lenjer",
        "indonesian fish cake",
    ],

    "martabak": [
        "martabak",
        "indonesian thick pancake",
        "martabak manis",
        "martabak telur",
        "stuffed pancake",
        "martabak keju",
        "thick pancake chocolate",
        "folded egg pancake",
    ],

    "gorengan": [
        "gorengan",
        "indonesian fritter",
        "tempe goreng",
        "tahu goreng",
        "bakwan",
        "fried tofu",
        "fried tempeh",
        "fried snack indonesian",
        "deep fried snack",
    ],

    "bakwan": [
        "bakwan",
        "vegetable fritter",
        "corn fritter",
        "bakwan jagung",
        "fried vegetable cake",
    ],

    "tempe goreng": [
        "tempe goreng",
        "fried tempeh",
        "crispy tempeh",
        "indonesian fried tempeh",
        "golden fried tempeh slices",
    ],

    "tahu goreng": [
        "tahu goreng",
        "fried tofu",
        "crispy fried tofu",
        "indonesian fried tofu",
        "golden tofu",
    ],

    "risoles": [
        "risoles",
        "indonesian spring roll crepe",
        "risol mayo",
        "fried crepe roll",
        "risoles ragout",
    ],

    "lumpia": [
        "lumpia",
        "spring roll",
        "egg roll",
        "indonesian spring roll",
        "lumpia semarang",
        "fried spring roll",
        "crispy spring roll",
    ],

    "croissant": [
        "croissant",
        "buttery croissant",
        "flaky croissant",
        "french croissant",
        "croissant pastry",
        "crescent roll",
        "buttery layered pastry",
        "flaky layered bread",
    ],

    "donat": [
        "donat",
        "donut",
        "doughnut",
        "glazed donut",
        "chocolate donut",
        "ring donut",
        "donut with sprinkles",
    ],

    "roti": [
        "roti",
        "bread",
        "roti bakar",
        "toast bread",
        "white bread",
        "roti tawar",
        "sliced bread",
    ],

    "cake": [
        "cake",
        "birthday cake",
        "chocolate cake",
        "slice of cake",
        "layered cake",
        "kue ulang tahun",
        "tart",
    ],

    "waffle": [
        "waffle",
        "belgian waffle",
        "crispy waffle",
        "waffle with syrup",
        "waffle ice cream",
    ],

    "pancake": [
        "pancake",
        "american pancake",
        "fluffy pancake",
        "pancake stack with syrup",
        "pancake with butter",
    ],

    # ════════════════════════════════════════════════════════════════════
    # MINUMAN
    # ════════════════════════════════════════════════════════════════════

    "kopi susu": [
        "kopi susu",
        "indonesian milk coffee",
        "coffee with milk",
        "es kopi susu",
        "iced milk coffee",
        "kopi susu kekinian",
        "kopi gula aren",
        "brown sugar milk coffee",
        "latte indonesian style",
        "iced coffee with condensed milk",
        "kopi kenangan",
    ],

    "espresso": [
        "espresso",
        "black coffee",
        "kopi hitam",
        "americano",
        "kopi tubruk",
        "dark espresso shot",
        "double espresso",
        "black coffee cup",
    ],

    "cappuccino": [
        "cappuccino",
        "kopi cappuccino",
        "coffee with foam",
        "cappuccino with milk foam",
        "frothy cappuccino",
    ],

    "latte": [
        "latte",
        "cafe latte",
        "coffee latte",
        "iced latte",
        "matcha latte",
        "taro latte",
        "creamy coffee drink",
    ],

    "es teh": [
        "es teh",
        "iced tea",
        "teh manis",
        "sweet iced tea",
        "teh tarik",
        "pulled milk tea",
        "teh manis es",
        "cold tea indonesian",
    ],

    "es jeruk": [
        "es jeruk",
        "orange juice",
        "fresh orange juice",
        "jus jeruk",
        "iced orange juice",
        "cold orange drink",
    ],

    "jus alpukat": [
        "jus alpukat",
        "avocado juice",
        "avocado smoothie",
        "thick avocado drink",
        "indonesian avocado juice",
        "creamy avocado drink",
    ],

    "boba": [
        "boba",
        "bubble tea",
        "milk tea with tapioca pearls",
        "thai tea boba",
        "boba milk tea",
        "taro boba",
        "brown sugar boba",
        "pearl milk tea",
        "boba drink cup straw",
    ],

    "jus buah": [
        "jus buah",
        "fruit juice",
        "fresh fruit juice",
        "jus mangga",
        "jus strawberry",
        "smoothie buah",
        "blended fruit drink",
    ],

    "es campur": [
        "es campur",
        "mixed ice dessert",
        "es buah",
        "indonesian mixed ice",
        "shaved ice with fruit toppings",
        "es teler",
    ],

    "es krim": [
        "es krim",
        "ice cream",
        "ice cream scoop",
        "ice cream cone",
        "gelato",
        "sundae ice cream",
        "chocolate ice cream",
        "vanilla ice cream",
    ],

    "jus alpukat coklat": [
        "jus alpukat coklat",
        "avocado chocolate drink",
        "avocado with chocolate syrup",
    ],

    # ════════════════════════════════════════════════════════════════════
    # MAKANAN KHAS DAERAH
    # ════════════════════════════════════════════════════════════════════

    "nasi padang rendang": [
        "nasi padang rendang",
        "padang rice with rendang",
        "rice with dark dry beef rendang",
        "minang rice rendang",
    ],

    "gudeg": [
        "gudeg",
        "yogyakarta jackfruit stew",
        "gudeg jogja",
        "young jackfruit curry",
        "sweet jackfruit stew",
        "gudeg nasi",
    ],

    "coto makassar": [
        "coto makassar",
        "makassar beef offal soup",
        "indonesian beef organ soup",
        "coto",
        "dark beef soup makassar",
    ],

    "mie aceh": [
        "mie aceh",
        "aceh style thick noodle",
        "spicy aceh noodle",
        "thick curry noodle aceh",
    ],

    "nasi liwet": [
        "nasi liwet",
        "solo rice coconut",
        "javanese coconut rice",
        "nasi liwet solo",
    ],

    "batagor": [
        "batagor",
        "fried fish dumpling peanut sauce",
        "baso tahu goreng",
        "fried tofu fish ball peanut",
        "bandung batagor",
    ],

    "seblak": [
        "seblak",
        "indonesian spicy cracker soup",
        "spicy wet cracker",
        "seblak basah",
        "kerupuk in spicy broth",
    ],

    "mie kocok": [
        "mie kocok",
        "bandung noodle beef soup",
        "shaken noodle soup",
        "mie kocok bandung",
    ],

    "nasi bakar": [
        "nasi bakar",
        "grilled wrapped rice",
        "rice grilled in banana leaf",
        "charcoal grilled rice banana leaf",
    ],

}

# ─── HELPERS ──────────────────────────────────────────────────────────────

def get_all_candidate_labels() -> list[str]:
    """Flatten semua sinonim jadi satu list flat untuk CLIP."""
    labels: list[str] = []
    for synonyms in FOOD_TAXONOMY.values():
        labels.extend(synonyms)
    return labels


def get_canonical_from_synonym(synonym: str) -> str:
    """Balik sinonim ke nama kanonik. Kalau tidak ketemu, return synonym itu sendiri."""
    synonym_lower = synonym.lower().strip()
    for canonical, synonyms in FOOD_TAXONOMY.items():
        if synonym_lower in [s.lower() for s in synonyms]:
            return canonical
    return synonym_lower


def build_candidate_labels_from_menu(menu_names: list[str]) -> list[str]:
    """
    Gabungkan label dari Firestore (foodName/category) + sinonim taxonomy.
    """
    labels: set[str] = set()
    for name in menu_names:
        name_lower = name.lower().strip()
        labels.add(name_lower)
        for canonical, synonyms in FOOD_TAXONOMY.items():
            if name_lower == canonical or name_lower in [s.lower() for s in synonyms]:
                labels.update(s.lower() for s in synonyms)
                break
    return list(labels)