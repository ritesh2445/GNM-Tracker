// ─── Types ────────────────────────────────────────────────────────────────────

export type WeekDef = {
  week: number;      // day number (1–60); field kept as "week" for Supabase compat
  phase: 1 | 2 | 3; // 1=Study, 2=Revision, 3=Mock Tests
  phaseName: string;
  title: string;     // day topic heading
  topic: string;     // subject name
  learn: string[];   // "study" tasks
  practice: string[]; // "practise" tasks
  build: string[];   // "revise" tasks
};

// Alias for semantic clarity inside this file
export type DayDef = WeekDef;

const PHASES = {
  1: "Study Phase",
  2: "Revision Phase",
  3: "Mock Test Phase",
} as const;

const RAW: Omit<WeekDef, "phaseName">[] = [

  // ── General Awareness — Days 1–7 ──────────────────────────────────────────

  {
    week: 1,
    phase: 1,
    title: "Ancient & Medieval Indian History 🏛️",
    topic: "General Awareness",
    learn: [
      "Study Indus Valley, Vedic & Maurya civilisations",
      "Read about major medieval dynasties: Mughals, Rajputs, Vijayanagara",
      "Note key rulers, battles and their significance",
    ],
    practice: [
      "Solve 20 MCQs on ancient & medieval history",
      "Make a timeline chart of major dynasties",
    ],
    build: [
      "Revise all notes, underline important dates & names",
    ],
  },
  {
    week: 2,
    phase: 1,
    title: "Modern Indian History 🇮🇳",
    topic: "General Awareness",
    learn: [
      "Study the 1857 revolt, formation of Indian National Congress",
      "Cover Non-Cooperation, Civil Disobedience & Quit India movements",
      "Key freedom fighters: Gandhi, Bose, Bhagat Singh, Ambedkar",
    ],
    practice: [
      "Solve 20 MCQs on modern Indian history",
      "Write short notes on 5 key events of the freedom struggle",
    ],
    build: [
      "Quick-revise key events with dates from your notes",
    ],
  },
  {
    week: 3,
    phase: 1,
    title: "Indian Polity & Constitution — Basics 📜",
    topic: "General Awareness",
    learn: [
      "Preamble, fundamental rights & duties",
      "Directive Principles of State Policy (DPSP)",
      "Structure: Parliament, President, Prime Minister, Supreme Court",
    ],
    practice: [
      "Solve 20 MCQs on Indian Constitution fundamentals",
      "List all fundamental rights with examples",
    ],
    build: [
      "Revise Preamble word-by-word; memorise articles 12–35",
    ],
  },
  {
    week: 4,
    phase: 1,
    title: "Polity — Amendments, Schedules & Key Articles 🗂️",
    topic: "General Awareness",
    learn: [
      "Important constitutional amendments: 42nd, 44th, 73rd, 74th, 86th",
      "All 12 schedules of the Constitution",
      "Key articles: 356, 370, 21, 32, 226",
    ],
    practice: [
      "Solve 20 MCQs on amendments and schedules",
      "Create a cheat-sheet of all schedules",
    ],
    build: [
      "Test yourself: cover your notes and recall each schedule's topic",
    ],
  },
  {
    week: 5,
    phase: 1,
    title: "Art & Culture of India 🎨",
    topic: "General Awareness",
    learn: [
      "Classical dance forms: Bharatanatyam, Kathak, Odissi, Manipuri, etc.",
      "UNESCO heritage sites in India",
      "Major festivals, folk art forms and their states",
    ],
    practice: [
      "Solve 20 MCQs on Indian art, culture and festivals",
      "Match folk dances to their states (flashcards)",
    ],
    build: [
      "Revise all heritage sites and associated states",
    ],
  },
  {
    week: 6,
    phase: 1,
    title: "Geography of India — Physical Features & Climate 🗺️",
    topic: "General Awareness",
    learn: [
      "Major mountain ranges, peaks, passes (Himalayas, Aravalli, Vindhya)",
      "Plateaus, plains, coastal regions",
      "Monsoon patterns, climate zones, soil types",
    ],
    practice: [
      "Solve 20 MCQs on Indian physical geography",
      "Label a blank map of India with major features",
    ],
    build: [
      "Revise climate zones and their agricultural products",
    ],
  },
  {
    week: 7,
    phase: 1,
    title: "Rivers, States & Neighbouring Countries 🌊",
    topic: "General Awareness",
    learn: [
      "Major rivers: origin, tributaries, length, related dams",
      "State capitals, languages, formation dates",
      "India's neighbours: capitals, currencies, important facts",
    ],
    practice: [
      "Solve 20 MCQs on rivers, states and international neighbours",
      "Write origin and tributaries of 10 major rivers from memory",
    ],
    build: [
      "Full General Awareness flash-revision — all 7 days' notes",
    ],
  },

  // ── General Science — Days 8–14 ───────────────────────────────────────────

  {
    week: 8,
    phase: 1,
    title: "Physics — Measurement, Motion & Force ⚙️",
    topic: "General Science",
    learn: [
      "SI units, measurement instruments",
      "Newton's laws of motion, speed, velocity, acceleration",
      "Force types: friction, gravity, tension",
    ],
    practice: [
      "Solve 20 numericals and MCQs on motion and force",
    ],
    build: [
      "Revise all formulas — make a formula sheet",
    ],
  },
  {
    week: 9,
    phase: 1,
    title: "Physics — Light, Sound & Electricity 💡",
    topic: "General Science",
    learn: [
      "Reflection, refraction, lenses and mirrors",
      "Sound: frequency, wavelength, speed in different media",
      "Ohm's law, circuits, electrical power",
    ],
    practice: [
      "Solve 20 MCQs on optics, sound and electricity",
    ],
    build: [
      "Revise definitions and formulae from your physics notes",
    ],
  },
  {
    week: 10,
    phase: 1,
    title: "Chemistry — Matter, Elements & Compounds 🧪",
    topic: "General Science",
    learn: [
      "States of matter, physical & chemical changes",
      "Elements, compounds, mixtures — differences and examples",
      "Periodic table: first 20 elements, symbols, atomic numbers",
    ],
    practice: [
      "Solve 20 MCQs on matter and periodic table",
      "Memorise symbols of first 20 elements",
    ],
    build: [
      "Revise element symbols quiz-style without looking",
    ],
  },
  {
    week: 11,
    phase: 1,
    title: "Chemistry — Acids, Bases & Everyday Chemistry 🧴",
    topic: "General Science",
    learn: [
      "Acids, bases, salts: pH scale, indicators, neutralisation",
      "Everyday chemistry: cleaning agents, cooking, rusting, plaster of Paris",
      "Important chemical formulas in daily life",
    ],
    practice: [
      "Solve 20 MCQs on acids, bases and everyday chemistry",
    ],
    build: [
      "Revise everyday chemical reactions and their applications",
    ],
  },
  {
    week: 12,
    phase: 1,
    title: "Biology — Human Body Systems 🫀",
    topic: "General Science",
    learn: [
      "Digestive, circulatory, respiratory systems — organs & functions",
      "Nervous system, skeletal system, excretory system basics",
      "Blood types, heart chambers, breathing mechanism",
    ],
    practice: [
      "Solve 20 MCQs on human anatomy and body systems",
      "Draw and label the digestive system",
    ],
    build: [
      "Revise all organ functions and associated diseases",
    ],
  },
  {
    week: 13,
    phase: 1,
    title: "Biology — Plants, Diseases & Nutrition 🌿",
    topic: "General Science",
    learn: [
      "Photosynthesis, plant reproduction, plant parts & functions",
      "Vitamins, minerals, deficiency diseases",
      "Common diseases: malaria, TB, dengue, diabetes — causes and prevention",
    ],
    practice: [
      "Solve 20 MCQs on plants, nutrition and diseases",
    ],
    build: [
      "Revise deficiency diseases table with vitamins and symptoms",
    ],
  },
  {
    week: 14,
    phase: 1,
    title: "General Science — Full Revision & Quiz 🔬",
    topic: "General Science",
    learn: [
      "Re-read all important formulas and definitions from Days 8–13",
      "Focus on weak areas identified during practice",
    ],
    practice: [
      "Take a timed 50-question General Science mock quiz",
    ],
    build: [
      "Note down every question you got wrong — these are priority topics",
    ],
  },

  // ── Reasoning — Days 15–19 ────────────────────────────────────────────────

  {
    week: 15,
    phase: 1,
    title: "Alphabetical Order, Series & Coding-Decoding 🔡",
    topic: "Reasoning",
    learn: [
      "Alphabetical series: forward, backward, skip patterns",
      "Number & letter series: find the missing term",
      "Coding-decoding: letter shift, symbol substitution, number codes",
    ],
    practice: [
      "Solve 30 questions on series and coding-decoding",
    ],
    build: [
      "Revise tricks: EJOTY rule, reverse alphabet positions",
    ],
  },
  {
    week: 16,
    phase: 1,
    title: "Direction, Ranking, Blood Relation 🧭",
    topic: "Reasoning",
    learn: [
      "Direction & distance: 8 directions, displacement problems",
      "Order & ranking: position from left/right, rank from top/bottom",
      "Blood relations: family tree diagrams, coding relationships",
    ],
    practice: [
      "Solve 30 questions on direction, ranking and blood relations",
    ],
    build: [
      "Draw family tree for 3 different blood relation problems from memory",
    ],
  },
  {
    week: 17,
    phase: 1,
    title: "Analogy, Classification, Clock & Calendar 🕰️",
    topic: "Reasoning",
    learn: [
      "Analogy: word, number, letter analogies",
      "Classification (odd one out): find the misfit",
      "Clock: angle problems, hands position; Calendar: day of week problems",
    ],
    practice: [
      "Solve 30 questions on analogy, classification, clock and calendar",
    ],
    build: [
      "Revise clock angle formula; memorise odd days in months and years",
    ],
  },
  {
    week: 18,
    phase: 1,
    title: "Mirror Image, Syllogism & Seating Arrangement 🪞",
    topic: "Reasoning",
    learn: [
      "Mirror image: vertical/horizontal mirror, clock faces",
      "Water image: inversion rules",
      "Syllogism: Venn diagram method, all/some/no statements",
      "Sitting arrangement: linear (single/double row), circular",
    ],
    practice: [
      "Solve 30 questions on mirror image, syllogism and seating",
    ],
    build: [
      "Practise drawing Venn diagrams for 5 syllogism problems",
    ],
  },
  {
    week: 19,
    phase: 1,
    title: "Missing Characters, Statement-Assumption & Figures 🔢",
    topic: "Reasoning",
    learn: [
      "Missing characters in matrices: find pattern in rows/columns",
      "Statement & assumption: test if assumption is implicit",
      "Statement & conclusion: does conclusion follow from statements",
      "Counting figures: triangles, squares in complex figures",
      "Non-verbal series: pattern completion with shapes",
    ],
    practice: [
      "Solve 40 questions covering all remaining reasoning topics",
    ],
    build: [
      "Full Reasoning flash-revision — all 5 days' notes and tricks",
    ],
  },

  // ── Quantitative Ability — Days 20–26 ─────────────────────────────────────

  {
    week: 20,
    phase: 1,
    title: "Number System, Simplification & Decimals 🔢",
    topic: "Quantitative Ability",
    learn: [
      "Number types: natural, whole, integer, rational, irrational, prime",
      "BODMAS / PEMDAS rule for simplification",
      "Decimals and fractions: conversions, operations, recurring decimals",
    ],
    practice: [
      "Solve 25 problems on number system and simplification",
    ],
    build: [
      "Revise divisibility rules (2–11) and prime factorisation shortcuts",
    ],
  },
  {
    week: 21,
    phase: 1,
    title: "LCM, HCF, Ratio, Proportion & Percentage 📊",
    topic: "Quantitative Ability",
    learn: [
      "LCM and HCF: prime factorisation and division methods",
      "Ratio & proportion: direct, inverse, compounded",
      "Percentage: percentage change, successive change, reverse percentage",
    ],
    practice: [
      "Solve 25 problems on LCM, HCF, ratio and percentage",
    ],
    build: [
      "Revise percentage equivalents of fractions (1/2=50%, 1/3=33.3%, etc.)",
    ],
  },
  {
    week: 22,
    phase: 1,
    title: "Roots, Averages, Profit & Loss, Discount 💰",
    topic: "Quantitative Ability",
    learn: [
      "Squares, cubes, square roots, cube roots — from memory up to 25",
      "Average, weighted average, missing term in average",
      "Profit & loss: CP, SP, profit%, loss%, marked price, discount",
    ],
    practice: [
      "Solve 25 problems on roots, average and profit & loss",
    ],
    build: [
      "Memorise squares up to 25, cubes up to 15 without reference",
    ],
  },
  {
    week: 23,
    phase: 1,
    title: "Simple & Compound Interest, Mensuration 📐",
    topic: "Quantitative Ability",
    learn: [
      "Simple Interest: SI = PRT/100 and its variants",
      "Compound Interest: formula, half-yearly and quarterly cases",
      "Mensuration 2D: area and perimeter of triangle, rectangle, circle, trapezium",
      "Mensuration 3D: volume and surface area of cube, cuboid, cylinder, sphere",
    ],
    practice: [
      "Solve 25 problems on interest and mensuration",
    ],
    build: [
      "Revise all mensuration formulas with a cheat-sheet",
    ],
  },
  {
    week: 24,
    phase: 1,
    title: "Partnership, Mixture & Alligation 🤝",
    topic: "Quantitative Ability",
    learn: [
      "Partnership: simple and compound partnership, profit-sharing",
      "Mixture: simple mixing, replacement problems",
      "Alligation: rule of alligation, cross method",
    ],
    practice: [
      "Solve 25 problems on partnership and mixture-alligation",
    ],
    build: [
      "Draw alligation cross-diagrams for 5 problems from memory",
    ],
  },
  {
    week: 25,
    phase: 1,
    title: "Time & Work, Time & Distance 🚂",
    topic: "Quantitative Ability",
    learn: [
      "Time & work: individual rates, pipes and cisterns, efficiency method",
      "Time & distance: speed, relative speed, upstream/downstream",
      "Trains: length, platform, crossing problems",
    ],
    practice: [
      "Solve 25 problems on time-work and time-distance",
    ],
    build: [
      "Revise unit conversions: km/h ↔ m/s; minutes ↔ hours",
    ],
  },
  {
    week: 26,
    phase: 1,
    title: "Trigonometry, Algebra & Geometry 📏",
    topic: "Quantitative Ability",
    learn: [
      "Trigonometry: sin, cos, tan values for 0°, 30°, 45°, 60°, 90°",
      "Trigonometric identities: sin²θ + cos²θ = 1, etc.",
      "Basic algebra: linear equations, quadratic equations",
      "Geometry: angles, triangles (Pythagoras, congruence), circles (chord, tangent)",
    ],
    practice: [
      "Solve 25 problems on trigonometry, algebra and geometry",
    ],
    build: [
      "Full Quant flash-revision — all formulas from Days 20–26",
    ],
  },

  // ── English Language — Days 27–31 ─────────────────────────────────────────

  {
    week: 27,
    phase: 1,
    title: "Grammar Basics & Spot the Error ✏️",
    topic: "English Language",
    learn: [
      "Parts of speech: noun, pronoun, verb, adjective, adverb, preposition",
      "Subject-verb agreement, articles (a, an, the)",
      "Spot the error: common error types — tense, preposition, subject-verb",
    ],
    practice: [
      "Solve 25 error-spotting questions",
      "Identify grammar rules violated in each wrong sentence",
    ],
    build: [
      "Revise subject-verb agreement rules with examples",
    ],
  },
  {
    week: 28,
    phase: 1,
    title: "Fill in the Blanks, Synonyms & Antonyms 📖",
    topic: "English Language",
    learn: [
      "Fill in the blanks: contextual vocabulary, prepositions, conjunctions",
      "Synonyms: 50 important word pairs for competitive exams",
      "Antonyms: 50 important word pairs for competitive exams",
    ],
    practice: [
      "Solve 25 fill-in-the-blank and 25 synonym/antonym questions",
    ],
    build: [
      "Revise all vocabulary flashcards; mark words you confuse",
    ],
  },
  {
    week: 29,
    phase: 1,
    title: "Spellings & Idioms and Phrases 💬",
    topic: "English Language",
    learn: [
      "Correct spellings of commonly misspelled words (100-word list)",
      "Idioms & phrases: meaning and usage of 50 common expressions",
    ],
    practice: [
      "Solve 25 spelling questions and 25 idiom/phrase questions",
    ],
    build: [
      "Read 5 idioms aloud with example sentences to aid memory",
    ],
  },
  {
    week: 30,
    phase: 1,
    title: "Sentence Improvement, Active/Passive Voice 🔄",
    topic: "English Language",
    learn: [
      "Sentence improvement: identify and rewrite awkward or incorrect sentences",
      "Active voice ↔ Passive voice: transformation rules for all tenses",
    ],
    practice: [
      "Transform 20 sentences from active to passive and vice versa",
      "Solve 20 sentence improvement MCQs",
    ],
    build: [
      "Revise passive voice formation for each tense with a chart",
    ],
  },
  {
    week: 31,
    phase: 1,
    title: "Direct/Indirect Speech, Sentence Shuffling & Tenses 🗣️",
    topic: "English Language",
    learn: [
      "Direct to indirect narration: pronoun changes, tense backshift, time expressions",
      "Sentence shuffling (para-jumbles): identify logical order",
      "Tenses: all 12 tenses with examples and usage signals",
    ],
    practice: [
      "Solve 15 narration, 15 para-jumble, and 15 tense questions",
    ],
    build: [
      "Full English flash-revision — all 5 days' grammar rules",
    ],
  },

  // ── Hindi Language — Days 32–36 ───────────────────────────────────────────

  {
    week: 32,
    phase: 1,
    title: "वर्ण, शब्द, संज्ञा, सर्वनाम 🅰️",
    topic: "Hindi Language",
    learn: [
      "वर्णमाला: स्वर (11), व्यंजन (33+4), अयोगवाह",
      "शब्द भेद: तत्सम, तद्भव, देशज, विदेशी",
      "संज्ञा के भेद: व्यक्तिवाचक, जातिवाचक, भाववाचक, समूहवाचक, द्रव्यवाचक",
      "सर्वनाम के भेद: पुरुषवाचक, निजवाचक, निश्चयवाचक, अनिश्चयवाचक, प्रश्नवाचक, संबंधवाचक",
    ],
    practice: [
      "25 MCQ हल करें — संज्ञा और सर्वनाम पर",
    ],
    build: [
      "वर्णमाला और संज्ञा-भेद को बिना देखे लिखें",
    ],
  },
  {
    week: 33,
    phase: 1,
    title: "विशेषण, क्रिया, काल, लिंग, वचन, कारक 📝",
    topic: "Hindi Language",
    learn: [
      "विशेषण के भेद और उनके उदाहरण",
      "क्रिया: सकर्मक, अकर्मक, क्रियाविशेषण",
      "काल: भूत, वर्तमान, भविष्य — उपभेद सहित",
      "वचन (एकवचन/बहुवचन), लिंग (स्त्रीलिंग/पुल्लिंग), कारक (8 कारक) विभक्तियाँ",
    ],
    practice: [
      "25 MCQ — विशेषण, क्रिया, काल, वचन, लिंग, कारक पर",
    ],
    build: [
      "आठों कारक और उनकी विभक्तियाँ याद करें",
    ],
  },
  {
    week: 34,
    phase: 1,
    title: "तद्भव-तत्सम, अलंकार, विकारी/अविकारी शब्द 🎭",
    topic: "Hindi Language",
    learn: [
      "तद्भव-तत्सम: 100 महत्त्वपूर्ण शब्द-युग्म",
      "विकारी शब्द (संज्ञा, सर्वनाम, विशेषण, क्रिया) और अविकारी शब्द (अव्यय)",
      "अलंकार: शब्दालंकार (अनुप्रास, यमक, श्लेष) और अर्थालंकार (उपमा, रूपक, उत्प्रेक्षा)",
    ],
    practice: [
      "25 MCQ — तद्भव-तत्सम और अलंकार पर",
    ],
    build: [
      "तद्भव-तत्सम की सूची को फ्लैशकार्ड से दोहराएं",
    ],
  },
  {
    week: 35,
    phase: 1,
    title: "पद, पदबंध, मुहावरे, लोकोक्तियाँ, संधि 🔗",
    topic: "Hindi Language",
    learn: [
      "पद और पदबंध: संज्ञा पदबंध, क्रिया पदबंध, विशेषण पदबंध",
      "संधि: स्वर संधि (दीर्घ, गुण, वृद्धि, यण, अयादि), व्यंजन संधि, विसर्ग संधि",
      "मुहावरे और लोकोक्तियाँ: 50 महत्त्वपूर्ण मुहावरे और उनके अर्थ",
    ],
    practice: [
      "25 MCQ — संधि, मुहावरे और लोकोक्तियाँ पर",
    ],
    build: [
      "संधि के नियम और मुहावरों की सूची बिना देखे लिखें",
    ],
  },
  {
    week: 36,
    phase: 1,
    title: "उपसर्ग, प्रत्यय, समास, पर्यायवाची, विलोम 📚",
    topic: "Hindi Language",
    learn: [
      "उपसर्ग: हिंदी, संस्कृत, उर्दू उपसर्ग — 50 उदाहरण",
      "प्रत्यय: कृत् और तद्धित प्रत्यय — 50 उदाहरण",
      "समास: 6 प्रकार (अव्ययीभाव, तत्पुरुष, कर्मधारय, द्विगु, द्वंद्व, बहुव्रीहि)",
      "पर्यायवाची: 50 महत्त्वपूर्ण शब्द | विलोम: 50 महत्त्वपूर्ण शब्द",
      "अनेकार्थी शब्द, वाक्य शोधन, विराम चिह्न, अनेक शब्दों के लिए एक शब्द",
    ],
    practice: [
      "30 MCQ — समास, पर्यायवाची, विलोम, एकार्थी शब्द पर",
    ],
    build: [
      "पूरी Hindi का फ्लैश-रिवीजन — दिन 32-36 के नोट्स",
    ],
  },

  // ── Haryana GK — Days 37–48 ───────────────────────────────────────────────

  {
    week: 37,
    phase: 1,
    title: "Haryana History — Ancient Period 🏺",
    topic: "General Knowledge of Haryana",
    learn: [
      "Haryana in prehistoric times: Kalibangan, Rakhigarhi (IVC sites)",
      "Vedic period: Haryana as the land of Mahabharata (Kurukshetra)",
      "Rulers of ancient Haryana: Pandavas, Mauryas, Guptas",
    ],
    practice: [
      "Solve 20 MCQs on ancient Haryana history",
    ],
    build: [
      "List all major archaeological sites in Haryana with their districts",
    ],
  },
  {
    week: 38,
    phase: 1,
    title: "Haryana — Medieval, Modern & Freedom Movement 🏇",
    topic: "General Knowledge of Haryana",
    learn: [
      "Medieval Haryana: Prithviraj Chauhan, Tarain battles, Sultanate and Mughal rule",
      "Modern period: 1857 revolt in Haryana, famous martyrs",
      "Formation of Haryana state (1 November 1966), Punjabi Suba movement",
    ],
    practice: [
      "Solve 20 MCQs on medieval and modern Haryana history",
    ],
    build: [
      "Note all freedom fighters from Haryana with their districts",
    ],
  },
  {
    week: 39,
    phase: 1,
    title: "Haryana Geography — Features, Rivers & Climate 🌾",
    topic: "General Knowledge of Haryana",
    learn: [
      "Location: coordinates, boundaries, neighbouring states",
      "Physical divisions: Shivalik hills, Ghaggar plain, Aravalli range",
      "Rivers: Yamuna, Ghaggar, Saraswati (mythical), Tangri, Markanda",
      "Climate: semi-arid, monsoon; average rainfall, temperature",
    ],
    practice: [
      "Solve 20 MCQs on Haryana geography",
      "Draw a map of Haryana marking divisions and major rivers",
    ],
    build: [
      "Revise all district names (22 districts), headquarters and divisions",
    ],
  },
  {
    week: 40,
    phase: 1,
    title: "Haryana Economy — Agriculture & Industries 🚜",
    topic: "General Knowledge of Haryana",
    learn: [
      "Major crops: wheat, rice, sugarcane, cotton, mustard",
      "Major industries: automobile (Gurugram-Manesar), textiles, pottery (Hisar)",
      "Key economic statistics: per capita income, state GDP, GSDP",
      "Major irrigation canals: Western Yamuna Canal, SYL dispute",
    ],
    practice: [
      "Solve 20 MCQs on Haryana economy and agriculture",
    ],
    build: [
      "List top 5 crops and their producing districts",
    ],
  },
  {
    week: 41,
    phase: 1,
    title: "Haryana Civics & Polity — Govt Structure 🏛️",
    topic: "General Knowledge of Haryana",
    learn: [
      "Governor, Chief Minister, State Legislature (unicameral Vidhan Sabha)",
      "Lok Sabha seats (10) and Rajya Sabha seats (5) from Haryana",
      "State capital: Chandigarh (shared); Judicial capital: Chandigarh",
      "22 districts, 6 divisions, 93 sub-divisions (tehsils), 22 district courts",
      "Haryana Civil Services structure; important government schemes",
    ],
    practice: [
      "Solve 20 MCQs on Haryana government structure",
    ],
    build: [
      "Memorise current Governor, CM, Speaker of Haryana",
    ],
  },
  {
    week: 42,
    phase: 1,
    title: "Haryana Environment — Forests, Wildlife & Parks 🌳",
    topic: "General Knowledge of Haryana",
    learn: [
      "Forest cover: percentage, types (tropical dry deciduous)",
      "Wildlife sanctuaries: Sultanpur Bird Sanctuary, Kalesar National Park, Chilla Wildlife Sanctuary",
      "State animal: Blackbuck; State bird: Black Francolin (Kala Teetar); State tree: Peepal; State flower: Lotus",
      "Environmental issues: groundwater depletion, air quality (NCR region)",
    ],
    practice: [
      "Solve 20 MCQs on Haryana environment and wildlife",
    ],
    build: [
      "Revise all state symbols (animal, bird, tree, flower, sport)",
    ],
  },
  {
    week: 43,
    phase: 1,
    title: "Haryana Art & Culture — Folk Dances & Music 🥁",
    topic: "General Knowledge of Haryana",
    learn: [
      "Folk dances: Phag, Dhamal, Khoria, Gugga, Loor, Saang",
      "Folk music: Ragini, Tappe, Saaang, Jhoomr",
      "Famous folk artists, classical musicians from Haryana",
      "Haryanvi cinema and literature",
    ],
    practice: [
      "Solve 20 MCQs on Haryana art, folk dances and music",
    ],
    build: [
      "Match each folk dance to its occasion or community",
    ],
  },
  {
    week: 44,
    phase: 1,
    title: "Haryana Customs, Society & Traditions 🎪",
    topic: "General Knowledge of Haryana",
    learn: [
      "Major festivals: Teej, Baisakhi, Gugga Navami, Lohri, Holi of Haryana",
      "Traditional dress: Dhoti-Kurta, Phulkari, Ghunghat custom",
      "Khap Panchayats: role, history, controversies",
      "Important fairs: Surajkund Mela, Pinjore Heritage Festival",
    ],
    practice: [
      "Solve 20 MCQs on Haryana customs and society",
    ],
    build: [
      "Write 5 unique facts about Haryanvi customs from memory",
    ],
  },
  {
    week: 45,
    phase: 1,
    title: "Haryana Literature — Writers & Folk Literature ✍️",
    topic: "General Knowledge of Haryana",
    learn: [
      "Notable Haryanvi/Hindi writers: Kavi Surdas (Haryana connection), Maithili Sharan Gupt",
      "Modern writers: Manohar Lal, Bansi Lal (political figures who also wrote)",
      "Folk literature: proverbs, folk songs, Ragini tradition",
      "Haryana Sahitya Academy and its awards",
    ],
    practice: [
      "Solve 20 MCQs on Haryana literature and folk traditions",
    ],
    build: [
      "List 10 famous personalities from Haryana (writers, artists, sportspersons)",
    ],
  },
  {
    week: 46,
    phase: 1,
    title: "Haryana Current Affairs — Schemes & Appointments 📰",
    topic: "General Knowledge of Haryana",
    learn: [
      "Key Haryana government schemes: Mhara Gaon Jagmag Gaon, Deen Dayal Jan Awas Yojana, Saksham Yojana, Mukhyamantri Vivah Shagun Yojana",
      "Recent appointments: Governor, CM, DGP, Chief Secretary",
      "Budget highlights and new policy announcements",
    ],
    practice: [
      "Solve 20 MCQs on Haryana government schemes",
      "Read the Haryana government official website news for latest schemes",
    ],
    build: [
      "Make a list of top 10 Haryana state schemes with their purpose",
    ],
  },
  {
    week: 47,
    phase: 1,
    title: "Haryana Current Affairs — Sports, Awards & Events 🏅",
    topic: "General Knowledge of Haryana",
    learn: [
      "Haryana sports achievements: Olympic medals (Sakshi Malik, Bajrang Punia, Neeraj Chopra — Panipat connection)",
      "State sports award: Bhim Award",
      "Key stadiums and sports facilities in Haryana",
      "Recent events: elections, major disasters, state-level achievements",
    ],
    practice: [
      "Solve 20 MCQs on Haryana sports and recent events",
    ],
    build: [
      "List all Haryana sportspersons who have won national/international medals",
    ],
  },
  {
    week: 48,
    phase: 1,
    title: "Haryana GK — Full Revision & Quiz 🏆",
    topic: "General Knowledge of Haryana",
    learn: [
      "Re-read all Haryana GK notes from Days 37–47",
      "Focus on districts, rivers, schemes, sports, culture weak spots",
    ],
    practice: [
      "Take a timed 50-question Haryana GK mock quiz",
    ],
    build: [
      "Note every wrong answer — revise those topics one final time",
    ],
  },

  // ── Revision Phase — Days 49–54 ───────────────────────────────────────────

  {
    week: 49,
    phase: 2,
    title: "Revise General Awareness & General Science 📖",
    topic: "Revision Phase",
    learn: [
      "Re-read all GA notes: history, polity, art, geography",
      "Re-read all General Science notes: physics, chemistry, biology",
    ],
    practice: [
      "Solve 30 mixed MCQs from GA + Science combined",
    ],
    build: [
      "Mark weak topics with red — these need one more targeted revision tomorrow",
    ],
  },
  {
    week: 50,
    phase: 2,
    title: "Revise Reasoning & Quantitative Ability 🧮",
    topic: "Revision Phase",
    learn: [
      "Re-read all Reasoning tricks, shortcuts and diagram methods",
      "Re-read all Quantitative formulas — create a final formula sheet",
    ],
    practice: [
      "Solve 30 mixed MCQs from Reasoning + Quant combined",
    ],
    build: [
      "Time yourself: can you solve 30 Reasoning questions in 20 minutes?",
    ],
  },
  {
    week: 51,
    phase: 2,
    title: "Revise English & Hindi Language 🌐",
    topic: "Revision Phase",
    learn: [
      "Re-read all English grammar rules, vocabulary, idioms",
      "Re-read all Hindi grammar: संधि, समास, मुहावरे, तद्भव-तत्सम",
    ],
    practice: [
      "Solve 25 English + 25 Hindi MCQs",
    ],
    build: [
      "Read 5 idioms and 5 muhavare aloud with their meanings",
    ],
  },
  {
    week: 52,
    phase: 2,
    title: "Revise Haryana GK Weak Areas 🔁",
    topic: "Revision Phase",
    learn: [
      "Focus only on the Haryana GK topics you marked as weak",
      "Re-read schemes, districts, sports, folk culture",
    ],
    practice: [
      "Solve 30 targeted Haryana GK MCQs on your weak topics",
    ],
    build: [
      "Write 5 facts you keep forgetting about Haryana — on paper, 3 times each",
    ],
  },
  {
    week: 53,
    phase: 2,
    title: "Full-Syllabus Flashcard & Formula Revision ⚡",
    topic: "Revision Phase",
    learn: [
      "Go through every flashcard set you've made across all subjects",
      "Revise the master formula sheet (Quant + Science)",
    ],
    practice: [
      "Take a 100-question rapid-fire quiz (all subjects combined)",
    ],
    build: [
      "Highlight every topic that still feels shaky — last chance before mocks",
    ],
  },
  {
    week: 54,
    phase: 2,
    title: "Previous Year Papers Analysis 📄",
    topic: "Revision Phase",
    learn: [
      "Solve 2 Haryana Group D / HSSC previous year question papers",
      "Analyse the paper pattern: subject-wise question count, difficulty",
    ],
    practice: [
      "Re-do questions you got wrong in the previous papers",
    ],
    build: [
      "Make a priority list of topics that appear most frequently in past papers",
    ],
  },

  // ── Mock Test Phase — Days 55–60 ──────────────────────────────────────────

  {
    week: 55,
    phase: 3,
    title: "Full-Length Mock Test 1 + Analysis 📝",
    topic: "Mock Test Phase",
    learn: [
      "Sit a timed full mock test under exam conditions (90 questions, 90 minutes)",
    ],
    practice: [
      "After test: analyse each wrong answer — subject-wise error count",
    ],
    build: [
      "Revise all topics where you scored below 50% in this mock",
    ],
  },
  {
    week: 56,
    phase: 3,
    title: "Full-Length Mock Test 2 + Analysis 📝",
    topic: "Mock Test Phase",
    learn: [
      "Sit a second full mock test — aim to improve from Mock 1 score",
    ],
    practice: [
      "Compare score with Mock 1 — which subjects improved, which didn't?",
    ],
    build: [
      "Targeted 1-hour revision of your lowest-scoring subject from Mock 2",
    ],
  },
  {
    week: 57,
    phase: 3,
    title: "Full-Length Mock Test 3 + Analysis 📝",
    topic: "Mock Test Phase",
    learn: [
      "Sit a third full mock test — focus on accuracy and time management",
    ],
    practice: [
      "Track your time per section — are you spending too long on any area?",
    ],
    build: [
      "Revision sprint: Haryana GK + Reasoning (highest-impact subjects)",
    ],
  },
  {
    week: 58,
    phase: 3,
    title: "Sectional Tests — Weak Subjects Only 🎯",
    topic: "Mock Test Phase",
    learn: [
      "Identify your 2 weakest subjects from Mocks 1–3",
    ],
    practice: [
      "Solve 2 sectional tests (30 questions each) on those weak subjects",
    ],
    build: [
      "Final formula and fact revision for those weak subjects",
    ],
  },
  {
    week: 59,
    phase: 3,
    title: "Full-Length Mock Test 4 + Analysis 📝",
    topic: "Mock Test Phase",
    learn: [
      "Sit the final full mock test — simulate exam day routine",
      "Wake at same time as exam day, eat light, no distractions",
    ],
    practice: [
      "Review only factual errors — don't revise strategy now",
    ],
    build: [
      "Write down your top 10 most important last-minute facts to remember",
    ],
  },
  {
    week: 60,
    phase: 3,
    title: "Final Revision + Confidence Building ✨",
    topic: "Mock Test Phase",
    learn: [
      "Light revision only — your top 10 facts, formula sheet, Haryana GK highlights",
    ],
    practice: [
      "Do 20 easy questions (ones you always get right) — build confidence",
    ],
    build: [
      "Rest well, sleep early, lay out your exam clothes. You're ready, Poojaa! ✦",
    ],
  },
];

