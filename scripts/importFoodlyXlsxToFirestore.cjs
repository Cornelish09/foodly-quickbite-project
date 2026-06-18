const path = require("path");
const XLSX = require("xlsx");
const admin = require("firebase-admin");

const PROJECT_ROOT = path.resolve(__dirname, "..");

const SERVICE_ACCOUNT_PATH = path.join(
  PROJECT_ROOT,
  "secrets",
  "serviceAccountKey.json"
);

const XLSX_PATH = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(PROJECT_ROOT, "data", "foodly_bigdata.xlsx");

const BATCH_SIZE = 400;
const DELAY_MS = 250;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function cleanText(value, fallback = "") {
  if (value === null || value === undefined || value === "") return fallback;
  return String(value).trim();
}

function toNumber(value, fallback = 0) {
  if (value === null || value === undefined || value === "") return fallback;

  const parsed = Number(
    String(value)
      .replace(/[^\d.,-]/g, "")
      .replace(",", ".")
  );

  return Number.isFinite(parsed) ? parsed : fallback;
}

function toBoolean(value, fallback = false) {
  if (value === null || value === undefined || value === "") return fallback;

  const normalized = String(value).trim().toLowerCase();

  if (["true", "yes", "ya", "1", "open", "available"].includes(normalized)) {
    return true;
  }

  if (["false", "no", "tidak", "0", "closed", "unavailable"].includes(normalized)) {
    return false;
  }

  return fallback;
}

