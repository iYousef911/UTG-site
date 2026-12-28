export interface GuideItem {
  name: string;
  meta: string;
  noteEn: string;
  noteAr: string;
  image?: string;
  imageCredit?: string;
}

export interface GuideProduct {
  name: string;
  asin: string;
  image: string;
  priceSar: string;
  rating: string;
  reviews: string;
  blurbEn: string;
  blurbAr: string;
}

export interface Guide {
  slug: string;
  titleEn: string;
  titleAr: string;
  description: string;
  kicker: string;
  introEn: string[];
  introAr: string[];
  items: GuideItem[];
  related: string[];
  affiliate?: boolean;
  products?: GuideProduct[];
}

export const GUIDES_UPDATED = "2026-12-28";

export const guides: Guide[] = [
  {
    slug: "game-releases-january-2027",
    titleEn: "January 2027 Game Releases",
    titleAr: "إصدارات ألعاب يناير 2027",
    description:
      "January 2027 game release calendar: Stranger Than Heaven, Metroid Ravenous, Witchbrook, Until Dawn 2 and Tropico 7, with dates to track in UTG.",
    kicker: "Release calendar",
    introEn: [
      "January 2027 is stacked: five notable launches land in a single month, and four of them share the same day. If you only wishlist a few games this winter, this is the short list to start with — a crime drama from the Like a Dragon studio, a new 2D Metroid, a cozy witch-life sim, a horror sequel and a city-builder with a tropical twist.",
      "Save the dates below, then follow the games in UTG so a countdown and launch-day alert do the remembering for you. Release dates can move, so treat this calendar as a plan, not a promise, and check the publisher or store page as each launch gets close.",
    ],
    introAr: [
      "يناير 2027 شهر مزدحم: خمس إصدارات مهمة في شهر واحد، وأربع منها في نفس اليوم. القائمة تجمع دراما جريمة، ومغامرة Metroid جديدة، ولعبة ساحرة هادئة، وجزء رعب جديد، ولعبة بناء مدن.",
      "احفظ التواريخ وتابع الألعاب في تطبيق UTG ليصلك تنبيه يوم الإصدار. التواريخ قابلة للتغيير، فتحقق من صفحة الناشر أو المتجر قبل الإطلاق.",
    ],
    items: [
      { name: "Stranger Than Heaven", meta: "Jan 15, 2027", noteEn: "RGG Studio's period crime drama kicks off the month — one for Like a Dragon fans.", noteAr: "دراما جريمة تاريخية من استوديو Like a Dragon تفتتح الشهر." , image: "/assets/games/stranger-than-heaven.jpg", imageCredit: "Image: SEGA / Ryu Ga Gotoku Studio press kit" },
      { name: "Metroid Ravenous", meta: "Jan 28, 2027 · Switch 2", noteEn: "A new 2D Metroid adventure and the month's biggest Nintendo release.", noteAr: "مغامرة Metroid ثنائية الأبعاد جديدة وأبرز إصدار نينتندو في الشهر." },
      { name: "Witchbrook", meta: "Jan 28, 2027", noteEn: "A cozy witch-school life sim for players who want a slower January.", noteAr: "لعبة حياة هادئة في مدرسة ساحرات لمن يفضل إيقاعًا أبطأ." , image: "/assets/games/witchbrook.jpg", imageCredit: "Image: Chucklefish press kit" },
      { name: "Until Dawn 2", meta: "Jan 28, 2027", noteEn: "The choice-driven horror series returns — expect branching scares and hard decisions.", noteAr: "عودة سلسلة الرعب القائمة على القرارات، مع نهايات متفرعة." },
      { name: "Tropico 7", meta: "Jan 28, 2027", noteEn: "El Presidente is back: build, rule and occasionally misrule your island nation.", noteAr: "عودة لعبة بناء وإدارة الجزر الشهيرة بجزء جديد." },
    ],
    related: ["biggest-games-2027", "upcoming-horror-games-2027", "cozy-games"],
    affiliate: true,
    products: [
      {
        name: "PlayStation DualSense Wireless Controller (KSA, White)",
        asin: "B0CSKR81S2",
        image: "/assets/products/B0CSKR81S2.jpg",
        priceSar: "SAR 318.26",
        rating: "4.5",
        reviews: "3,132",
        blurbEn: "A spare DualSense so a second player — or a dead battery — never stops launch day.",
        blurbAr: "يد DualSense إضافية عشان لاعب ثاني أو بطارية فاضية ما يوقفون يوم الإصدار.",
      },
      {
        name: "Razer BlackShark V2 X Gaming Headset",
        asin: "B086PKMZ21",
        image: "/assets/products/B086PKMZ21.jpg",
        priceSar: "SAR 159.29",
        rating: "4.0",
        reviews: "19,562",
        blurbEn: "Lightweight 7.1 surround headset for PC, PS5 and Switch at a budget price.",
        blurbAr: "سماعة خفيفة بصوت محيطي 7.1 للكمبيوتر وPS5 وسويتش بسعر اقتصادي.",
      },
      {
        name: "WD_BLACK SN7100 NVMe SSD 1TB",
        asin: "B0DN7CYYSD",
        image: "/assets/products/B0DN7CYYSD.jpg",
        priceSar: "SAR 669.96",
        rating: "4.8",
        reviews: "3,060",
        blurbEn: "Fast Gen4 storage for PC and handhelds — room for a month of new installs.",
        blurbAr: "تخزين Gen4 سريع للكمبيوتر والأجهزة المحمولة — مساحة تكفي إصدارات شهر كامل.",
      },
    ],
  },
  {
    slug: "biggest-games-2027",
    titleEn: "Biggest Upcoming Games of 2027",
    titleAr: "أكبر ألعاب 2027 المنتظرة",
    description:
      "The biggest upcoming games of 2027 with release dates: Persona 4 Revival, Fable, Final Fantasy VII Revelation, God of War Laufey and Resident Evil Veronica.",
    kicker: "Most anticipated",
    introEn: [
      "2027 is shaping up to be a landmark year: a beloved JRPG remake, the return of Fable, the finale of the Final Fantasy VII remake trilogy, a new God of War chapter and a Resident Evil remake all land in the same twelve months. This is the shortlist most players will build their year around.",
      "Wishlist the ones that fit your platforms now, because several of these will dominate release weeks and pre-order bonuses tend to disappear early. Follow them in UTG for countdowns and price alerts, and remember that big-game dates are the ones most likely to shift — verify before you book time off.",
    ],
    introAr: [
      "2027 سنة استثنائية للألعاب: ريميك JRPG محبوب، وعودة Fable، وخاتمة ثلاثية Final Fantasy VII، وفصل جديد من God of War، وريميك Resident Evil — كلها في سنة واحدة.",
      "ضيف ما يناسب منصاتك لقائمة الأمنيات وتابعه في UTG للعد التنازلي وتنبيهات الأسعار، وتذكر أن تواريخ الألعاب الكبيرة هي الأكثر عرضة للتأجيل.",
    ],
    items: [
      { name: "Persona 4 Revival", meta: "Feb 18, 2027", noteEn: "Atlus remakes its beloved small-town mystery RPG for a new generation.", noteAr: "ريميك للعبة تقمّص أدوار وغموض محبوبة من Atlus." , image: "/assets/games/persona-4-revival.jpg", imageCredit: "Image: ATLUS / SEGA press kit" },
      { name: "Fable", meta: "Feb 23, 2027", noteEn: "Playground's fantasy reboot brings Albion back with modern open-world RPG scale.", noteAr: "عودة عالم Albion في إعادة إطلاق طموحة للسلسلة." },
      { name: "Final Fantasy VII Revelation", meta: "Apr 8, 2027", noteEn: "The final part of the FFVII remake trilogy — the story's long-awaited conclusion.", noteAr: "الجزء الأخير من ثلاثية ريميك Final Fantasy VII." , image: "/assets/games/final-fantasy-vii-revelation.jpg", imageCredit: "Image: Square Enix press kit" },
      { name: "God of War Laufey", meta: "May 20, 2027 · PS5", noteEn: "A new God of War chapter putting Faye at the center of the saga.", noteAr: "فصل جديد من God of War يضع Faye في قلب القصة." },
      { name: "Resident Evil Veronica", meta: "2027", noteEn: "Capcom's remake of the Code: Veronica chapter, dated only to the year so far.", noteAr: "ريميك Capcom لفصل Code: Veronica، بلا يوم محدد بعد." },
    ],
    related: ["upcoming-rpg-games-2027", "upcoming-ps5-games-2027", "game-releases-january-2027"],
    affiliate: true,
    products: [
      {
        name: "PlayStation DualSense Edge Wireless Controller",
        asin: "B0BSYFB99D",
        image: "/assets/products/B0BSYFB99D.jpg",
        priceSar: "SAR 875",
        rating: "4.2",
        reviews: "44,317",
        blurbEn: "Sony's pro controller with back buttons and adjustable triggers for the year's biggest launches.",
        blurbAr: "يد سوني الاحترافية بأزرار خلفية وزنادات قابلة للتعديل لأكبر إصدارات السنة.",
      },
      {
        name: "Razer BlackShark V3 Pro Wireless ANC Headset (Xbox)",
        asin: "B0F8S274PX",
        image: "/assets/products/B0F8S274PX.jpg",
        priceSar: "SAR 1,089",
        rating: "4.3",
        reviews: "152",
        blurbEn: "Flagship wireless ANC headset that also works with PC, PS5 and Switch.",
        blurbAr: "سماعة لاسلكية رائدة بعزل ضوضاء، وتشتغل أيضًا مع الكمبيوتر وPS5 وسويتش.",
      },
      {
        name: "Samsung 990 PRO 2TB NVMe SSD",
        asin: "B0B9C4DKKG",
        image: "/assets/products/B0B9C4DKKG.jpg",
        priceSar: "SAR 2,042.01",
        rating: "4.6",
        reviews: "7,930",
        blurbEn: "2TB of flagship PC storage — stop deleting games before every big release.",
        blurbAr: "2 تيرابايت تخزين رائد للكمبيوتر — بلا حذف ألعاب قبل كل إصدار كبير.",
      },
    ],
  },
  {
    slug: "upcoming-ps5-games-2027",
    titleEn: "Upcoming PS5 Games 2027",
    titleAr: "ألعاب PS5 قادمة 2027",
    description:
      "Upcoming PS5 games in 2027 with release dates: Metro 2039, Tomb Raider: Legacy of Atlantis, Persona 4 Revival, Fable and God of War Laufey.",
    kicker: "PlayStation 5",
    introEn: [
      "PlayStation 5 owners get a strong first half of 2027: a post-apocalyptic shooter, Lara Croft's return, a flagship JRPG remake and Fable all arrive before spring, with a new God of War chapter closing the run in May. Few consoles have a better five-game stretch on the calendar.",
      "Use this list to plan your wishlist and your budget — five full-price launches in four months adds up. Track each game in UTG for launch alerts and price-drop notifications, and double-check dates on the PlayStation Store as release weeks approach.",
    ],
    introAr: [
      "النصف الأول من 2027 قوي لملّاك بلايستيشن 5: لعبة تصويب بعد نهاية العالم، وعودة Lara Croft، وريميك JRPG كبير، وFable، ثم فصل God of War جديد في مايو.",
      "استخدم القائمة لتخطيط قائمة أمنياتك وميزانيتك، وتابع كل لعبة في UTG لتنبيهات الإصدار وانخفاض الأسعار.",
    ],
    items: [
      { name: "Metro 2039", meta: "Feb 4, 2027", noteEn: "The Metro series returns to its tunnels with a new chapter of survival horror FPS.", noteAr: "عودة سلسلة Metro بفصل جديد من التصويب والرعب والبقاء."  , image: "/assets/games/metro-2039.jpg", imageCredit: "Image: Deep Silver / 4A Games press kit" },
      { name: "Tomb Raider: Legacy of Atlantis", meta: "Feb 12, 2027", noteEn: "Lara Croft reimagines the original Atlantis adventure for modern hardware.", noteAr: "إعادة تصور لمغامرة أتلانتس الأصلية مع Lara Croft." },
      { name: "Persona 4 Revival", meta: "Feb 18, 2027", noteEn: "A full remake of the Inaba mystery, ideal for both fans and first-timers.", noteAr: "ريميك كامل لغموض Inaba، مناسب للمعجبين والجدد."  , image: "/assets/games/persona-4-revival.jpg", imageCredit: "Image: ATLUS / SEGA press kit" },
      { name: "Fable", meta: "Feb 23, 2027", noteEn: "Albion's reboot also lands on PS5 — a rare day-one treat for PlayStation players.", noteAr: "إعادة إطلاق Fable تصل بلايستيشن 5 أيضًا من أول يوم." },
      { name: "God of War Laufey", meta: "May 20, 2027", noteEn: "The PS5 headliner of the season, centered on Faye's story.", noteAr: "أبرز إصدار PS5 في الموسم، يتمحور حول قصة Faye." },
    ],
    related: ["biggest-games-2027", "upcoming-xbox-games-2027", "upcoming-rpg-games-2027"],
    affiliate: true,
    products: [
      {
        name: "PlayStation DualSense Wireless Controller (KSA, White)",
        asin: "B0CSKR81S2",
        image: "/assets/products/B0CSKR81S2.jpg",
        priceSar: "SAR 318.26",
        rating: "4.5",
        reviews: "3,132",
        blurbEn: "A spare DualSense so a second player — or a dead battery — never stops launch day.",
        blurbAr: "يد DualSense إضافية عشان لاعب ثاني أو بطارية فاضية ما يوقفون يوم الإصدار.",
      },
      {
        name: "Crucial P310 1TB PS5 SSD with Heatsink",
        asin: "B0DQ9K7S1Q",
        image: "/assets/products/B0DQ9K7S1Q.jpg",
        priceSar: "SAR 952.70",
        rating: "4.8",
        reviews: "705",
        blurbEn: "PS5-ready internal SSD with heatsink, up to 7,100 MB/s for faster loads.",
        blurbAr: "قرص داخلي جاهز لـPS5 مع مشتت حرارة وسرعة حتى 7100 ميجا/ثانية.",
      },
      {
        name: "OIVO PS5 Controller Charging Dock",
        asin: "B08S3FMVV7",
        image: "/assets/products/B08S3FMVV7.jpg",
        priceSar: "SAR 62.09",
        rating: "4.4",
        reviews: "19,477",
        blurbEn: "Fast-charging dock for two DualSense controllers — always charged, always in place.",
        blurbAr: "قاعدة شحن سريع ليدتين DualSense — مشحونة دائمًا وفي مكانها دائمًا.",
      },
    ],
  },
  {
    slug: "upcoming-xbox-games-2027",
    titleEn: "Upcoming Xbox & Game Pass Games 2027",
    titleAr: "ألعاب Xbox وGame Pass قادمة 2027",
    description:
      "Upcoming Xbox Series X|S games in 2027, including reported Game Pass day-one titles Stranger Than Heaven, Persona 4 Revival and Fable.",
    kicker: "Xbox Series X|S",
    introEn: [
      "Xbox players have one of the best-value calendars of 2027: three of the year's biggest releases are reported to join Game Pass on day one, which turns a subscription into a launch-day library. Add Metro 2039 and the FFVII finale and the first half of the year is covered.",
      "Game Pass line-ups can change by region and tier, so confirm availability in the Xbox app before launch week. Follow these games in UTG to get release alerts either way, and to catch price drops if you would rather own them.",
    ],
    introAr: [
      "تقويم إكس بوكس في 2027 من الأفضل قيمة: ثلاث من أكبر إصدارات السنة متوقع وصولها إلى Game Pass من أول يوم، إضافة إلى Metro 2039 وخاتمة FFVII.",
      "مكتبة Game Pass قد تختلف حسب المنطقة والباقة، فتحقق من تطبيق Xbox قبل أسبوع الإصدار، وتابع الألعاب في UTG للتنبيهات.",
    ],
    items: [
      { name: "Stranger Than Heaven", meta: "Jan 15, 2027 · GP", noteEn: "Reported Game Pass day one: RGG Studio's period crime drama.", noteAr: "متوقع على Game Pass من أول يوم: دراما جريمة تاريخية."  , image: "/assets/games/stranger-than-heaven.jpg", imageCredit: "Image: SEGA / Ryu Ga Gotoku Studio press kit" },
      { name: "Metro 2039", meta: "Feb 4, 2027", noteEn: "Survival-horror FPS in the Metro tunnels, wishlist it for a price alert.", noteAr: "تصويب ورعب وبقاء في أنفاق Metro."  , image: "/assets/games/metro-2039.jpg", imageCredit: "Image: Deep Silver / 4A Games press kit" },
      { name: "Persona 4 Revival", meta: "Feb 18, 2027 · GP", noteEn: "Reported Game Pass day one: the Inaba mystery, fully remade.", noteAr: "متوقع على Game Pass من أول يوم: ريميك غموض Inaba."  , image: "/assets/games/persona-4-revival.jpg", imageCredit: "Image: ATLUS / SEGA press kit" },
      { name: "Fable", meta: "Feb 23, 2027 · GP", noteEn: "Reported Game Pass day one: Playground's Albion reboot.", noteAr: "متوقع على Game Pass من أول يوم: عودة عالم Albion." },
      { name: "Final Fantasy VII Revelation", meta: "Apr 8, 2027", noteEn: "The remake trilogy's finale arrives on Xbox the same day as other platforms.", noteAr: "خاتمة ثلاثية الريميك تصل إكس بوكس في نفس يوم باقي المنصات."  , image: "/assets/games/final-fantasy-vii-revelation.jpg", imageCredit: "Image: Square Enix press kit" },
    ],
    related: ["upcoming-ps5-games-2027", "biggest-games-2027", "steam-wishlist-2027"],
    affiliate: true,
    products: [
      {
        name: "Xbox Core Controller — Carbon Black",
        asin: "B08DF248LD",
        image: "/assets/products/B08DF248LD.jpg",
        priceSar: "SAR 239",
        rating: "4.6",
        reviews: "27,812",
        blurbEn: "The official Xbox controller for Series X|S, PC and mobile — a reliable spare.",
        blurbAr: "يد إكس بوكس الرسمية لـSeries X|S والكمبيوتر والجوال — احتياطية يعتمد عليها.",
      },
      {
        name: "Razer BlackShark V3 Pro Wireless ANC Headset (Xbox)",
        asin: "B0F8S274PX",
        image: "/assets/products/B0F8S274PX.jpg",
        priceSar: "SAR 1,089",
        rating: "4.3",
        reviews: "152",
        blurbEn: "Flagship wireless ANC headset that also works with PC, PS5 and Switch.",
        blurbAr: "سماعة لاسلكية رائدة بعزل ضوضاء، وتشتغل أيضًا مع الكمبيوتر وPS5 وسويتش.",
      },
      {
        name: "WD_BLACK P10 2TB Game Drive for Xbox",
        asin: "B08NDSNVD4",
        image: "/assets/products/B08NDSNVD4.jpg",
        priceSar: "SAR 616.31",
        rating: "4.6",
        reviews: "2,102",
        blurbEn: "2TB external library space for Xbox — note: Series X|S optimized games run from internal/expansion storage.",
        blurbAr: "مساحة مكتبة خارجية 2 تيرابايت لإكس بوكس — ملاحظة: ألعاب Series X|S المحسّنة تعمل من التخزين الداخلي أو بطاقة التوسعة.",
      },
    ],
  },
  {
    slug: "upcoming-switch-2-games-2027",
    titleEn: "Upcoming Nintendo Switch 2 Games 2027",
    titleAr: "ألعاب Nintendo Switch 2 قادمة 2027",
    description:
      "Upcoming Nintendo Switch 2 games in 2027: Metroid Ravenous, Tomb Raider: Legacy of Atlantis, The Duskbloods, FFVII Revelation and Pokémon Winds and Waves.",
    kicker: "Nintendo Switch 2",
    introEn: [
      "Switch 2's 2027 line-up mixes Nintendo's own heavy hitters with major third-party launches arriving day and date. A new Metroid and a new Pokémon generation bookend the year, while Tomb Raider and Final Fantasy VII show how seriously publishers now take the hardware.",
      "If you travel with your Switch, this is a wishlist worth building early — storage fills fast with modern game sizes. Follow each title in UTG for launch alerts, and confirm cartridge versus download details on the eShop before release.",
    ],
    introAr: [
      "تشكيلة سويتش 2 في 2027 تجمع حصريات نينتندو مع إصدارات طرف ثالث كبيرة في نفس يوم باقي المنصات، من Metroid جديدة إلى جيل بوكيمون جديد.",
      "ابنِ قائمة أمنياتك مبكرًا خاصة مع أحجام الألعاب الحديثة، وتابع كل عنوان في UTG لتنبيه يوم الإصدار.",
    ],
    items: [
      { name: "Metroid Ravenous", meta: "Jan 28, 2027", noteEn: "A new 2D Metroid and an early system-seller for Switch 2.", noteAr: "Metroid ثنائية الأبعاد جديدة من أبرز إصدارات الجهاز المبكرة." },
      { name: "Tomb Raider: Legacy of Atlantis", meta: "Feb 12, 2027", noteEn: "Lara's Atlantis remake, portable from day one.", noteAr: "ريميك مغامرة أتلانتس قابل للعب محمولًا من أول يوم." },
      { name: "The Duskbloods", meta: "Mar 18, 2027", noteEn: "FromSoftware's Switch 2 exclusive — the soulslike crowd's reason to own the console.", noteAr: "حصرية FromSoftware على سويتش 2 لعشاق السولز لايك."  , image: "/assets/games/the-duskbloods.jpg", imageCredit: "Image: ©2026 FromSoftware, Inc. — press kit" },
      { name: "Final Fantasy VII Revelation", meta: "Apr 8, 2027", noteEn: "The trilogy finale on the go, same day as every other platform.", noteAr: "خاتمة الثلاثية محمولة، في نفس يوم باقي المنصات."  , image: "/assets/games/final-fantasy-vii-revelation.jpg", imageCredit: "Image: Square Enix press kit" },
      { name: "Pokémon Winds and Waves", meta: "2027", noteEn: "Generation 10 of Pokémon, dated only to the year so far.", noteAr: "الجيل العاشر من بوكيمون، بلا يوم محدد بعد." },
    ],
    related: ["cozy-games", "biggest-games-2027", "games-like-elden-ring"],
    affiliate: true,
    products: [
      {
        name: "Nintendo Switch 2 Carrying Case & Screen Protector (KSA)",
        asin: "B0F4DWGPMY",
        image: "/assets/products/B0F4DWGPMY.jpg",
        priceSar: "SAR 129",
        rating: "4.6",
        reviews: "27",
        blurbEn: "Official Switch 2 case with screen protector — designed for Switch 2 only.",
        blurbAr: "حقيبة Switch 2 الرسمية مع حماية شاشة — مصممة لـSwitch 2 فقط.",
      },
      {
        name: "SanDisk microSD Express 256GB",
        asin: "B0DFQGVLYF",
        image: "/assets/products/B0DFQGVLYF.jpg",
        priceSar: "SAR 285",
        rating: "4.7",
        reviews: "1,198",
        blurbEn: "microSD Express is the card type Switch 2 requires — 256GB at up to 880 MB/s read.",
        blurbAr: "microSD Express هو نوع البطاقة اللي يطلبه Switch 2 — 256GB بسرعة قراءة حتى 880 ميجا/ثانية.",
      },
      {
        name: "Nintendo Switch 2 Pro Controller (KSA)",
        asin: "B0F4DX8WKH",
        image: "/assets/products/B0F4DX8WKH.jpg",
        priceSar: "SAR 359",
        rating: "4.8",
        reviews: "46",
        blurbEn: "The official Switch 2 Pro Controller for long docked sessions.",
        blurbAr: "يد Switch 2 Pro الرسمية لجلسات اللعب الطويلة على القاعدة.",
      },
    ],
  },
  {
    slug: "steam-wishlist-2027",
    titleEn: "Steam Games to Wishlist in 2027",
    titleAr: "ألعاب Steam تستحق قائمة الأمنيات 2027",
    description:
      "PC and Steam games to wishlist in 2027: Witchbrook, Tropico 7, Metro 2039, Fable and Final Fantasy VII Revelation, with release months.",
    kicker: "PC / Steam",
    introEn: [
      "Your Steam wishlist is a price-alert machine: every game you add there can notify you at launch and again at its first discount. These five 2027 releases cover cozy sim, city-building, survival horror, open-world RPG and a JRPG finale — a wishlist with range.",
      "Add them now while you are thinking about it, then follow the same list in UTG to get countdowns on your phone and price tracking across stores. Check each Steam page for system requirements before launch, especially for the bigger RPGs.",
    ],
    introAr: [
      "قائمة أمنيات ستيم آلة تنبيهات أسعار: كل لعبة تضيفها تنبهك عند الإصدار وعند أول تخفيض. هذه الخمس تغطي المحاكاة الهادئة وبناء المدن والرعب وتقمّص الأدوار.",
      "ضيفها الآن وتابع نفس القائمة في UTG للعد التنازلي وتتبّع الأسعار، وتحقق من متطلبات التشغيل في صفحة كل لعبة قبل الإصدار.",
    ],
    items: [
      { name: "Witchbrook", meta: "Jan 2027", noteEn: "Cozy witch-school life sim, perfect wishlist-and-wait material.", noteAr: "محاكاة حياة هادئة في مدرسة ساحرات."  , image: "/assets/games/witchbrook.jpg", imageCredit: "Image: Chucklefish press kit" },
      { name: "Tropico 7", meta: "Jan 2027", noteEn: "Island city-building with dictatorship-flavored humor.", noteAr: "بناء وإدارة جزر بروح السلسلة الساخرة." },
      { name: "Metro 2039", meta: "Feb 2027", noteEn: "Atmospheric survival horror FPS; check your GPU against the requirements.", noteAr: "تصويب ورعب بأجواء قوية؛ تحقق من متطلبات جهازك."  , image: "/assets/games/metro-2039.jpg", imageCredit: "Image: Deep Silver / 4A Games press kit" },
      { name: "Fable", meta: "Feb 2027", noteEn: "Albion's open-world reboot, a headline PC RPG for the year.", noteAr: "إعادة إطلاق عالم Albion، من أبرز ألعاب تقمّص الأدوار على الكمبيوتر." },
      { name: "Final Fantasy VII Revelation", meta: "Apr 2027", noteEn: "Close out the remake trilogy on PC, same day as consoles.", noteAr: "خاتمة ثلاثية الريميك على الكمبيوتر في نفس يوم الكونسول."  , image: "/assets/games/final-fantasy-vii-revelation.jpg", imageCredit: "Image: Square Enix press kit" },
    ],
    related: ["upcoming-xbox-games-2027", "upcoming-rpg-games-2027", "cozy-games"],
    affiliate: true,
    products: [
      {
        name: "JSAUX Steam Deck Carrying Case",
        asin: "B0BRK96DJX",
        image: "/assets/products/B0BRK96DJX.jpg",
        priceSar: "SAR 96.89",
        rating: "4.7",
        reviews: "2,251",
        blurbEn: "Hard-shell Steam Deck case with room for charger and dock.",
        blurbAr: "حقيبة صلبة لـSteam Deck فيها مكان للشاحن والقاعدة.",
      },
      {
        name: "Logitech G502 HERO Gaming Mouse",
        asin: "B07GS6ZB7T",
        image: "/assets/products/B07GS6ZB7T.jpg",
        priceSar: "SAR 124",
        rating: "4.5",
        reviews: "39,738",
        blurbEn: "The classic 25K-sensor mouse with 11 programmable buttons for PC play.",
        blurbAr: "الماوس الكلاسيكي بحساس 25K و11 زرًا قابلًا للبرمجة للعب على الكمبيوتر.",
      },
      {
        name: "Samsung 990 PRO 2TB NVMe SSD",
        asin: "B0B9C4DKKG",
        image: "/assets/products/B0B9C4DKKG.jpg",
        priceSar: "SAR 2,042.01",
        rating: "4.6",
        reviews: "7,930",
        blurbEn: "2TB of flagship PC storage — stop deleting games before every big release.",
        blurbAr: "2 تيرابايت تخزين رائد للكمبيوتر — بلا حذف ألعاب قبل كل إصدار كبير.",
      },
    ],
  },
  {
    slug: "upcoming-rpg-games-2027",
    titleEn: "Best Upcoming RPG Games 2027",
    titleAr: "أفضل ألعاب RPG قادمة 2027",
    description:
      "Best upcoming RPG games of 2027: Persona 4 Revival, Fable, Exodus, Final Fantasy VII Revelation and Kingdom Hearts IV, with release dates.",
    kicker: "RPG picks",
    introEn: [
      "RPG fans may need to clear their calendars — and their backlogs. 2027 stacks a Persona remake, the Fable reboot, a new sci-fi epic in Exodus, the FFVII trilogy finale and, late in the year, Kingdom Hearts IV. That is hundreds of hours of questing in one calendar year.",
      "Pace yourself: wishlist all five, then use UTG countdowns to decide which launch week gets your time and which waits for a sale. Long RPGs discount predictably, so a price alert can save real money if you are patient.",
    ],
    introAr: [
      "عشاق تقمّص الأدوار أمام سنة مزدحمة: ريميك Persona، وعودة Fable، وملحمة خيال علمي جديدة، وخاتمة FFVII، وKingdom Hearts IV آخر السنة — مئات الساعات من اللعب.",
      "ضيف الخمس لقائمتك واستخدم عدّادات UTG لتقرر أي إصدار تلعبه فورًا وأيها ينتظر تخفيضًا.",
    ],
    items: [
      { name: "Persona 4 Revival", meta: "Feb 18, 2027", noteEn: "School life, dungeons and a murder mystery — the JRPG remake to beat.", noteAr: "حياة مدرسية وزنزانات وغموض قتل في ريميك منتظر."  , image: "/assets/games/persona-4-revival.jpg", imageCredit: "Image: ATLUS / SEGA press kit" },
      { name: "Fable", meta: "Feb 23, 2027", noteEn: "Choice-driven British fantasy with Playground's open-world craft.", noteAr: "فانتازيا بريطانية قائمة على القرارات في عالم مفتوح." },
      { name: "Exodus", meta: "Apr 7, 2027", noteEn: "A new sci-fi RPG epic from veterans of the genre.", noteAr: "ملحمة تقمّص أدوار خيال علمي جديدة من مخضرمين في النوع."  , image: "/assets/games/exodus.jpg", imageCredit: "Image: Wizards of the Coast / Archetype Entertainment press kit" },
      { name: "Final Fantasy VII Revelation", meta: "Apr 8, 2027", noteEn: "The remake saga concludes — expect the year's biggest RPG launch week.", noteAr: "خاتمة ملحمة الريميك وأضخم أسبوع إطلاق RPG في السنة."  , image: "/assets/games/final-fantasy-vii-revelation.jpg", imageCredit: "Image: Square Enix press kit" },
      { name: "Kingdom Hearts IV", meta: "Late 2027", noteEn: "Sora's next chapter finally has a window, late in the year.", noteAr: "فصل Sora الجديد أخيرًا له نافذة إصدار آخر السنة."  , image: "/assets/games/kingdom-hearts-iv.jpg", imageCredit: "Image: KINGDOM HEARTS © 2026 Disney. © 2026 Disney/Pixar. Developed by SQUARE ENIX — press kit" },
    ],
    related: ["biggest-games-2027", "games-like-elden-ring", "steam-wishlist-2027"],
    affiliate: true,
    products: [
      {
        name: "Clair Obscur: Expedition 33 (PS5)",
        asin: "B0F5BMSKYY",
        image: "/assets/products/B0F5BMSKYY.jpg",
        priceSar: "SAR 227.36",
        rating: "4.6",
        reviews: "100",
        blurbEn: "The acclaimed turn-based RPG to play while you wait for 2027's big RPGs.",
        blurbAr: "لعبة تقمّص الأدوار الشهيرة بالتناوب، العبها وأنت تنتظر RPGs 2027.",
      },
      {
        name: "Final Fantasy VII Remake + Rebirth Twin Pack (PS5)",
        asin: "B0FV99DPKP",
        image: "/assets/products/B0FV99DPKP.jpg",
        priceSar: "SAR 306.81",
        rating: "4.4",
        reviews: "94",
        blurbEn: "Both FFVII remake chapters in one pack — catch up before Revelation.",
        blurbAr: "جزآ ريميك FFVII في حزمة واحدة — الحق القصة قبل Revelation.",
      },
      {
        name: "Metaphor: ReFantazio (PS5)",
        asin: "B0D2HNL8V9",
        image: "/assets/products/B0D2HNL8V9.jpg",
        priceSar: "SAR 238.33",
        rating: "4.8",
        reviews: "371",
        blurbEn: "Atlus' fantasy RPG from the Persona team — essential while Persona 4 Revival cooks.",
        blurbAr: "RPG فانتازيا من فريق Persona — أساسية وأنت تنتظر Persona 4 Revival.",
      },
    ],
  },
  {
    slug: "games-like-elden-ring",
    titleEn: "Games Like Elden Ring",
    titleAr: "ألعاب تشبه Elden Ring",
    description:
      "Finished Elden Ring? Five soulslike games to play next: Lies of P, Black Myth: Wukong, Sekiro, Dark Souls III and Nioh 2.",
    kicker: "Soulslike picks",
    introEn: [
      "Finishing Elden Ring leaves a specific itch: punishing bosses, build-crafting, and worlds that reward curiosity. These five soulslikes scratch it from different angles — a puppet's dark fairy tale, a Chinese myth action epic, a shinobi duel simulator, the classic that defined the formula, and a loot-driven samurai gauntlet.",
      "All five are out now and discount regularly, so this is a backlog list you can start tonight. Add them to UTG to track prices across stores and get alerted when one drops to your target.",
    ],
    introAr: [
      "بعد إنهاء Elden Ring تبقى رغبة محددة: زعماء صعبون، وبناء شخصيات، وعوالم تكافئ الفضول. هذه الخمس ألعاب سولز لايك تلبيها من زوايا مختلفة.",
      "كلها متوفرة الآن وتُخفّض بانتظام، فضيفها إلى UTG لتتبّع أسعارها وتنبيهك عند وصولها لسعرك المستهدف.",
    ],
    items: [
      { name: "Lies of P", meta: "Soulslike", noteEn: "A dark Pinocchio retelling with weapon-assembly builds and superb boss fights.", noteAr: "إعادة سرد مظلمة لقصة بينوكيو مع قتالات زعماء ممتازة."  , image: "/assets/games/lies-of-p.jpg", imageCredit: "Image: © NEOWIZ / ROUND8 Studio press kit" },
      { name: "Black Myth: Wukong", meta: "Action RPG", noteEn: "Chinese-myth action RPG with spectacular boss encounters.", noteAr: "أكشن وتقمّص أدوار من الأساطير الصينية بقتالات مبهرة." },
      { name: "Sekiro: Shadows Die Twice", meta: "Hardcore", noteEn: "FromSoftware's parry-focused shinobi duel — the purest combat test here.", noteAr: "قتال شينوبي يعتمد على الصد، أصعب اختبار قتال في القائمة."  , image: "/assets/games/sekiro.jpg", imageCredit: "Image: ©2019,2020 FromSoftware, Inc. All rights reserved. — press kit" },
      { name: "Dark Souls III", meta: "Classic", noteEn: "The formula's defining entry, still the best on-ramp to the series.", noteAr: "الجزء الذي عرّف الصيغة وأفضل مدخل للسلسلة."  , image: "/assets/games/dark-souls-iii.jpg", imageCredit: "Image: © BANDAI NAMCO Entertainment Inc. / © 2011-2020 FromSoftware, Inc. — press kit" },
      { name: "Nioh 2", meta: "Fast combat", noteEn: "Samurai soulslike with deep stances, loot and co-op.", noteAr: "سولز لايك ساموراي بوضعيات قتال عميقة ولعب تعاوني."  , image: "/assets/games/nioh-2.jpg", imageCredit: "Image: ©KOEI TECMO GAMES CO., LTD. press kit" },
    ],
    related: ["upcoming-rpg-games-2027", "upcoming-horror-games-2027", "biggest-games-2027"],
    affiliate: true,
    products: [
      {
        name: "Elden Ring: Shadow of the Erdtree Edition (PS5)",
        asin: "B0CW3JPZGD",
        image: "/assets/products/B0CW3JPZGD.jpg",
        priceSar: "SAR 234.94",
        rating: "4.3",
        reviews: "213",
        blurbEn: "The base game plus expansion edition — check DLC voucher region before redeeming.",
        blurbAr: "اللعبة الأساسية مع نسخة الإضافة — تحقق من منطقة قسيمة الـDLC قبل تفعيلها.",
      },
      {
        name: "Lies of P (PS5)",
        asin: "B0BX3PXWRG",
        image: "/assets/products/B0BX3PXWRG.jpg",
        priceSar: "SAR 147.96",
        rating: "4.7",
        reviews: "305",
        blurbEn: "The Pinocchio Souls-like with weapon crafting and a dark Belle Époque city.",
        blurbAr: "لعبة Souls-like بينوكيو مع صناعة أسلحة ومدينة مظلمة أنيقة.",
      },
      {
        name: "Black Myth: Wukong (PS5)",
        asin: "B0DKFDQ767",
        image: "/assets/products/B0DKFDQ767.jpg",
        priceSar: "SAR 269.66",
        rating: "4.6",
        reviews: "496",
        blurbEn: "Boss-rush action RPG rooted in Journey to the West.",
        blurbAr: "أكشن RPG معارك زعماء مستوحاة من رحلة إلى الغرب.",
      },
    ],
  },
  {
    slug: "upcoming-horror-games-2027",
    titleEn: "Upcoming Horror Games 2027",
    titleAr: "ألعاب رعب قادمة 2027",
    description:
      "Upcoming horror games in 2027: Until Dawn 2, Metro 2039, Grave Seasons, Resident Evil Veronica and ONTOS, with release dates to track.",
    kicker: "Horror picks",
    introEn: [
      "Horror fans get variety in 2027: a choice-driven slasher sequel, post-apocalyptic tunnel dread, a farming sim with a murder mystery underneath, a Resident Evil remake and a strange new nightmare in ONTOS. Whatever flavor of fear you prefer, the calendar has it.",
      "Two of these dates come from a single roundup source so far, so treat Grave Seasons and ONTOS as provisional until publishers confirm. Follow the list in UTG and we will keep the countdowns honest as dates firm up.",
    ],
    introAr: [
      "رعب 2027 متنوع: جزء ثانٍ قائم على القرارات، ورعب أنفاق ما بعد الكارثة، ومحاكاة مزرعة تحتها لغز قتل، وريميك Resident Evil، وكابوس جديد غريب.",
      "تاريخا Grave Seasons وONTOS من مصدر واحد حتى الآن، فاعتبرهما مؤقتين حتى تأكيد الناشرين، وتابع القائمة في UTG.",
    ],
    items: [
      { name: "Until Dawn 2", meta: "Jan 28, 2027", noteEn: "Branching-choice horror returns; every decision can kill a character.", noteAr: "عودة رعب القرارات المتفرعة حيث كل اختيار قد يقتل شخصية." },
      { name: "Metro 2039", meta: "Feb 4, 2027", noteEn: "Claustrophobic tunnels, scarce ammo and things in the dark.", noteAr: "أنفاق خانقة وذخيرة شحيحة وأشياء تتحرك في الظلام."  , image: "/assets/games/metro-2039.jpg", imageCredit: "Image: Deep Silver / 4A Games press kit" },
      { name: "Grave Seasons", meta: "Mar 9, 2027", noteEn: "Cozy farming by day, murder mystery by night — date to verify.", noteAr: "مزرعة هادئة نهارًا ولغز قتل ليلًا — التاريخ يحتاج تأكيدًا."  , image: "/assets/games/grave-seasons.jpg", imageCredit: "Image: Blumhouse Games press kit" },
      { name: "Resident Evil Veronica", meta: "2027", noteEn: "Capcom remakes the Code: Veronica chapter for modern platforms.", noteAr: "ريميك Capcom لفصل Code: Veronica للمنصات الحديثة." },
      { name: "ONTOS", meta: "2027", noteEn: "A surreal new horror project, dated only to the year — verify before launch.", noteAr: "مشروع رعب سريالي جديد بلا يوم محدد — تحقق قبل الإصدار." },
    ],
    related: ["game-releases-january-2027", "games-like-elden-ring", "biggest-games-2027"],
    affiliate: true,
    products: [
      {
        name: "Resident Evil 4 Gold Edition (PS5)",
        asin: "B0CV7Z6M8K",
        image: "/assets/products/B0CV7Z6M8K.jpg",
        priceSar: "SAR 135",
        rating: "5.0",
        reviews: "8",
        blurbEn: "The definitive RE4 remake package while Resident Evil Veronica approaches.",
        blurbAr: "نسخة ريميك RE4 الكاملة وأنت تنتظر Resident Evil Veronica.",
      },
      {
        name: "Silent Hill 2 (PS5)",
        asin: "B0CMHHNV2H",
        image: "/assets/products/B0CMHHNV2H.jpg",
        priceSar: "SAR 261",
        rating: "4.6",
        reviews: "318",
        blurbEn: "The acclaimed psychological horror remake — best played with headphones, lights off.",
        blurbAr: "ريميك الرعب النفسي الشهير — يُلعب بسماعات وإضاءة مطفأة.",
      },
      {
        name: "Razer BlackShark V2 X Gaming Headset",
        asin: "B086PKMZ21",
        image: "/assets/products/B086PKMZ21.jpg",
        priceSar: "SAR 159.29",
        rating: "4.0",
        reviews: "19,562",
        blurbEn: "Lightweight 7.1 surround headset for PC, PS5 and Switch at a budget price.",
        blurbAr: "سماعة خفيفة بصوت محيطي 7.1 للكمبيوتر وPS5 وسويتش بسعر اقتصادي.",
      },
    ],
  },
  {
    slug: "cozy-games",
    titleEn: "Cozy Games to Play & Wishlist",
    titleAr: "ألعاب هادئة ومريحة",
    description:
      "Cozy games to play now and wishlist for 2027: Witchbrook, Pokémon Winds and Waves, Stardew Valley, Animal Crossing and Disney Dreamlight Valley.",
    kicker: "Cozy picks",
    introEn: [
      "Not every game needs a boss fight. This cozy list mixes two 2027 releases worth wishlisting — a witch-school life sim and a new Pokémon generation — with three evergreen comfort games you can start tonight and play for hundreds of hours.",
      "Cozy games also make perfect sale targets, since their DLC and bundles discount often. Track them in UTG for price alerts, and follow Witchbrook and Pokémon for launch-day notifications when their dates lock in.",
    ],
    introAr: [
      "ليست كل لعبة بحاجة لقتال زعيم. القائمة تجمع إصدارين قادمين في 2027 مع ثلاث ألعاب راحة خالدة تبدأها الليلة وتلعبها مئات الساعات.",
      "الألعاب الهادئة أهداف تخفيض ممتازة، فتتبّع أسعارها في UTG وتابع الإصدارين القادمين لتنبيه يوم الإطلاق.",
    ],
    items: [
      { name: "Witchbrook", meta: "Jan 28, 2027", noteEn: "Attend witch school, make friends and run your market stall.", noteAr: "ادرس في مدرسة ساحرات، كوّن صداقات وأدر متجرك."  , image: "/assets/games/witchbrook.jpg", imageCredit: "Image: Chucklefish press kit" },
      { name: "Pokémon Winds and Waves", meta: "2027", noteEn: "Generation 10 arrives with a new region to explore at your own pace.", noteAr: "الجيل العاشر بمنطقة جديدة تستكشفها على مهلك." },
      { name: "Stardew Valley", meta: "Play now", noteEn: "The definitive farming life sim, still updated and endlessly replayable.", noteAr: "محاكاة المزرعة والحياة الأشهر، ما زالت تُحدّث وتُعاد."  , image: "/assets/games/stardew-valley.jpg", imageCredit: "Image: © ConcernedApe press kit" },
      { name: "Animal Crossing: New Horizons", meta: "Play now", noteEn: "Build your island village one relaxed day at a time.", noteAr: "ابنِ قريتك على الجزيرة يومًا هادئًا بعد يوم." },
      { name: "Disney Dreamlight Valley", meta: "Play now", noteEn: "A Disney life sim of quests, decorating and character friendships.", noteAr: "محاكاة حياة من ديزني: مهام وتزيين وصداقات مع الشخصيات." },
    ],
    related: ["upcoming-switch-2-games-2027", "steam-wishlist-2027", "small-gaming-room-setup"],
    affiliate: true,
    products: [
      {
        name: "Stardew Valley (Nintendo Switch)",
        asin: "B08FJQBCXY",
        image: "/assets/products/B08FJQBCXY.jpg",
        priceSar: "SAR 193.94",
        rating: "4.8",
        reviews: "519",
        blurbEn: "The cozy farming classic on cartridge — low stock at last check.",
        blurbAr: "لعبة المزرعة الهادئة الكلاسيكية على شريط — مخزون قليل عند آخر فحص.",
      },
      {
        name: "Animal Crossing: New Horizons (Switch, KSA)",
        asin: "B07SL6ZXBL",
        image: "/assets/products/B07SL6ZXBL.jpg",
        priceSar: "SAR 254",
        rating: "4.8",
        reviews: "72,792",
        blurbEn: "Build your island life at your own pace — the cozy benchmark.",
        blurbAr: "ابنِ حياة جزيرتك على مهلك — معيار الألعاب الهادئة.",
      },
      {
        name: "Hello Kitty Island Adventure (Switch)",
        asin: "B0FHQM1NV4",
        image: "/assets/products/B0FHQM1NV4.jpg",
        priceSar: "SAR 168.78",
        rating: "4.8",
        reviews: "131",
        blurbEn: "A gentle island adventure with Sanrio friends, physical edition.",
        blurbAr: "مغامرة جزيرة لطيفة مع أصدقاء Sanrio، نسخة فيزيائية.",
      },
    ],
  },
  {
    slug: "gaming-setup-essentials",
    titleEn: "Gaming Setup Essentials Checklist",
    titleAr: "أساسيات إعدادات القيمنق",
    description:
      "Gaming setup essentials checklist: pro controller, gaming headset, 120Hz monitor or TV, charging dock and cable management for any platform.",
    kicker: "Setup checklist",
    affiliate: true,
    introEn: [
      "A great setup is not about buying everything — it is about removing friction. A controller that never dies mid-session, audio you can actually locate footsteps with, a display that shows the frame rate your console is producing, and cables that disappear. Five upgrades, in priority order.",
      "Work down the list one item at a time and buy during sale events rather than at full price. Set a target price, wait for the drop, and let alerts do the watching — the same habit that saves money on games works for gear.",
    ],
    introAr: [
      "الإعدادات الرائعة ليست شراء كل شيء، بل إزالة الاحتكاك: يد لا تنطفئ وسط الجلسة، وصوت يحدد مواقع الخطوات، وشاشة تُظهر معدل الإطارات الحقيقي، وكيابل تختفي.",
      "تقدّم في القائمة عنصرًا واحدًا كل مرة واشترِ وقت التخفيضات، وحدد سعرًا مستهدفًا وانتظر نزوله.",
    ],
    items: [
      { name: "Pro controller", meta: "Must-have", noteEn: "Back buttons and better sticks are the single biggest feel upgrade.", noteAr: "أزرار خلفية وعصي تحكم أفضل هي أكبر ترقية في الإحساس." },
      { name: "Gaming headset", meta: "Must-have", noteEn: "Clear positional audio beats raw bass for competitive play.", noteAr: "الصوت الاتجاهي الواضح أهم من قوة الباس في اللعب التنافسي." },
      { name: "120Hz monitor / TV", meta: "Upgrade", noteEn: "Unlocks 120fps modes on PS5, Xbox and PC — check HDMI 2.1 support.", noteAr: "يفتح أوضاع 120 إطارًا؛ تحقق من دعم HDMI 2.1." },
      { name: "Charging dock", meta: "Tidy", noteEn: "Controllers always charged, always in the same place.", noteAr: "يدات مشحونة دائمًا وفي مكانها دائمًا." },
      { name: "Cable management", meta: "Tidy", noteEn: "A tray and velcro ties turn cable spaghetti into a clean desk.", noteAr: "صينية وأربطة تحوّل فوضى الكيابل إلى مكتب نظيف." },
    ],
    products: [
      {
        name: "PlayStation DualSense Edge Wireless Controller (KSA)",
        asin: "B0BKQLX36P",
        image: "/assets/products/B0BKQLX36P.jpg",
        priceSar: "SAR 798.77",
        rating: "4.3",
        reviews: "624",
        blurbEn: "Sony's pro controller with remappable back buttons, adjustable triggers and swappable stick modules — the biggest feel upgrade on this list.",
        blurbAr: "يد سوني الاحترافية بأزرار خلفية قابلة للتخصيص وزنادات قابلة للتعديل — أكبر ترقية في إحساس اللعب في القائمة.",
      },
      {
        name: "Razer BlackShark V3 X HyperSpeed Wireless Headset",
        asin: "B0F8S6XT19",
        image: "/assets/products/B0F8S6XT19.jpg",
        priceSar: "SAR 469",
        rating: "4.4",
        reviews: "163",
        blurbEn: "Lightweight 270g wireless headset for PS5 and PC with 2.4GHz and Bluetooth, built for clear positional audio.",
        blurbAr: "سماعة لاسلكية خفيفة (270غ) لبلايستيشن 5 والكمبيوتر باتصال 2.4GHz وبلوتوث وصوت اتجاهي واضح.",
      },
      {
        name: "OIVO PS5 Controller Charging Dock",
        asin: "B08S3FMVV7",
        image: "/assets/products/B08S3FMVV7.jpg",
        priceSar: "SAR 62.09",
        rating: "4.4",
        reviews: "19,477",
        blurbEn: "Fast-charging station for two DualSense controllers, so a charged pad is always waiting in the same spot.",
        blurbAr: "قاعدة شحن سريع ليدتين DualSense، عشان تلقى يد مشحونة جاهزة دائمًا في نفس المكان.",
      },
      {
        name: "SOULWIT Cable Management Kit",
        asin: "B0928VJDZ3",
        image: "/assets/products/B0928VJDZ3.jpg",
        priceSar: "SAR 69",
        rating: "4.6",
        reviews: "8,159",
        blurbEn: "Sleeves, adhesive clips and ties — everything needed to make desk and TV cables disappear in one pass.",
        blurbAr: "أكمام ومشابك لاصقة وأربطة — كل ما تحتاجه لإخفاء كيابل المكتب والتلفزيون مرة واحدة.",
      },
      {
        name: "BenQ EW270Q 27\" QHD 200Hz Gaming Monitor",
        asin: "B0FW6QPF1W",
        image: "/assets/products/B0FW6QPF1W.jpg",
        priceSar: "SAR 699",
        rating: "4.6",
        reviews: "66",
        blurbEn: "27-inch 1440p panel at 200Hz with USB-C — unlocks high-frame-rate modes on PS5, Xbox, Switch 2 and PC.",
        blurbAr: "شاشة 27 بوصة بدقة 1440p وتردد 200Hz مع USB-C — تفتح أوضاع الإطارات العالية على كل المنصات.",
      },
    ],
    related: ["small-gaming-room-setup", "cozy-games", "steam-wishlist-2027"],
  },
  {
    slug: "small-gaming-room-setup",
    titleEn: "Small Gaming Room Setup Ideas",
    titleAr: "إعدادات قيمنق لغرفة صغيرة",
    description:
      "Small gaming room setup ideas that save space: compact desk, wall-mounted shelves, LED light strip, vertical console stand and cable tray.",
    kicker: "Small space ideas",
    affiliate: true,
    introEn: [
      "A small room does not mean a compromised setup — it means every centimeter needs a job. Go vertical with shelves and console stands, keep the desk footprint honest, and use lighting to make the space feel bigger than it is. These five moves work in a bedroom corner or a studio nook.",
      "Measure before you buy anything, especially desk depth for your monitor distance and shelf width for your console's ventilation. Then buy piece by piece during sales; a tidy setup built slowly beats a cluttered one bought in a weekend.",
    ],
    introAr: [
      "الغرفة الصغيرة لا تعني إعدادات ناقصة، بل أن لكل سنتيمتر وظيفة. اتجه عموديًا بالرفوف وقواعد الأجهزة، واستخدم الإضاءة لتبدو المساحة أكبر.",
      "قس قبل الشراء، خاصة عمق المكتب وتهوية الجهاز، ثم اشترِ قطعة قطعة وقت التخفيضات.",
    ],
    items: [
      { name: "Compact desk", meta: "Space-saver", noteEn: "120cm is enough for monitor, console and keyboard if depth is right.", noteAr: "120 سم تكفي للشاشة والجهاز ولوحة المفاتيح بعمق مناسب." },
      { name: "Wall-mounted shelves", meta: "Storage", noteEn: "Games, controllers and collectibles go up, freeing the desk.", noteAr: "الألعاب واليدات والمقتنيات تصعد للجدار وتحرر المكتب." },
      { name: "LED light strip", meta: "Ambience", noteEn: "Bias lighting behind the screen reduces eye strain and looks great.", noteAr: "إضاءة خلف الشاشة تريح العين وتبدو رائعة." },
      { name: "Vertical console stand", meta: "Space-saver", noteEn: "Standing your console halves its footprint — keep vents clear.", noteAr: "إيقاف الجهاز يقلل مساحته للنصف مع إبقاء التهوية مفتوحة." },
      { name: "Cable tray", meta: "No clutter", noteEn: "Under-desk tray hides power strips and chargers completely.", noteAr: "صينية تحت المكتب تخفي المشتركات والشواحن تمامًا." },
    ],
    products: [
      {
        name: "Govee RGBIC LED Strip Light 5m (Smart WiFi)",
        asin: "B09BVGTS8Y",
        image: "/assets/products/B09BVGTS8Y.jpg",
        priceSar: "SAR 111.99",
        rating: "4.5",
        reviews: "631",
        blurbEn: "App- and voice-controlled bias lighting for behind your screen — easier on the eyes and instantly makes a small room feel like a setup.",
        blurbAr: "إضاءة خلف الشاشة تتحكم بها بالتطبيق والصوت — تريح العين وتحوّل الغرفة الصغيرة إلى إعدادات قيمنق.",
      },
      {
        name: "VASAGLE Wall Shelves (Set of 3)",
        asin: "B07NPKD6GM",
        image: "/assets/products/B07NPKD6GM.jpg",
        priceSar: "SAR 88.99",
        rating: "4.6",
        reviews: "5,450",
        blurbEn: "Three floating shelves that move games, controllers and collectibles up the wall and off your desk.",
        blurbAr: "ثلاثة رفوف عائمة تنقل الألعاب واليدات والمقتنيات إلى الجدار وتحرر سطح مكتبك.",
      },
      {
        name: "VASAGLE Electric Height-Adjustable Desk 100×60 cm",
        asin: "B0FHK4VWX2",
        image: "/assets/products/B0FHK4VWX2.jpg",
        priceSar: "SAR 467.99",
        rating: "4.6",
        reviews: "739",
        blurbEn: "A compact height-adjustable desk with a small 100×60 cm footprint — not gaming-branded, just the right size for a corner setup, with memory height presets.",
        blurbAr: "مكتب مدمج قابل لتعديل الارتفاع كهربائيًا بمساحة صغيرة 100×60 سم — ليس مكتب قيمنق مخصصًا، بل الحجم المناسب لركن صغير مع حفظ أوضاع الارتفاع.",
      },
      {
        name: "PlayStation PS5 Vertical Stand (KSA)",
        asin: "B0CMXKVZDX",
        image: "/assets/products/B0CMXKVZDX.jpg",
        priceSar: "SAR 177",
        rating: "4.6",
        reviews: "1,585",
        blurbEn: "Sony's official stand halves your PS5's footprint — keep the vents clear and it is the easiest space win in the room.",
        blurbAr: "قاعدة سوني الرسمية تقلل مساحة PS5 للنصف — أسهل مكسب مساحة في الغرفة مع إبقاء التهوية مفتوحة.",
      },
      {
        name: "Cinati Under-Desk Cable Tray (No Drill)",
        asin: "B0BPLRX32S",
        image: "/assets/products/B0BPLRX32S.jpg",
        priceSar: "SAR 39.99",
        rating: "4.5",
        reviews: "4,343",
        blurbEn: "Clamp-on tray that hides power strips and chargers under the desk — no drilling, renter-friendly.",
        blurbAr: "صينية تثبت بمشبك وتخفي المشتركات والشواحن تحت المكتب — بدون حفر، مناسبة للمستأجرين.",
      },
    ],
    related: ["gaming-setup-essentials", "cozy-games", "upcoming-switch-2-games-2027"],
  },
  {
    slug: "game-releases-february-2027",
    titleEn: "February 2027 Game Releases",
    titleAr: "إصدارات ألعاب فبراير 2027",
    description:
      "February 2027 game release calendar: Metro 2039, Tomb Raider: Legacy of Atlantis, Witchfire 1.0, Persona 4 Revival and Fable, with dates to track in UTG.",
    kicker: "Release calendar",
    introEn: [
      "February 2027 is the month the year really starts: a Metro sequel, Lara Croft's Atlantis remake, Witchfire leaving early access, the Persona 4 remake and Playground's Fable reboot all land within three weeks.",
      "Save the dates below and follow the games in UTG for countdowns and launch-day alerts. Dates can move — check the publisher or store page as each launch gets close. Persona 4 Revival's Switch 2 version follows later, on May 20, 2027.",
    ],
    introAr: [
      "فبراير 2027 هو بداية السنة فعليًا: جزء Metro جديد، وريميك Tomb Raider، وإطلاق Witchfire الكامل، وريميك Persona 4، وعودة Fable — كلها خلال ثلاثة أسابيع.",
      "احفظ التواريخ وتابع الألعاب في UTG ليصلك تنبيه يوم الإصدار. التواريخ قابلة للتغيير، ونسخة Persona 4 Revival على Switch 2 تأتي لاحقًا في 20 مايو 2027.",
    ],
    items: [
      { name: "Metro 2039", meta: "Feb 4, 2027 · PS5, Xbox, PC", noteEn: "4A Games returns to the tunnels with a new survival-horror chapter.", noteAr: "عودة إلى أنفاق Metro بفصل رعب وبقاء جديد." , image: "/assets/games/metro-2039.jpg", imageCredit: "Image: Deep Silver / 4A Games press kit" },
      { name: "Tomb Raider: Legacy of Atlantis", meta: "Feb 12, 2027 · PS5, Xbox, Switch 2, PC", noteEn: "Lara Croft's original Atlantis adventure, rebuilt for modern hardware.", noteAr: "مغامرة أتلانتس الأصلية معاد بناؤها للأجهزة الحديثة." },
      { name: "Witchfire 1.0", meta: "Feb 16, 2027 · PC", noteEn: "The dark-fantasy FPS leaves early access with its full 1.0 launch.", noteAr: "لعبة تصويب وفانتازيا مظلمة تغادر الوصول المبكر بإطلاق كامل." , image: "/assets/games/witchfire.jpg", imageCredit: "Image: The Astronauts press kit" },
      { name: "Persona 4 Revival", meta: "Feb 18, 2027 · PS5, Xbox, PC (Switch 2 May 20)", noteEn: "Atlus remakes the Inaba mystery; reported Game Pass day one.", noteAr: "ريميك غموض Inaba من Atlus، ومتوقع على Game Pass من أول يوم." , image: "/assets/games/persona-4-revival.jpg", imageCredit: "Image: ATLUS / SEGA press kit" },
      { name: "Fable", meta: "Feb 23, 2027 · PS5, Xbox, PC", noteEn: "Playground's Albion reboot; reported Game Pass day one, premium early access Feb 18.", noteAr: "عودة عالم Albion، ومتوقع على Game Pass من أول يوم." },
    ],
    related: ["game-releases-january-2027", "game-releases-march-2027", "upcoming-rpg-games-2027"],
    affiliate: true,
    products: [
      { name: "PlayStation DualSense Wireless Controller (KSA, White)", asin: "B0CSKR81S2", image: "/assets/products/B0CSKR81S2.jpg", priceSar: "SAR 318.26", rating: "4.5", reviews: "3,132", blurbEn: "A spare DualSense so launch week never stops for a dead battery.", blurbAr: "يد DualSense إضافية عشان أسبوع الإصدارات ما يوقف على بطارية." },
      { name: "Xbox Core Controller — Carbon Black", asin: "B08DF248LD", image: "/assets/products/B08DF248LD.jpg", priceSar: "SAR 239", rating: "4.6", reviews: "27,812", blurbEn: "The standard Xbox pad for Fable and Persona on Series X|S and PC.", blurbAr: "يد إكس بوكس الأساسية لألعاب فبراير على السيريس والكمبيوتر." },
      { name: "Razer BlackShark V2 X Gaming Headset", asin: "B086PKMZ21", image: "/assets/products/B086PKMZ21.jpg", priceSar: "SAR 159.29", rating: "4.0", reviews: "19,562", blurbEn: "Budget 7.1 headset — Metro's tunnels deserve good audio.", blurbAr: "سماعة اقتصادية بصوت محيطي، وأنفاق Metro تستاهل صوتًا جيدًا." },
    ],
  },
  {
    slug: "game-releases-march-2027",
    titleEn: "March 2027 Game Releases",
    titleAr: "إصدارات ألعاب مارس 2027",
    description:
      "March 2027 game release calendar: Kirby and the World Beyond, Wo Long 2, Grave Seasons, The Duskbloods and 007 First Light on Switch 2.",
    kicker: "Release calendar",
    introEn: [
      "March 2027 belongs to Nintendo and Team Ninja: a free-roaming 3D Kirby and Wo Long 2 share March 4, then FromSoftware's The Duskbloods and Bond's Switch 2 debut share March 18, with the cozy-horror farming sim Grave Seasons in between.",
      "Follow the dates in UTG so launch day never sneaks up on you. Release dates can move, so confirm on the publisher or store page near launch.",
    ],
    introAr: [
      "مارس 2027 شهر نينتندو وTeam Ninja: لعبة Kirby ثلاثية الأبعاد وWo Long 2 في 4 مارس، ثم The Duskbloods و007 First Light على Switch 2 في 18 مارس، وبينهما Grave Seasons.",
      "تابع التواريخ في UTG ليصلك تنبيه يوم الإصدار، وتأكد من صفحة الناشر قبل الإطلاق لأن التواريخ قد تتغير.",
    ],
    items: [
      { name: "Kirby and the World Beyond", meta: "Mar 4, 2027 · Switch 2", noteEn: "Kirby's first free-roaming 3D adventure, built for Switch 2.", noteAr: "أول مغامرة Kirby ثلاثية الأبعاد بعالم مفتوح على Switch 2." },
      { name: "Wo Long 2: Wings of Ember", meta: "Mar 4, 2027 · PS5, Xbox, Switch 2, PC", noteEn: "Team Ninja's soulslike sequel; reported Game Pass day one.", noteAr: "جزء جديد من لعبة السولز لايك، ومتوقع على Game Pass من أول يوم." , image: "/assets/games/wo-long-2.jpg", imageCredit: "Image: Koei Tecmo press kit" },
      { name: "Grave Seasons", meta: "Mar 9, 2027 · PS5, Xbox, Switch, PC", noteEn: "A farming life sim with a dark mystery underneath.", noteAr: "محاكاة مزرعة وحياة هادئة تحتها لغز مظلم." , image: "/assets/games/grave-seasons.jpg", imageCredit: "Image: Blumhouse Games press kit" },
      { name: "The Duskbloods", meta: "Mar 18, 2027 · Switch 2", noteEn: "FromSoftware's gothic multiplayer exclusive for Switch 2.", noteAr: "لعبة FromSoftware القوطية الحصرية على Switch 2." , image: "/assets/games/the-duskbloods.jpg", imageCredit: "Image: ©2026 FromSoftware, Inc. — press kit" },
      { name: "007 First Light", meta: "Mar 18, 2027 · Switch 2 version", noteEn: "Bond's origin story reaches Switch 2 (already out on other platforms).", noteAr: "قصة بداية جيمس بوند تصل إلى Switch 2." , image: "/assets/games/007-first-light.jpg", imageCredit: "Image: IO Interactive press kit" },
    ],
    related: ["game-releases-february-2027", "upcoming-switch-2-games-2027", "upcoming-horror-games-2027"],
    affiliate: true,
    products: [
      { name: "Nintendo Switch 2 Pro Controller (KSA)", asin: "B0F4DX8WKH", image: "/assets/products/B0F4DX8WKH.jpg", priceSar: "SAR 359", rating: "4.8", reviews: "46", blurbEn: "The pro pad for Kirby and The Duskbloods marathon sessions.", blurbAr: "يد الاحتراف لجلسات Kirby وThe Duskbloods الطويلة." },
      { name: "SanDisk microSD Express 256GB", asin: "B0DFQGVLYF", image: "/assets/products/B0DFQGVLYF.jpg", priceSar: "SAR 285", rating: "4.7", reviews: "1,198", blurbEn: "March alone adds four Switch 2 games — storage fills fast.", blurbAr: "مارس وحده يضيف أربع ألعاب Switch 2، والتخزين يمتلئ بسرعة." },
      { name: "PlayStation DualSense Wireless Controller (KSA, White)", asin: "B0CSKR81S2", image: "/assets/products/B0CSKR81S2.jpg", priceSar: "SAR 318.26", rating: "4.5", reviews: "3,132", blurbEn: "For Wo Long 2 and Grave Seasons on PS5.", blurbAr: "لألعاب Wo Long 2 وGrave Seasons على بلايستيشن 5." },
    ],
  },
  {
    slug: "q1-2027-game-releases",
    titleEn: "Q1 2027 Game Releases: January to March",
    titleAr: "إصدارات ألعاب الربع الأول 2027",
    description:
      "The biggest Q1 2027 game releases from January to March: Stranger Than Heaven, Metroid Ravenous, Persona 4 Revival, Fable and The Duskbloods.",
    kicker: "Release calendar",
    introEn: [
      "The first quarter of 2027 is stacked end to end: January's crime drama and Metroid, February's Persona and Fable double-header, and March's FromSoftware exclusive. This is the short list worth wishlisting now.",
      "Follow each game in UTG for countdowns and launch alerts, and treat every date as a plan that can move until the publisher locks it in.",
    ],
    introAr: [
      "الربع الأول من 2027 مزدحم من أوله لآخره: دراما جريمة وMetroid في يناير، وPersona وFable في فبراير، وحصرية FromSoftware في مارس.",
      "تابع كل لعبة في UTG للعد التنازلي وتنبيه الإصدار، واعتبر كل تاريخ قابلًا للتغيير حتى يؤكده الناشر.",
    ],
    items: [
      { name: "Stranger Than Heaven", meta: "Jan 15, 2027", noteEn: "RGG Studio's period crime drama opens the year.", noteAr: "دراما جريمة تاريخية تفتتح السنة." , image: "/assets/games/stranger-than-heaven.jpg", imageCredit: "Image: SEGA / Ryu Ga Gotoku Studio press kit" },
      { name: "Metroid Ravenous", meta: "Jan 28, 2027 · Switch 2", noteEn: "A new 2D Metroid and January's biggest Nintendo release.", noteAr: "مغامرة Metroid جديدة وأبرز إصدار نينتندو في يناير." },
      { name: "Persona 4 Revival", meta: "Feb 18, 2027 · PS5, Xbox, PC", noteEn: "The Inaba mystery remade; Switch 2 version May 20, 2027.", noteAr: "ريميك غموض Inaba، ونسخة Switch 2 في 20 مايو 2027." , image: "/assets/games/persona-4-revival.jpg", imageCredit: "Image: ATLUS / SEGA press kit" },
      { name: "Fable", meta: "Feb 23, 2027 · PS5, Xbox, PC", noteEn: "Albion returns in Playground's open-world reboot.", noteAr: "عودة عالم Albion في إعادة إطلاق بعالم مفتوح." },
      { name: "The Duskbloods", meta: "Mar 18, 2027 · Switch 2", noteEn: "FromSoftware closes the quarter with a Switch 2 exclusive.", noteAr: "FromSoftware تختم الربع بحصرية على Switch 2." , image: "/assets/games/the-duskbloods.jpg", imageCredit: "Image: ©2026 FromSoftware, Inc. — press kit" },
    ],
    related: ["game-releases-january-2027", "game-releases-february-2027", "game-releases-march-2027"],
    affiliate: true,
    products: [
      { name: "Razer BlackShark V2 X Gaming Headset", asin: "B086PKMZ21", image: "/assets/products/B086PKMZ21.jpg", priceSar: "SAR 159.29", rating: "4.0", reviews: "19,562", blurbEn: "One headset for every platform in this calendar.", blurbAr: "سماعة واحدة لكل منصات هذا التقويم." },
      { name: "Logitech G502 HERO Gaming Mouse", asin: "B07GS6ZB7T", image: "/assets/products/B07GS6ZB7T.jpg", priceSar: "SAR 124", rating: "4.5", reviews: "39,738", blurbEn: "A proven PC mouse for the quarter's PC launches.", blurbAr: "فأرة كمبيوتر مجربة لإصدارات الربع على PC." },
      { name: "Clair Obscur: Expedition 33 (PS5)", asin: "B0F5BMSKYY", image: "/assets/products/B0F5BMSKYY.jpg", priceSar: "SAR 227.36", rating: "4.6", reviews: "100", blurbEn: "The RPG to finish before Persona and Fable arrive.", blurbAr: "لعبة تقمّص الأدوار التي تنهيها قبل وصول Persona وFable." },
    ],
  },

  {
    slug: "game-releases-april-2027",
    titleEn: "April 2027 Game Releases",
    titleAr: "إصدارات ألعاب أبريل 2027",
    description:
      "April 2027 game release calendar: Spyro: A Realm Beyond, Exodus, Final Fantasy VII Revelation, Injustice 3 and Lords of the Fallen II, with dates to track in UTG.",
    kicker: "Release calendar",
    introEn: [
      "April 2027 is stacked: Spyro returns April 2, then Exodus (April 7) and Final Fantasy VII Revelation (April 8) land back to back, before Injustice 3 and Lords of the Fallen II close the month.",
      "Save the dates and follow the games in UTG for countdowns and launch-day alerts. Dates can move — check the publisher or store page as each launch gets close. Spyro is reported day one on Game Pass.",
    ],
    introAr: [
      "أبريل 2027 مزدحم: عودة Spyro في 2 أبريل، ثم Exodus في 7 أبريل وFinal Fantasy VII Revelation في 8 أبريل، وبعدهما Injustice 3 وLords of the Fallen II آخر الشهر.",
      "احفظ التواريخ وتابع الألعاب في UTG ليصلك تنبيه يوم الإصدار. التواريخ قابلة للتغيير، وSpyro متوقعة على Game Pass من أول يوم.",
    ],
    items: [
      { name: "Spyro: A Realm Beyond", meta: "Apr 2, 2027 · PS5, Xbox, Switch 2, PC", noteEn: "Toys for Bob's open-world Spyro; reported Game Pass day one.", noteAr: "Spyro بعالم مفتوح، ومتوقعة على Game Pass من أول يوم." },
      { name: "Exodus", meta: "Apr 7, 2027 · PS5, Xbox, PC", noteEn: "Archetype's sci-fi RPG from former BioWare leads.", noteAr: "لعبة تقمّص أدوار وخيال علمي من فريق Archetype.", image: "/assets/games/exodus.jpg", imageCredit: "Image: Wizards of the Coast / Archetype Entertainment press kit" },
      { name: "Final Fantasy VII Revelation", meta: "Apr 8, 2027 · PS5, Xbox, Switch 2, PC", noteEn: "Square Enix closes the Remake trilogy on all platforms day one.", noteAr: "خاتمة ثلاثية الريميك على كل المنصات من أول يوم.", image: "/assets/games/final-fantasy-vii-revelation.jpg", imageCredit: "Image: Square Enix press kit" },
      { name: "Injustice 3", meta: "Apr 27, 2027 · PS5, Xbox, Switch 2, PC", noteEn: "NetherRealm's DC fighter returns (premium early access reported Apr 22).", noteAr: "عودة لعبة قتال DC من NetherRealm." },
      { name: "Lords of the Fallen II", meta: "Apr 29, 2027 · PS5, Xbox, PC", noteEn: "Hexworks' dark action RPG sequel; Switch 2 timing reported separately — check store page.", noteAr: "جزء جديد من لعبة الأكشن المظلمة؛ توقيت Switch 2 يُتحقق منه من صفحة المتجر." },
    ],
    related: ["game-releases-march-2027", "game-releases-may-2027", "upcoming-rpg-games-2027"],
    affiliate: true,
    products: [
      { name: "PlayStation DualSense Wireless Controller (KSA, White)", asin: "B0CSKR81S2", image: "/assets/products/B0CSKR81S2.jpg", priceSar: "SAR 318.26", rating: "4.5", reviews: "3,132", blurbEn: "A spare DualSense so April's launch run never stops for a dead battery.", blurbAr: "يد DualSense إضافية عشان إصدارات أبريل ما توقف على بطارية." },
      { name: "Nintendo Switch 2 Pro Controller (KSA)", asin: "B0F4DX8WKH", image: "/assets/products/B0F4DX8WKH.jpg", priceSar: "SAR 359", rating: "4.8", reviews: "46", blurbEn: "For Spyro, Final Fantasy VII Revelation and Injustice 3 on Switch 2.", blurbAr: "لألعاب Spyro وFinal Fantasy وInjustice 3 على Switch 2." },
      { name: "Razer BlackShark V2 X Gaming Headset", asin: "B086PKMZ21", image: "/assets/products/B086PKMZ21.jpg", priceSar: "SAR 159.29", rating: "4.0", reviews: "19,562", blurbEn: "Budget 7.1 headset for Exodus and Lords of the Fallen II.", blurbAr: "سماعة اقتصادية بصوت محيطي لألعاب أبريل." },
    ],
  },
  {
    slug: "game-releases-may-2027",
    titleEn: "May 2027 Game Releases",
    titleAr: "إصدارات ألعاب مايو 2027",
    description:
      "May 2027 game release calendar: The Eminence in Shadow: Phantom Echoes, God of War Laufey, Persona 4 Revival on Switch 2 and Back 4 Blood 2.",
    kicker: "Release calendar",
    introEn: [
      "May 2027 peaks on May 20: God of War Laufey on PS5 and Persona 4 Revival's Switch 2 edition share the same Thursday, a week before Back 4 Blood 2.",
      "Follow the dates in UTG so launch day never sneaks up on you. Haunted Paws has a May window only — no firm day yet, so treat it as provisional.",
    ],
    introAr: [
      "ذروة مايو 2027 في 20 مايو: God of War Laufey على PS5 ونسخة Persona 4 Revival على Switch 2 في نفس اليوم، قبل Back 4 Blood 2 بأسبوع.",
      "تابع التواريخ في UTG ليصلك تنبيه الإصدار. لعبة Haunted Paws لها نافذة مايو فقط بدون يوم مؤكد.",
    ],
    items: [
      { name: "The Eminence in Shadow: Phantom Echoes", meta: "May 13, 2027 · PS5, Switch 2, PC", noteEn: "Action roguelite opening the month.", noteAr: "لعبة أكشن تفتتح الشهر." },
      { name: "God of War Laufey", meta: "May 20, 2027 · PS5", noteEn: "Santa Monica Studio puts Faye (Laufey) in the lead; PS5 only at launch.", noteAr: "Faye في البطولة، وحصرية PS5 عند الإطلاق." },
      { name: "Persona 4 Revival (Switch 2)", meta: "May 20, 2027 · Switch 2", noteEn: "Switch 2 edition follows the Feb 18 PS5/Xbox/PC launch.", noteAr: "نسخة Switch 2 بعد إطلاق فبراير على باقي المنصات.", image: "/assets/games/persona-4-revival.jpg", imageCredit: "Image: ATLUS / SEGA press kit" },
      { name: "Back 4 Blood 2", meta: "May 27, 2027 · PS5, Xbox, PC", noteEn: "Turtle Rock's co-op zombie shooter sequel.", noteAr: "جزء جديد من لعبة الزومبي التعاونية." },
      { name: "Haunted Paws", meta: "May 2027 window · provisional", noteEn: "Window only — no firm day announced yet.", noteAr: "نافذة إصدار فقط، بدون يوم مؤكد حتى الآن." },
    ],
    related: ["game-releases-april-2027", "upcoming-ps5-games-2027", "upcoming-switch-2-games-2027"],
    affiliate: true,
    products: [
      { name: "PlayStation DualSense Wireless Controller (KSA, White)", asin: "B0CSKR81S2", image: "/assets/products/B0CSKR81S2.jpg", priceSar: "SAR 318.26", rating: "4.5", reviews: "3,132", blurbEn: "Ready for God of War Laufey and Back 4 Blood 2 co-op.", blurbAr: "جاهزة لـGod of War ولعب Back 4 Blood 2 التعاوني." },
      { name: "SanDisk microSD Express 256GB", asin: "B0DFQGVLYF", image: "/assets/products/B0DFQGVLYF.jpg", priceSar: "SAR 285", rating: "4.7", reviews: "1,198", blurbEn: "Persona 4 Revival joins Switch 2 in May — storage fills fast.", blurbAr: "Persona 4 Revival تصل Switch 2 في مايو، والتخزين يمتلئ بسرعة." },
      { name: "Xbox Core Controller — Carbon Black", asin: "B08DF248LD", image: "/assets/products/B08DF248LD.jpg", priceSar: "SAR 239", rating: "4.6", reviews: "27,812", blurbEn: "The standard Xbox pad for Back 4 Blood 2 on Series X|S and PC.", blurbAr: "يد إكس بوكس الأساسية لـBack 4 Blood 2." },
    ],
  },
  {
    slug: "spring-2027-game-releases",
    titleEn: "Spring 2027 Game Releases: April to May",
    titleAr: "إصدارات ألعاب ربيع 2027",
    description:
      "The biggest spring 2027 game releases from April to May: Spyro: A Realm Beyond, Final Fantasy VII Revelation, Injustice 3, God of War Laufey and Back 4 Blood 2.",
    kicker: "Release calendar",
    introEn: [
      "Spring 2027 is the year's first big collision: Spyro, Exodus and Final Fantasy VII Revelation inside one April week, then God of War Laufey and Persona 4 Revival on Switch 2 sharing May 20.",
      "This is the short list worth wishlisting now. Follow each game in UTG for countdowns, and treat every date as a plan that can move until the publisher locks it in.",
    ],
    introAr: [
      "ربيع 2027 أول ازدحام كبير في السنة: Spyro وExodus وFinal Fantasy VII Revelation في أسبوع واحد من أبريل، ثم God of War Laufey وPersona 4 Revival على Switch 2 في 20 مايو.",
      "هذي القائمة المختصرة اللي تستحق قائمة الأمنيات. تابع كل لعبة في UTG للعد التنازلي، واعتبر كل تاريخ قابلًا للتغيير.",
    ],
    items: [
      { name: "Spyro: A Realm Beyond", meta: "Apr 2, 2027 · PS5, Xbox, Switch 2, PC", noteEn: "Open-world Spyro; reported Game Pass day one.", noteAr: "Spyro بعالم مفتوح، ومتوقعة على Game Pass من أول يوم." },
      { name: "Final Fantasy VII Revelation", meta: "Apr 8, 2027 · PS5, Xbox, Switch 2, PC", noteEn: "The Remake trilogy finale, all platforms day one.", noteAr: "خاتمة ثلاثية الريميك على كل المنصات.", image: "/assets/games/final-fantasy-vii-revelation.jpg", imageCredit: "Image: Square Enix press kit" },
      { name: "Injustice 3", meta: "Apr 27, 2027 · PS5, Xbox, Switch 2, PC", noteEn: "DC's fighting series returns.", noteAr: "عودة سلسلة قتال DC." },
      { name: "God of War Laufey", meta: "May 20, 2027 · PS5", noteEn: "Faye leads Santa Monica's next chapter.", noteAr: "Faye تقود الفصل الجديد." },
      { name: "Back 4 Blood 2", meta: "May 27, 2027 · PS5, Xbox, PC", noteEn: "Co-op zombie shooting closes spring.", noteAr: "زومبي تعاوني يختم الربيع." },
    ],
    related: ["game-releases-april-2027", "game-releases-may-2027", "biggest-games-2027"],
    affiliate: true,
    products: [
      { name: "Razer BlackShark V2 X Gaming Headset", asin: "B086PKMZ21", image: "/assets/products/B086PKMZ21.jpg", priceSar: "SAR 159.29", rating: "4.0", reviews: "19,562", blurbEn: "One headset for every platform in this calendar.", blurbAr: "سماعة واحدة لكل منصات هذا التقويم." },
      { name: "Logitech G502 HERO Gaming Mouse", asin: "B07GS6ZB7T", image: "/assets/products/B07GS6ZB7T.jpg", priceSar: "SAR 124", rating: "4.5", reviews: "39,738", blurbEn: "A proven PC mouse for spring's PC launches.", blurbAr: "فأرة كمبيوتر مجربة لإصدارات الربيع على PC." },
      { name: "Clair Obscur: Expedition 33 (PS5)", asin: "B0F5BMSKYY", image: "/assets/products/B0F5BMSKYY.jpg", priceSar: "SAR 227.36", rating: "4.6", reviews: "100", blurbEn: "The RPG to finish before Final Fantasy VII Revelation arrives.", blurbAr: "لعبة تقمّص الأدوار التي تنهيها قبل وصول Final Fantasy." },
    ],
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