export const ROADMAP: WeekDef[] = RAW.map((w) => ({ ...w, phaseName: PHASES[w.phase] }));

// ─── Habits ──────────────────────────────────────────────────────────────────

export const HABITS = [
  { id: "studied", label: "studied today", emoji: "📖" },
  { id: "practiced_qs", label: "solved practice questions", emoji: "📝" },
  { id: "revised", label: "revised previous topics", emoji: "🔁" },
  { id: "read_current", label: "read Haryana current affairs", emoji: "📰" },
  { id: "formula_rev", label: "revised formulas / vocab", emoji: "🧮" },
  { id: "no_phone", label: "no phone distraction time", emoji: "📵" },
  { id: "slept_well", label: "slept 7–8 hours", emoji: "🌙" },
];

// ─── Moods ───────────────────────────────────────────────────────────────────

export const MOODS = [
  { id: "sleepy", label: "thodi neend aai", emoji: "😴" },
  { id: "productive", label: "productive rahi", emoji: "🌸" },
  { id: "overwhelmed", label: "thoda stress tha", emoji: "🫧" },
  { id: "locked", label: "ek dum focused", emoji: "🔒" },
  { id: "hopeful", label: "umeedwaar", emoji: "✨" },
  { id: "proud", label: "khud pe fakhr", emoji: "💪" },
];