function toArray(value) {
  if (Array.isArray(value)) return value;

  if (value === null || value === undefined || value === "") return [];

  return String(value)
    .split(/[,;|]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function readSheet(workbook, sheetName) {
  const sheet = workbook.Sheets[sheetName];

  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" tidak ditemukan. Cek nama sheet di XLSX.`);
  }

  return XLSX.utils.sheet_to_json(sheet, {
    defval: "",
    raw: false,
  });
}

function normalizeRestaurant(row) {
  const name = cleanText(row.name || row.restaurantName || row.namaRestoran);
  const restaurantId = cleanText(row.restaurantId) || slugify(name);

  return {
    restaurantId,
    name,
    city: cleanText(row.city, "Surabaya"),
    district: cleanText(row.district),
    address: cleanText(row.address),
    cuisineTypes: toArray(row.cuisineTypes),
    mainCategory: cleanText(row.mainCategory || row.category),
    rating: toNumber(row.rating, 4.5),
    ratingCount: toNumber(row.ratingCount, 100),
    deliveryTimeMin: toNumber(row.deliveryTimeMin || row.deliveryTime, 30),
    deliveryFee: toNumber(row.deliveryFee, 0),
    minOrder: toNumber(row.minOrder, 0),
    isOpen: toBoolean(row.isOpen, true),
    isFeatured: toBoolean(row.isFeatured, false),
    segment: cleanText(row.segment),
    imageUrl: cleanText(row.imageUrl),
    sourceUrl: cleanText(row.sourceUrl),
    dataStatus: cleanText(row.dataStatus, "seed"),
    notes: cleanText(row.notes),
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  };
}

function normalizeMenu(row) {
  const restaurantId = cleanText(row.restaurantId);
  const foodName = cleanText(row.foodName || row.menuName || row.name);
  const menuId = cleanText(row.menuId) || `${restaurantId}_${slugify(foodName)}`;

  return {
    menuId,
    restaurantId,
    restaurantName: cleanText(row.restaurantName),
    foodName,
    category: cleanText(row.category),
    description: cleanText(row.description),
    price: toNumber(row.price, 0),
    isAvailable: toBoolean(row.isAvailable, true),
    isPopular: toBoolean(row.isPopular, false),
    sold: toNumber(row.sold, 0),
    imageUrl: cleanText(row.imageUrl),
    searchKeywords: toArray(row.searchKeywords),
    aiLabels: toArray(row.aiLabels),
    dietTags: toArray(row.dietTags),
    sourceUrl: cleanText(row.sourceUrl),
    dataStatus: cleanText(row.dataStatus, "seed"),
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  };
}

function buildCategories(restaurants, menus) {
  const map = new Map();

  for (const restaurant of restaurants) {
    if (!restaurant.mainCategory) continue;

    const categoryId = slugify(restaurant.mainCategory);

    if (!map.has(categoryId)) {
      map.set(categoryId, {
        categoryId,
        name: restaurant.mainCategory,
        type: "restaurant",
        restaurantCount: 0,
        menuCount: 0,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    map.get(categoryId).restaurantCount += 1;
  }

  for (const menu of menus) {
    if (!menu.category) continue;

    const categoryId = slugify(menu.category);

    if (!map.has(categoryId)) {
      map.set(categoryId, {
        categoryId,
        name: menu.category,
        type: "menu",
        restaurantCount: 0,
        menuCount: 0,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
    }

    map.get(categoryId).menuCount += 1;
  }

  return Array.from(map.values());
}

async function commitInChunks(db, jobs) {
  let committed = 0;

  for (let i = 0; i < jobs.length; i += BATCH_SIZE) {
    const chunk = jobs.slice(i, i + BATCH_SIZE);
    const batch = db.batch();

    for (const job of chunk) {
      batch.set(job.ref, job.data, { merge: true });
    }

    await batch.commit();

    committed += chunk.length;
    console.log(`[IMPORT] committed ${committed}/${jobs.length} documents`);

    await sleep(DELAY_MS);
  }
}

async function main() {
  console.log("[IMPORT] mulai...");
  console.log("[IMPORT] XLSX:", XLSX_PATH);
  console.log("[IMPORT] service account:", SERVICE_ACCOUNT_PATH);

  const serviceAccount = require(SERVICE_ACCOUNT_PATH);

  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }

  const db = admin.firestore();

  const workbook = XLSX.readFile(XLSX_PATH);

  console.log("[IMPORT] sheet tersedia:", workbook.SheetNames.join(", "));

  const restaurantRows = readSheet(workbook, "Restaurants");
  const menuRows = readSheet(workbook, "Menus");

  const restaurants = restaurantRows
    .map(normalizeRestaurant)
    .filter((restaurant) => restaurant.restaurantId && restaurant.name);

  const menus = menuRows
    .map(normalizeMenu)
    .filter((menu) => menu.menuId && menu.restaurantId && menu.foodName);

  const categories = buildCategories(restaurants, menus);

  console.log("[IMPORT] restaurants:", restaurants.length);
  console.log("[IMPORT] menus:", menus.length);
  console.log("[IMPORT] categories:", categories.length);

  const jobs = [];

  for (const restaurant of restaurants) {
    jobs.push({
      ref: db.collection("restaurants").doc(restaurant.restaurantId),
      data: restaurant,
    });
  }

  for (const menu of menus) {
    jobs.push({
      ref: db
        .collection("restaurants")
        .doc(menu.restaurantId)
        .collection("menus")
        .doc(menu.menuId),
      data: menu,
    });
  }

  for (const category of categories) {
    jobs.push({
      ref: db.collection("categories").doc(category.categoryId),
      data: category,
    });
  }

  console.log("[IMPORT] total write jobs:", jobs.length);

  if (jobs.length === 0) {
    console.log("[IMPORT] tidak ada data yang bisa diupload. Cek nama sheet/kolom XLSX.");
    return;
  }

  await commitInChunks(db, jobs);

  console.log("[IMPORT] selesai.");
  console.log("[IMPORT] Firestore structure:");
  console.log("restaurants/{restaurantId}");
  console.log("restaurants/{restaurantId}/menus/{menuId}");
  console.log("categories/{categoryId}");
}

main().catch((error) => {
  console.error("[IMPORT ERROR]", error);
  process.exit(1);
});