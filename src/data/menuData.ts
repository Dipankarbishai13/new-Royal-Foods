import { MenuCategory, MenuItem } from '../types';

/**
 * ============================================================================
 * NEW ROYAL FOODS — COMPLETE EDITABLE MENU CATALOG (74 ITEMS)
 * ============================================================================
 * To update an item, edit its `name`, `bengaliName`, `price` (in ₹), `isVeg`,
 * `image`, or `description` below. Mark `isBestseller: true` to showcase on Home.
 */

export const MENU_CATEGORIES: MenuCategory[] = [
  'Biryani & Rice',
  'Soups',
  'Momos',
  'Starters & Fries',
  'Kebabs & Tandoor',
  'Non-Veg Curries',
  'Veg & Paneer Curries',
  'Roti & Naan',
];

const IMG = {
  // Biryani & Rice (15 dedicated dish photos)
  chickenBiryaniFull: '/src/assets/images/dish_dum_biryani_1795757848053.jpg',
  chickenBiryaniHalf: '/src/assets/images/chicken_biryani_half_1795764110772.jpg',
  muttonBiryaniFull: '/src/assets/images/mutton_biryani_full_1795764112044.jpg',
  muttonBiryaniHalf: '/src/assets/images/mutton_biryani_half_1795764111283.jpg',
  alooBiryani: '/src/assets/images/aloo_biryani_1795764113668.jpg',
  chickenFriedRice: '/src/assets/images/chicken_fried_rice_1795764114083.jpg',
  eggFriedRice: '/src/assets/images/egg_fried_rice_1795764115336.jpg',
  mixedFriedRice: '/src/assets/images/mixed_fried_rice_1795764116155.jpg',
  schezwanFriedRice: '/src/assets/images/schezwan_fried_rice_1795764117171.jpg',
  vegFriedRice: '/src/assets/images/veg_fried_rice_1795764117216.jpg',
  mixedPulao: '/src/assets/images/mixed_pulao_1795764119020.jpg',
  basantiPulao: '/src/assets/images/basanti_pulao_1795764119366.jpg',
  vegPulao: '/src/assets/images/veg_pulao_1795764119758.jpg',
  jeeraRice: '/src/assets/images/jeera_rice_1795764121904.jpg',
  steamRice: '/src/assets/images/steam_rice_1795764121864.jpg',

  // Soups (4 dedicated dish photos)
  chickenSoup: '/src/assets/images/chicken_soup_1795764121871.jpg',
  hotSourSoup: '/src/assets/images/hot_sour_soup_1795764366428.jpg',
  chickenManchowSoup: '/src/assets/images/dish_hot_soup_1795763500395.jpg',
  vegManchowSoup: '/src/assets/images/veg_manchow_soup_1795764127869.jpg',

  // Momos (4 dedicated dish photos)
  chickenSteamMomo: '/src/assets/images/chicken_steam_momo_1795764367517.jpg',
  friedMomo: '/src/assets/images/fried_momo_1795764369947.jpg',
  kurkureMomo: '/src/assets/images/kurkure_momo_1795764369339.jpg',
  panFryMomo: '/src/assets/images/dish_chicken_momos_1795763500628.jpg',

  // Starters & Fries (10 dedicated dish photos)
  chickenLollipop: '/src/assets/images/chicken_lollipop_1795764370098.jpg',
  kfcChickenFry: '/src/assets/images/kfc_chicken_fry_1795764371490.jpg',
  chickenWings: '/src/assets/images/chicken_wings_1795764372621.jpg',
  crispyChicken: '/src/assets/images/crispy_chicken_1795764373276.jpg',
  chicken65: '/src/assets/images/chicken_65_1795764373489.jpg',
  chickenPakoda: '/src/assets/images/chicken_pakoda_1795764373793.jpg',
  chickenCutlet: '/src/assets/images/chicken_cutlet_1795764375240.jpg',
  fishFingerBasa: '/src/assets/images/fish_finger_basa_1795764376506.jpg',
  fishFryKatla: '/src/assets/images/fish_fry_katla_1795764376254.jpg',
  fishCutletKatla: '/src/assets/images/fish_cutlet_katla_1795764376966.jpg',

  // Kebabs & Tandoor (3 dedicated dish photos)
  chickenHaryaliKabab: '/src/assets/images/chicken_haryali_kabab_1795764589399.jpg',
  tangriKabab: '/src/assets/images/tangri_kabab_1795764589439.jpg',
  tandooriKababPlatter: '/src/assets/images/dish_tandoori_kabab_1795763502147.jpg',

  // Curries & Breads
  chickenKosha: '/src/assets/images/dish_chicken_kosha_1795757849961.jpg',
  chickenHandi: '/src/assets/images/chicken_handi_1795764590650.jpg',
  chilliChicken: '/src/assets/images/dish_chilli_chicken_1795757849136.jpg',
  paneerButterMasala: '/src/assets/images/dish_paneer_curry_1795763500987.jpg',
  royalFeastNaan: '/src/assets/images/hero_royal_feast_1795757844860.jpg',
} as const;