// ─── Mock Test Log (replaces Projects) ───────────────────────────────────────

export const PROJECTS = [
  {
    id: "mock_test_1",
    title: "Full Mock Test 1",
    blurb: "First full-length Haryana Group D practice test. Track your score, time taken, and subject-wise breakdown.",
    stack: ["GA", "Science", "Reasoning", "Quant", "English", "Hindi", "Haryana GK"],
    gradient: "from-pink-200 via-rose-200 to-purple-200",
  },
  {
    id: "mock_test_2",
    title: "Full Mock Test 2",
    blurb: "Second full-length practice test. Compare with Test 1 — note which subjects improved.",
    stack: ["GA", "Science", "Reasoning", "Quant", "English", "Hindi", "Haryana GK"],
    gradient: "from-sky-200 via-cyan-200 to-blue-200",
  },
  {
    id: "mock_test_3",
    title: "Full Mock Test 3",
    blurb: "Third practice test — focus on time management and accuracy. Sectional time tracking.",
    stack: ["GA", "Science", "Reasoning", "Quant", "English", "Hindi", "Haryana GK"],
    gradient: "from-amber-200 via-orange-200 to-pink-200",
  },
  {
    id: "mock_test_4",
    title: "Full Mock Test 4",
    blurb: "Final practice test. Simulate exam-day conditions — same timing, same environment.",
    stack: ["GA", "Science", "Reasoning", "Quant", "English", "Hindi", "Haryana GK"],
    gradient: "from-emerald-200 via-teal-200 to-green-200",
  },
];

// ─── Countries (empty — removed, kept for import compat) ─────────────────────

export const COUNTRIES: never[] = [];

// ─── Milestones ───────────────────────────────────────────────────────────────

export const MILESTONES = [
  { id: "finished_ga_week", label: "✅ Completed General Awareness — Days 1–7 done!" },
  { id: "finished_sci_week", label: "✅ Completed General Science — Days 8–14 done!" },
  { id: "finished_reasoning", label: "✅ Completed Reasoning — Days 15–19 done!" },
  { id: "finished_quant", label: "✅ Completed Quantitative Ability — Days 20–26 done!" },
  { id: "finished_english", label: "✅ Completed English Language — Days 27–31 done!" },
  { id: "finished_hindi", label: "✅ Completed Hindi Language — Days 32–36 done!" },
  { id: "finished_haryana_gk", label: "✅ Completed Haryana GK — Days 37–48 done!" },
  { id: "first_revision_done", label: "🔁 Completed first full revision session!" },
  { id: "first_mock_test", label: "📝 Took your first full-length mock test!" },
  { id: "all_mocks_done", label: "🏆 Completed all 4 full-length mock tests!" },
  { id: "exam_ready", label: "✦ Day 60 — You are ready, Poojaa! ✦" },
];

// ─── Letters ──────────────────────────────────────────────────────────────────