export const MENU_ITEMS: MenuItem[] = [
  // --------------------------------------------------------------------------
  // 1. BIRYANI & RICE (13 ITEMS — HALF/FULL VARIANTS COMBINED)
  // --------------------------------------------------------------------------
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    bengaliName: 'চিকেন বিরিয়ানি',
    category: 'Biryani & Rice',
    price: 150,
    isVeg: false,
    isBestseller: true,
    portion: 'Full Plate',
    description:
      'Fragrant saffron-infused long-grain basmati rice slow-cooked on dum with tender spiced chicken and golden Kolkata-style aloo.',
    image: IMG.chickenBiryaniFull,
    variants: [
      {
        id: 'chicken-biryani-half',
        label: 'Half',
        portion: 'Half Plate',
        price: 100,
        image: IMG.chickenBiryaniHalf,
      },
      {
        id: 'chicken-biryani-full',
        label: 'Full',
        portion: 'Full Plate',
        price: 150,
        image: IMG.chickenBiryaniFull,
      },
    ],
  },
  {
    id: 'mutton-biryani',
    name: 'Mutton Biryani',
    bengaliName: 'মটন বিরিয়ানি',
    category: 'Biryani & Rice',
    price: 299,
    isVeg: false,
    isBestseller: true,
    portion: 'Full Plate',
    description:
      'Slow-braised succulent mutton layered with whole-spice basmati rice, golden aloo, and gentle royal aromatics.',
    image: IMG.muttonBiryaniFull,
    variants: [
      {
        id: 'mutton-biryani-half',
        label: 'Half',
        portion: 'Half Plate',
        price: 220,
        image: IMG.muttonBiryaniHalf,
      },
      {
        id: 'mutton-biryani-full',
        label: 'Full',
        portion: 'Full Plate',
        price: 299,
        image: IMG.muttonBiryaniFull,
      },
    ],
  },
  {
    id: 'aloo-biryani',
    name: 'Aloo Biryani',
    bengaliName: 'আলু বিরিয়ানি',
    category: 'Biryani & Rice',
    price: 79,
    isVeg: true,
    portion: '1 Plate',
    description:
      'Classic Kolkata-style fragrant basmati dum biryani paired with richly spiced, melt-in-the-mouth golden potatoes.',
    image: IMG.alooBiryani,
  },
  {
    id: 'chicken-fried-rice',
    name: 'Chicken Fried Rice',
    bengaliName: 'চিকেন ফ্রাইড রাইস',
    category: 'Biryani & Rice',
    price: 120,
    isVeg: false,
    description:
      'High-flame wok-tossed basmati rice with tender diced chicken, crunchy vegetables, and subtle soy-pepper seasoning.',
    image: IMG.chickenFriedRice,
  },
  {
    id: 'egg-fried-rice',
    name: 'Egg Fried Rice',
    bengaliName: 'এগ ফ্রাইড রাইস',
    category: 'Biryani & Rice',
    price: 110,
    isVeg: false,
    description:
      'Fluffy fried rice tossed with golden scrambled egg ribbons, spring onions, crisp carrots, and cracked black pepper.',
    image: IMG.eggFriedRice,
  },
  {
    id: 'mixed-fried-rice',
    name: 'Mixed Fried Rice',
    bengaliName: 'মিক্সড ফ্রাইড রাইস',
    category: 'Biryani & Rice',
    price: 160,
    isVeg: false,
    description:
      'Hearty house-special fried rice combining chicken, egg, and fresh garden vegetables tossed in a smoky wok.',
    image: IMG.mixedFriedRice,
  },
  {
    id: 'schezwan-fried-rice',
    name: 'Schezwan Fried Rice',
    bengaliName: 'সেজওয়ান ফ্রাইড রাইস',
    category: 'Biryani & Rice',
    price: 130,
    isVeg: true,
    description:
      'Fiery garlic-chili Schezwan wok-tossed rice with crunchy vegetables and bold Indo-Chinese spices.',
    image: IMG.schezwanFriedRice,
  },
  {
    id: 'veg-fried-rice',
    name: 'Veg Fried Rice',
    bengaliName: 'ভেজ ফ্রাইড রাইস',
    category: 'Biryani & Rice',
    price: 90,
    isVeg: true,
    description:
      'Light, aromatic basmati rice tossed with finely diced carrots, French beans, capsicum, and pepper.',
    image: IMG.vegFriedRice,
  },
  {
    id: 'mixed-pulao',
    name: 'Mixed Pulao (Non-Veg & Veg)',
    category: 'Biryani & Rice',
    price: 220,
    isVeg: false,
    description:
      'Rich, celebratory pulao cooked with fragrant ghee, whole spices, cashews, mixed vegetables, and spiced meat pieces.',
    image: IMG.mixedPulao,
  },
  {
    id: 'basanti-pulao',
    name: 'Basanti Pulao',
    bengaliName: 'বাসন্তী পোলাও',
    category: 'Biryani & Rice',
    price: 130,
    isVeg: true,
    description:
      'Traditional Bengali golden sweet-spiced pulao infused with ghee, bay leaf, raisins, and roasted cashews — pairs wonderfully with Kosha.',
    image: IMG.basantiPulao,
  },
  {
    id: 'veg-pulao',
    name: 'Veg Pulao',
    bengaliName: 'ভেজ পোলাও',
    category: 'Biryani & Rice',
    price: 120,
    isVeg: true,
    description:
      'Aromatic long-grain rice gently cooked with seasonal vegetables, whole garam masala, and a touch of butter.',
    image: IMG.vegPulao,
  },
  {
    id: 'jeera-rice',
    name: 'Jeera Rice',
    bengaliName: 'জিরা রাইস',
    category: 'Biryani & Rice',
    price: 60,
    isVeg: true,
    description:
      'Fluffy basmati rice tempered with fragrant roasted cumin seeds and fresh coriander leaves.',
    image: IMG.jeeraRice,
  },
  {
    id: 'steam-rice',
    name: 'Steam Rice',
    bengaliName: 'স্টিম রাইস',
    category: 'Biryani & Rice',
    price: 50,
    isVeg: true,
    description:
      'Simple, freshly steamed long-grain white rice — the ideal accompaniment for any curry or tadka.',
    image: IMG.steamRice,
  },

  // --------------------------------------------------------------------------
  // 2. SOUPS (4 ITEMS — 4/4 DEDICATED PHOTOS)
  // --------------------------------------------------------------------------
  {
    id: 'chicken-soup',
    name: 'Chicken Soup',
    bengaliName: 'চিকেন স্যুপ',
    category: 'Soups',
    price: 90,
    isVeg: false,
    description:
      'Warm, comforting clear-style chicken broth simmered with shredded chicken, fresh ginger, and cracked black pepper.',
    image: IMG.chickenSoup,
  },
  {
    id: 'chicken-hot-sour-soup',
    name: 'Chicken Hot & Sour Soup',
    category: 'Soups',
    price: 110,
    isVeg: false,
    description:
      'Tangy, peppery dark broth loaded with tender chicken shreds, finely chopped vegetables, chili, and vinegar warmth.',
    image: IMG.hotSourSoup,
  },
  {
    id: 'chicken-manchow-soup',
    name: 'Chicken Manchow Soup',
    category: 'Soups',
    price: 99,
    isVeg: false,
    description:
      'Garlicky Indo-Chinese chicken soup spiced with soy and green chilies, crowned with crispy fried noodles.',
    image: IMG.chickenManchowSoup,
  },
  {
    id: 'veg-manchow-soup',
    name: 'Veg Manchow Soup',
    category: 'Soups',
    price: 80,
    isVeg: true,
    description:
      'Savory ginger-garlic vegetable soup with crunchy cabbage, carrots, spring onions, and crisp noodle topping.',
    image: IMG.vegManchowSoup,
  },

  // --------------------------------------------------------------------------
  // 3. MOMOS (4 ITEMS — 4/4 DEDICATED PHOTOS)
  // --------------------------------------------------------------------------
  {
    id: 'chicken-steam-momo',
    name: 'Chicken Steam Momo',
    bengaliName: 'চিকেন স্টিম মোমো',
    category: 'Momos',
    price: 90,
    isVeg: false,
    description:
      'Soft, juicy hand-folded chicken dumplings steamed fresh and served piping hot with fiery red chutney and clear soup.',
    image: IMG.chickenSteamMomo,
  },
  {
    id: 'fried-momo',
    name: 'Fried Momo',
    bengaliName: 'ফ্রাই মোমো',
    category: 'Momos',
    price: 110,
    isVeg: false,
    description:
      'Golden deep-fried crispy momos with a savory spiced filling, served hot alongside tangy chili-garlic dip.',
    image: IMG.friedMomo,
  },
  {
    id: 'kurkure-momo',
    name: 'Kurkure Momo',
    bengaliName: 'কুর কুরে মোমো',
    category: 'Momos',
    price: 120,
    isVeg: false,
    description:
      'Extra-crunchy spiced batter-coated momos fried to a crisp golden finish and dusted with tangy masala.',
    image: IMG.kurkureMomo,
  },
  {
    id: 'pan-fry-momo',
    name: 'Pan Fry Momo',
    bengaliName: 'প্যান ফ্রাই মোমো',
    category: 'Momos',
    price: 130,
    isVeg: false,
    description:
      'Crisp-bottomed momos tossed in a glossy, spicy Indo-Chinese garlic-chili sauce with sliced peppers and onions.',
    image: IMG.panFryMomo,
  },

  // --------------------------------------------------------------------------
  // 4. STARTERS & FRIES (12 ITEMS — 10/12 DEDICATED PHOTOS)
  // --------------------------------------------------------------------------
  {
    id: 'chicken-lollipop',
    name: 'Chicken Lollipop',
    bengaliName: 'চিকেন ললিপপ',
    category: 'Starters & Fries',
    price: 200,
    isVeg: false,
    isBestseller: true,
    description:
      'Crisp, juicy marinated chicken drumettes fried golden and finished with aromatic ginger-garlic glaze.',
    image: IMG.chickenLollipop,
  },
  {
    id: 'kfc-chicken-fry',
    name: 'K.F.C Chicken Fry',
    bengaliName: 'কে.এফ.সি চিকেন ফ্রাই',
    category: 'Starters & Fries',
    price: 180,
    isVeg: false,
    description:
      'Crunchy Southern-style seasoned crispy fried chicken with tender, juicy meat inside.',
    image: IMG.kfcChickenFry,
  },
  {
    id: 'chicken-wings',
    name: 'Chicken Wings',
    bengaliName: 'চিকেন উইংস',
    category: 'Starters & Fries',
    price: 170,
    isVeg: false,
    description:
      'Flavor-packed spiced chicken wings fried crisp and tossed with bold house seasoning.',
    image: IMG.chickenWings,
  },
  {
    id: 'crispy-chicken',
    name: 'Crispy Chicken',
    bengaliName: 'ক্রিসপি চিকেন',
    category: 'Starters & Fries',
    price: 160,
    isVeg: false,
    description:
      'Thin, crunchy chicken strips tossed in a sweet-spicy chili garlic glaze with toasted sesame and spring onion.',
    image: IMG.crispyChicken,
  },
  {
    id: 'chicken-65',
    name: 'Chicken 65',
    bengaliName: 'চিকেন 65',
    category: 'Starters & Fries',
    price: 150,
    isVeg: false,
    description:
      'Fiery, tangy bite-sized spiced chicken tempered with crisp curry leaves, green chilies, and garlic.',
    image: IMG.chicken65,
  },
  {
    id: 'chicken-pakoda',
    name: 'Chicken Pakoda',
    bengaliName: 'চিকেন পকোড়া',
    category: 'Starters & Fries',
    price: 150,
    isVeg: false,
    description:
      'Golden Bengali-style spiced chicken fritters fried crisp and dusted with chaat masala and sliced onions.',
    image: IMG.chickenPakoda,
  },
  {
    id: 'chicken-cutlet',
    name: 'Chicken Cutlet',
    bengaliName: 'চিকেন কাটলেট',
    category: 'Starters & Fries',
    price: 120,
    isVeg: false,
    description:
      'Classic Kolkata cabin-style crumb-fried minced chicken cutlet served crisp with kasundi and fresh salad.',
    image: IMG.chickenCutlet,
  },
  {
    id: 'fish-finger-basa',
    name: 'Fish Finger (Basa Fish)',
    bengaliName: 'ফিস ফিঙ্গার - Basa Fish',
    category: 'Starters & Fries',
    price: 160,
    isVeg: false,
    portion: 'Basa Fillet',
    description:
      'Tender boneless Basa fish strips marinated in herbs and lime, breadcrumb-coated and fried golden crisp.',
    image: IMG.fishFingerBasa,
  },
  {
    id: 'fish-fry-katla',
    name: 'Fish Fry (Katla Fish)',
    bengaliName: 'ফিস ফ্রাই - Katla Fish',
    category: 'Starters & Fries',
    price: 120,
    isVeg: false,
    portion: 'Katla Fillet',
    description:
      'Authentic Bengali Katla fish fillet marinated in green coriander-chili paste, crusted in golden crumbs and fried crisp.',
    image: IMG.fishFryKatla,
  },
  {
    id: 'fish-cutlet-katla',
    name: 'Fish Cutlet (Katla Fish)',
    bengaliName: 'ফিস কাটলেট - Katla Fish',
    category: 'Starters & Fries',
    price: 99,
    isVeg: false,
    portion: 'Katla Fish',
    description:
      'Savory spiced Katla fish cutlet coated in crunchy breadcrumbs and fried golden brown.',
    image: IMG.fishCutletKatla,
  },
  {
    id: 'mushroom-dry-chilli',
    name: 'Mushroom Dry Chilli',
    bengaliName: 'মাশরুম ড্রাই চিলি',
    category: 'Starters & Fries',
    price: 199,
    isVeg: true,
    description:
      'Crispy battered button mushrooms wok-tossed dry with bell peppers, onions, garlic, and spicy soy-chili sauce.',
    image: IMG.chilliChicken,
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    bengaliName: 'ফ্রেঞ্চ ফ্রাই',
    category: 'Starters & Fries',
    price: 79,
    isVeg: true,
    description:
      'Crisp golden potato fries lightly salted and served piping hot — an all-day snack favorite.',
    image: IMG.fishFingerBasa,
  },

  // --------------------------------------------------------------------------
  // 5. KEBABS & TANDOOR (5 ITEMS — 3/5 DEDICATED PHOTOS)
  // --------------------------------------------------------------------------
  {
    id: 'barbeque-chicken-wings',
    name: 'Barbeque Chicken Wings',
    category: 'Kebabs & Tandoor',
    price: 280,
    isVeg: false,
    description:
      'Smoky fire-grilled chicken wings basted in a rich, slightly sweet and peppery house barbeque glaze.',
    image: IMG.chickenWings,
  },
  {
    id: 'chicken-malai-kabab',
    name: 'Chicken Malai Kabab',
    bengaliName: 'চিকেন মালাই কাবাব',
    category: 'Kebabs & Tandoor',
    price: 199,
    isVeg: false,
    description:
      'Velvety boneless chicken cubes marinated in cream, cashew paste, cardamom, and mild white pepper, roasted in the tandoor.',
    image: IMG.tandooriKababPlatter,
  },
  {
    id: 'chicken-haryali-kabab',
    name: 'Chicken Haryali Kabab',
    bengaliName: 'চিকেন হারিয়ালি কাবাব',
    category: 'Kebabs & Tandoor',
    price: 180,
    isVeg: false,
    description:
      'Char-grilled tender chicken infused with a vibrant fresh mint, coriander, and yogurt marinade.',
    image: IMG.chickenHaryaliKabab,
  },
  {
    id: 'tangri-kabab',
    name: 'Tangri Kabab',
    bengaliName: 'টাংড়ি কাবাব',
    category: 'Kebabs & Tandoor',
    price: 160,
    isVeg: false,
    description:
      'Juicy spiced chicken drumsticks slow-roasted in our clay tandoor for smoky charred perfection.',
    image: IMG.tangriKabab,
  },
  {
    id: 'chicken-tikka-kabab',
    name: 'Chicken Tikka Kabab',
    bengaliName: 'চিকেন টিক্কা কাবাব',
    category: 'Kebabs & Tandoor',
    price: 150,
    isVeg: false,
    isBestseller: true,
    description:
      'Classic smoky boneless chicken tikka marinated in Kashmiri chili, hung curd, and roasted spices, served with mint chutney.',
    image: IMG.tandooriKababPlatter,
  },

  // --------------------------------------------------------------------------
  // 6. NON-VEG CURRIES (16 ITEMS)
  // --------------------------------------------------------------------------
  {
    id: 'chicken-kosha',
    name: 'Chicken Kosha',
    bengaliName: 'চিকেন কষা',
    category: 'Non-Veg Curries',
    price: 150,
    isVeg: false,
    isBestseller: true,
    description:
      'Slow-simmered Bengali caramelized onion and whole-garam-masala chicken curry with deep, velvety flavors.',
    image: IMG.chickenKosha,
  },
  {
    id: 'chicken-butter-masala',
    name: 'Chicken Butter Masala',
    bengaliName: 'চিকেন বাটার মশলা',
    category: 'Non-Veg Curries',
    price: 200,
    isVeg: false,
    description:
      'Succulent tandoor-style chicken folded into a rich, silky tomato, butter, and cashew gravy scented with kasuri methi.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'chicken-handi',
    name: 'Chicken Handi',
    bengaliName: 'চিকেন হান্ডি',
    category: 'Non-Veg Curries',
    price: 230,
    isVeg: false,
    description:
      'Slow-cooked earthen-pot style chicken curry simmered with whole spices, yogurt, roasted onions, and cream.',
    image: IMG.chickenHandi,
  },
  {
    id: 'chicken-hyderabadi',
    name: 'Chicken Hyderabadi',
    bengaliName: 'চিকেন হায়দ্রাবাদী',
    category: 'Non-Veg Curries',
    price: 200,
    isVeg: false,
    description:
      'Aromatic royal Deccan-style spiced chicken cooked in a lush herb, roasted nut, and browned-onion gravy.',
    image: IMG.chickenHandi,
  },
  {
    id: 'chicken-kadai',
    name: 'Chicken Kadai',
    bengaliName: 'চিকেন কড়াই',
    category: 'Non-Veg Curries',
    price: 190,
    isVeg: false,
    description:
      'Robust chicken curry tossed with freshly crushed coriander seeds, diced capsicum, onions, and spiced tomato masala.',
    image: IMG.chickenKosha,
  },
  {
    id: 'chicken-bharta',
    name: 'Chicken Bharta',
    bengaliName: 'চিকেন ভর্তা',
    category: 'Non-Veg Curries',
    price: 190,
    isVeg: false,
    description:
      'Kolkata dhaba-style shredded chicken simmered in a rich, buttery cashew-tomato gravy topped with boiled egg and cream.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'chicken-do-pyaza',
    name: 'Chicken Do Pyaza',
    bengaliName: 'চিকেন দো পিয়াজা',
    category: 'Non-Veg Curries',
    price: 180,
    isVeg: false,
    description:
      'Tender chicken cooked with a double infusion of sweet caramelized onions and crisp sautéed onion petals.',
    image: IMG.chickenHandi,
  },
  {
    id: 'chilli-chicken',
    name: 'Chilli Chicken',
    bengaliName: 'চিলি চিকেন',
    category: 'Non-Veg Curries',
    price: 160,
    isVeg: false,
    description:
      'Juicy boneless chicken tossed in a savory soy-chili garlic gravy with charred bell peppers and green chilies.',
    image: IMG.chilliChicken,
  },
  {
    id: 'chicken-curry',
    name: 'Chicken Curry',
    bengaliName: 'চিকেন কারি',
    category: 'Non-Veg Curries',
    price: 130,
    isVeg: false,
    description:
      'Homestyle spiced chicken curry with aromatic onion-tomato gravy — comforting alongside steam rice or roti.',
    image: IMG.chickenHandi,
  },
  {
    id: 'chicken-chaap',
    name: 'Chicken Chaap',
    bengaliName: 'চিকেন চাপ',
    category: 'Non-Veg Curries',
    price: 130,
    isVeg: false,
    description:
      'Kolkata Mughlai classic: slow-cooked marinated chicken leg piece in a rich poppy-seed, cashew, and kewra gravy.',
    image: IMG.chickenKosha,
  },
  {
    id: 'mutton-butter-masala',
    name: 'Mutton Butter Masala',
    bengaliName: 'মটন বাটার মশলা',
    category: 'Non-Veg Curries',
    price: 350,
    isVeg: false,
    description:
      'Slow-tenderized mutton simmered in a sumptuous butter-tomato makhani sauce with warm spices.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'mutton-handi',
    name: 'Mutton Handi',
    bengaliName: 'মটন হান্ডি',
    category: 'Non-Veg Curries',
    price: 350,
    isVeg: false,
    description:
      'Traditional slow-braised handi mutton infused with whole spices, browned onions, and rich, thick gravy.',
    image: IMG.chickenHandi,
  },
  {
    id: 'mutton-do-pyaza',
    name: 'Mutton Do Pyaza',
    bengaliName: 'মটন দো পিয়াজা',
    category: 'Non-Veg Curries',
    price: 340,
    isVeg: false,
    description:
      'Succulent mutton chunks cooked slowly with sweet caramelized onions, crushed spices, and crisp onion petals.',
    image: IMG.chickenKosha,
  },
  {
    id: 'mutton-kosha',
    name: 'Mutton Kosha',
    bengaliName: 'মটন কষা',
    category: 'Non-Veg Curries',
    price: 260,
    isVeg: false,
    description:
      'Signature Bengali slow-cooked dark caramelized mutton kosha bursting with aromatic mustard oil and garam masala notes.',
    image: IMG.chickenKosha,
  },
  {
    id: 'egg-chana',
    name: 'Egg Chana',
    bengaliName: 'এগ চানা',
    category: 'Non-Veg Curries',
    price: 150,
    isVeg: false,
    description:
      'Hearty spiced chickpea masala cooked with scrambled egg, roasted cumin, ginger juliennes, and fresh coriander.',
    image: IMG.chickenHandi,
  },
  {
    id: 'egg-butter-tadka',
    name: 'Egg Butter Tadka',
    bengaliName: 'এগ বাটার তড়কা',
    category: 'Non-Veg Curries',
    price: 130,
    isVeg: false,
    description:
      'Dhaba-style whole green moong dal slow-simmered with scrambled egg, garlic-chili tempering, and generous butter.',
    image: IMG.chickenHandi,
  },

  // --------------------------------------------------------------------------
  // 7. VEG & PANEER CURRIES (11 ITEMS)
  // --------------------------------------------------------------------------
  {
    id: 'paneer-do-pyaza',
    name: 'Paneer Do Pyaza',
    bengaliName: 'পনির দো পিয়াজা',
    category: 'Veg & Paneer Curries',
    price: 280,
    isVeg: true,
    description:
      'Soft malai paneer cubes cooked with double-layered caramelized onions, bell peppers, and aromatic spices.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'paneer-hyderabadi',
    name: 'Paneer Hyderabadi',
    bengaliName: 'পনির হায়দ্রাবাদী',
    category: 'Veg & Paneer Curries',
    price: 250,
    isVeg: true,
    description:
      'Cottage cheese simmered in a rich, herbaceous Hyderabadi gravy blended with fresh greens, nuts, and whole spices.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'mushroom-do-pyaza',
    name: 'Mushroom Do Pyaza',
    bengaliName: 'মাশরুম দো পিয়াজা',
    category: 'Veg & Paneer Curries',
    price: 240,
    isVeg: true,
    description:
      'Tender button mushrooms sautéed with double onions, tomatoes, and freshly ground North Indian masala.',
    image: IMG.chickenHandi,
  },
  {
    id: 'chilli-paneer',
    name: 'Chilli Paneer',
    bengaliName: 'চিলি পনির',
    category: 'Veg & Paneer Curries',
    price: 230,
    isVeg: true,
    description:
      'Golden-seared paneer cubes tossed with crisp capsicum, onions, garlic, and spicy Indo-Chinese soy-chili sauce.',
    image: IMG.chilliChicken,
  },
  {
    id: 'chilli-mushroom',
    name: 'Chilli Mushroom',
    bengaliName: 'চিলি মাশরুম',
    category: 'Veg & Paneer Curries',
    price: 230,
    isVeg: true,
    description:
      'Succulent mushrooms wok-tossed in tangy chili-garlic gravy with spring onions and bell peppers.',
    image: IMG.chilliChicken,
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala',
    category: 'Veg & Paneer Curries',
    price: 200,
    isVeg: true,
    isBestseller: true,
    description:
      'Fresh cottage cheese cubes simmered in a velvety tomato, butter, and cashew gravy finished with cream and kasuri methi.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'mushroom-butter-masala',
    name: 'Mushroom Butter Masala',
    category: 'Veg & Paneer Curries',
    price: 200,
    isVeg: true,
    description:
      'Juicy button mushrooms folded into our signature mildly spiced creamy tomato-butter makhani gravy.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'chana-paneer',
    name: 'Chana Paneer',
    bengaliName: 'চানা পনির',
    category: 'Veg & Paneer Curries',
    price: 200,
    isVeg: true,
    description:
      'Wholesome Kabuli chickpeas and soft paneer cubes slow-cooked in a richly spiced onion-tomato masala.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'matar-paneer',
    name: 'Matar Paneer',
    bengaliName: 'মটর পনির',
    category: 'Veg & Paneer Curries',
    price: 200,
    isVeg: true,
    description:
      'Sweet green peas and tender cottage cheese simmered in a classic, homestyle spiced tomato-onion curry.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'mix-veg',
    name: 'Mix Veg',
    bengaliName: 'মিক্স ভেজ',
    category: 'Veg & Paneer Curries',
    price: 140,
    isVeg: true,
    description:
      'Medley of fresh seasonal vegetables cooked gently with aromatic North Indian spices and light gravy.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'chana-masala',
    name: 'Chana Masala',
    bengaliName: 'চানা মশলা',
    category: 'Veg & Paneer Curries',
    price: 120,
    isVeg: true,
    description:
      'Tangy, spiced Punjabi-style chickpeas simmered with ginger, roasted cumin, and fresh coriander.',
    image: IMG.chickenHandi,
  },

  // --------------------------------------------------------------------------
  // 8. ROTI & NAAN (7 ITEMS)
  // --------------------------------------------------------------------------
  {
    id: 'rumali-plain-roti',
    name: 'Rumali Plain Roti',
    bengaliName: 'প্লেন রুটি',
    category: 'Roti & Naan',
    price: 20,
    isVeg: true,
    portion: '1 Piece',
    description:
      'Paper-thin, hand-stretched soft rumali flatbread cooked fresh on an inverted griddle.',
    image: IMG.royalFeastNaan,
  },
  {
    id: 'rumali-butter-roti',
    name: 'Rumali Butter Roti',
    bengaliName: 'বাটার রুটি',
    category: 'Roti & Naan',
    price: 30,
    isVeg: true,
    portion: '1 Piece',
    description:
      'Delicate hand-stretched rumali roti brushed warm with melted butter.',
    image: IMG.royalFeastNaan,
  },
  {
    id: 'plain-tandoori-roti',
    name: 'Plain Tandoori Roti',
    bengaliName: 'প্লেন তন্দুরি রুটি',
    category: 'Roti & Naan',
    price: 25,
    isVeg: true,
    portion: '1 Piece',
    description:
      'Whole-wheat flatbread baked crisp and smoky against the hot clay tandoor wall.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'butter-tandoori-roti',
    name: 'Butter Tandoori Roti',
    bengaliName: 'বাটার তন্দুরি রুটি',
    category: 'Roti & Naan',
    price: 30,
    isVeg: true,
    portion: '1 Piece',
    description:
      'Smoky clay-oven tandoori roti generously finished with warm melted butter.',
    image: IMG.paneerButterMasala,
  },
  {
    id: 'plain-naan',
    name: 'Plain Naan',
    bengaliName: 'প্লেন নান',
    category: 'Roti & Naan',
    price: 40,
    isVeg: true,
    portion: '1 Piece',
    description:
      'Soft, pillowy leavened flatbread baked fresh in the tandoor until lightly blistered.',
    image: IMG.chickenKosha,
  },
  {
    id: 'butter-naan',
    name: 'Butter Naan',
    bengaliName: 'বাটার নান',
    category: 'Roti & Naan',
    price: 50,
    isVeg: true,
    portion: '1 Piece',
    description:
      'Fluffy tandoor-baked naan glazed generously with rich melted butter.',
    image: IMG.royalFeastNaan,
  },
  {
    id: 'garlic-naan',
    name: 'Garlic Naan',
    bengaliName: 'গার্লিক নান',
    category: 'Roti & Naan',
    price: 60,
    isVeg: true,
    portion: '1 Piece',
    description:
      'Aromatic tandoor-baked naan topped with finely minced roasted garlic, fresh coriander, and butter.',
    image: IMG.paneerButterMasala,
  },
];

/**
 * Resolves a stored cart item ID back into a MenuItem (supporting both regular
 * dishes and Half/Full variant IDs like 'chicken-biryani-half').
 */
export function resolveCartItemById(id: string): MenuItem | undefined {
  for (const item of MENU_ITEMS) {
    if (item.variants && item.variants.length > 0) {
      const matchedVariant = item.variants.find((variant) => variant.id === id);
      if (matchedVariant) {
        return {
          ...item,
          id: matchedVariant.id,
          name: `${item.name} (${matchedVariant.label})`,
          price: matchedVariant.price,
          portion: matchedVariant.portion,
          image: matchedVariant.image || item.image,
          variants: undefined,
        };
      }
    }
    if (item.id === id) {
      return item;
    }
  }
  return undefined;
}