export const LETTERS = [
  {
    id: 0,
    title: "Day 1, Poojaa ✦",
    body: "Hi Poojaa. You opened this app, and that already counts as one brave step. You don't have to cover the whole syllabus today. Just sit with Day 1, read the topics, and let yourself begin. I'm proud of you for simply showing up.",
  },
  {
    id: 1,
    title: "After your first subject — General Awareness",
    body: "You just finished your first full subject block. Seven days of history, polity, art and geography. That's not small, Poojaa — that's a foundation. Every answer you get right in the exam one day will trace back to what you studied this week. Keep going.",
  },
  {
    id: 2,
    title: "When Reasoning feels impossible",
    body: "I know — Reasoning feels like a puzzle someone designed just to confuse you. But here's the truth: every trick you've learned, every clock-angle formula you've memorised, that's your brain getting sharper. You're not stuck. You're growing. One more question, then a cup of chai. ♡",
  },
  {
    id: 3,
    title: "Halfway through the 60 days",
    body: "Poojaa. You are at day 30. Half the journey is behind you. The syllabus that looked so big in week one? You've already covered so much of it. The Haryana GK block is still ahead — and I know you'll handle it the same way you've handled everything else: one day at a time.",
  },
  {
    id: 4,
    title: "On a hard day",
    body: "It's okay to have a slow day. Close the notes. Eat something warm. Drink water. Take a walk outside if you can. The exam will still be there. The topics will still be there. So will I. Rest is not giving up — rest is charging up.",
  },
  {
    id: 5,
    title: "When you walk into that exam hall",
    body: "Sixty days of showing up every morning. Sixty days of questions solved, notes written, formulas memorised, Hindi grammar revised, Haryana GK read. You carry all of that in with you today. You are not just prepared — you are ready. Go show them what Poojaa can do. ✦",
  },
];

// ─── Dialogues (mascot/daily) ─────────────────────────────────────────────────

export const DIALOGUES = [
  "Ek aur sawaal sahi kiya? That's literally so impressive, Poojaa.",
  "Thoda thaka lagta hai? Chai pi aao — notes phir bhi yaheen hai. ♡",
  "Haryana GK padho aur ek formula dohrao please.",
  "You're becoming the person you used to only dream about being.",
  "One more mock test closer to that sarkari naukri. ✦",
  "Poojaa. Saans lo. Phir notes kholo.",
  "Mujhe tum par itna garv hai aur ye sirf Tuesday hai.",
];
