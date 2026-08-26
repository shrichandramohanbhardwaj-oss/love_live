import { media } from "../media";

export type Role = "maa" | "wife";

export type TaskKind =
  | "diya"
  | "write"
  | "hold"
  | "beads"
  | "cards"
  | "collect"
  | "choose"
  | "bloom"
  | "spell"
  | "fill"
  | "twinDiya"
  | "promises"
  | "unlock";

export interface MemoryCard {
  title: string;
  text: string;
}

export interface TaskDef {
  id: string;
  kind: TaskKind;
  emoji: string;
  title: string;
  hindi: string;
  hint: string;
  writePrompt?: string;
  writePlaceholder?: string;
  beads?: string[];
  cards?: MemoryCard[];
  collectEmoji?: string;
  collectNeed?: number;
  collectLabel?: string;
  choices?: string[];
  fillLines?: { before: string; after: string; answer: string }[];
  fillOptions?: string[];
  promises?: string[];
  unlockWord?: string;
}

export interface RoleTheme {
  role: Role;
  name: string;
  englishName: string;
  honor: string;
  greeting: string;
  tagline: string;
  photo: string;
  photoAlt: string;
  accent: string;
  tasks: TaskDef[];
  shayari: string[];
  letter: string[];
  thanks: string;
}

export const CHANDRA = {
  name: "श्री चन्द्र मोहन भारद्वाज",
  short: "चन्द्र मोहन",
  english: "Shri Chandra Mohan Bhardwaj",
  photos: [media.chandraPortrait, media.chandraRed, media.chandraSmile],
};

export const maaTheme: RoleTheme = {
  role: "maa",
  name: "वर्षा रानी",
  englishName: "Barsha Rani",
  honor: "माँ",
  greeting: "माँ वर्षा रानी, आपका नमन",
  tagline: "ममता का साया — हर जन्म की पहली देवी",
  photo: media.barshaRani,
  photoAlt: media.barshaBlessing,
  accent: "gold",
  tasks: [
    {
      id: "diya",
      kind: "diya",
      emoji: "🪔",
      title: "दीया जलाओ",
      hindi: "माँ का उजाला",
      hint: "दीये को छूकर जलाओ — माँ का प्रकाश चन्द्र मोहन के जीवन में उतरे।",
    },
    {
      id: "aashirwad",
      kind: "write",
      emoji: "🙏",
      title: "आशीर्वाद लिखो",
      hindi: "माँ का वरदान",
      hint: "बेटे के माथे पर रखी माँ की हथेली — शब्द बनकर उतरे।",
      writePrompt: "चन्द्र मोहन के लिए माँ का आशीर्वाद",
      writePlaceholder:
        "बेटा चन्द्र मोहन, तुझे सुख, शांति, यश और लंबी आयु मिले। माँ का आँचल हमेशा तेरे सिर पर रहे…",
    },
    {
      id: "hug",
      kind: "hold",
      emoji: "🤗",
      title: "गोद में लो",
      hindi: "ममता की गोद",
      hint: "दिल को तीन साँस तक दबाए रखो — माँ का गले लगना पूरा हो।",
    },
    {
      id: "mala",
      kind: "beads",
      emoji: "📿",
      title: "आशीष की माला",
      hindi: "नौ मनके, नौ दुआएँ",
      hint: "हर मनके को छुओ — एक-एक आशीष जागे।",
      beads: ["सुख", "शांति", "आयु", "यश", "विद्या", "भक्ति", "प्रेम", "साहस", "कृपा"],
    },
    {
      id: "yaadein",
      kind: "cards",
      emoji: "📖",
      title: "बचपन की यादें",
      hindi: "गोद के चाँद",
      hint: "हर याद पलटो — छोटा चन्द्र मोहन फिर मुस्कुराए।",
      cards: [
        {
          title: "पहला ‘माँ’",
          text: "जब छोटे चन्द्र मोहन ने पहली बार अधूरी ज़ुबान से ‘माँ’ कहा था — वर्षा रानी के संसार में दीवाली जल उठी थी।",
        },
        {
          title: "तिलक वाला भोर",
          text: "हर सुबह माँ की उँगली से माथे पर चंदन — और बेटा मंदिर की ओर ऐसे चला जैसे जगत् का दीप हो।",
        },
        {
          title: "आँचल की छाँव",
          text: "जब दुनिया भारी लगी, माँ के आँचल की खुशबू ने कहा — बेटा, तू अकेला नहीं। मैं वर्षा हूँ, मैं बरसूँगी।",
        },
        {
          title: "पूजा का साथी",
          text: "घंटियाँ, धूप, श्री हरि का नाम — और माँ के पास बैठा वो बालक, जो आज श्री चन्द्र मोहन भारद्वाज है।",
        },
      ],
    },
    {
      id: "boondein",
      kind: "collect",
      emoji: "🌧️",
      title: "वर्षा की बूँदें",
      hindi: "नाम में ही वरदान",
      hint: "वर्षा रानी की प्रेम-बूँदें इकट्ठा करो — बारह बूँदें, बारह आशीष।",
      collectEmoji: "💧",
      collectNeed: 12,
      collectLabel: "प्रेम की बूँदें",
    },
    {
      id: "vachan",
      kind: "choose",
      emoji: "🌼",
      title: "माँ का वचन",
      hindi: "तीन व्रत, एक छाँव",
      hint: "कम से कम तीन वचन चुनो — माँ का वादा अमर हो।",
      choices: [
        "मेरा आँचल तेरे सिर से कभी न हटे",
        "तेरी भूख से पहले मेरी नींद टूटे",
        "तेरे हर संकट में मेरी दुआ खड़ी रहे",
        "तेरा नाम लेते ही मेरा दिल झुक जाए",
        "मैं हर जन्म में तेरी माँ बनूँ",
      ],
    },
    {
      id: "phool",
      kind: "bloom",
      emoji: "🌺",
      title: "आँचल के फूल",
      hindi: "आठ फूल, एक माँ",
      hint: "कली को छूकर खिलाओ — माँ के आँगन में बसंत आ जाए।",
    },
  ],
  shayari: [
    "माँ… तेरा आँचल मेरा आसमान है,\nवर्षा रानी, तेरी ममता वरदान है।",
    "चन्द्र मोहन तेरी गोद का चाँद है,\nतेरे आशीष से ही उसका हर दिन शान है।",
    "तू चूल्हे की गर्मी, तू मंदिर की आरती,\nतेरे बिना ये संसार अधूरी इबादत है।",
    "बरसे तू दुआ बनकर, रानी बनकर छाँव बनकर —\nमाँ, तू हर जन्म की पहली पूजा है।",
  ],
  letter: [
    "माँ वर्षा रानी,",
    "आपकी गोद वो मंदिर है जहाँ श्री चन्द्र मोहन का पहला सूरज उगा। आपकी ममता वो वर्षा है जिससे ये बगीचा हरा रहा।",
    "आज बेटा आपके चरणों में सिर रखता है — शुक्रिया माँ, जो आप हो।",
  ],
  thanks:
    "माँ, आपके प्रेम के सागर में चन्द्र मोहन मोती है। आपका आशीर्वाद ही उसकी सबसे बड़ी पूँजी है।",
};

export const wifeTheme: RoleTheme = {
  role: "wife",
  name: "हिमाश्री भारद्वाज",
  englishName: "Himashree Bhardwaj",
  honor: "पत्नी",
  greeting: "प्रिय हिमाश्री, तुम्हारा स्वागत है",
  tagline: "हिम की शीतल छाँव — और एक पूरा संसार",
  photo: media.himashree,
  photoAlt: media.himashreeRomantic,
  accent: "rose",
  tasks: [
    {
      id: "patra",
      kind: "write",
      emoji: "💌",
      title: "प्रेम पत्र",
      hindi: "दिल की स्याही",
      hint: "चन्द्र मोहन के नाम एक पत्र लिखो — सील होकर खिलेगा।",
      writePrompt: "मेरे चन्द्र मोहन के नाम",
      writePlaceholder:
        "मेरे चन्द्र मोहन, तुम मेरी पहली और आखिरी दुआ हो। तुम्हारे बिना मेरा हर गीत अधूरा है। I Love You…",
    },
    {
      id: "ily",
      kind: "spell",
      emoji: "💗",
      title: "I LOVE YOU",
      hindi: "तीन शब्द, एक जहाँ",
      hint: "अक्षरों को सही क्रम में छुओ — I LOVE YOU जागे।",
    },
    {
      id: "gulaab",
      kind: "collect",
      emoji: "🌹",
      title: "गुलाब की बारिश",
      hindi: "पंद्रह फूल, एक इश्क़",
      hint: "उड़ते गुलाब चुनो — हिमाश्री के बाग़ में बसंत भर दो।",
      collectEmoji: "🌹",
      collectNeed: 15,
      collectLabel: "प्रेम के गुलाब",
    },
    {
      id: "shayari",
      kind: "fill",
      emoji: "🪶",
      title: "शायरी पूरी करो",
      hindi: "इश्क़ के मिसरे",
      hint: "सही शब्द चुनो — शायरी चन्द्र मोहन तक पहुँचे।",
      fillLines: [
        { before: "हिमाश्री तू मेरी ", after: " है", answer: "धड़कन" },
        { before: "तेरे बिना अधूरा ", after: " है", answer: "जहाँ" },
        { before: "तेरी हँसी मेरी ", after: " है", answer: "पूजा" },
      ],
      fillOptions: ["धड़कन", "दुनिया", "जहाँ", "पूजा", "सज़ा", "हवा"],
    },
    {
      id: "joda",
      kind: "twinDiya",
      emoji: "🔥",
      title: "जोड़ा दीया",
      hindi: "दो लौ, एक रोशनी",
      hint: "पहले बायाँ, फिर दायाँ दीया जलाओ — लौ एक हो जाए।",
    },
    {
      id: "nazar",
      kind: "cards",
      emoji: "👁️",
      title: "पहली नज़र",
      hindi: "वो पल, वो नाम",
      hint: "चार पन्ने पलटो — पहली नज़र फिर ताज़ा हो।",
      cards: [
        {
          title: "मंदिर की देहरी",
          text: "घंटियों के बीच जब चन्द्र मोहन मुस्कुराए — हिमाश्री, दुनिया उसी मुस्कान में ठहर गई।",
        },
        {
          title: "नाम का पहला उच्चार",
          text: "‘हिमाश्री’ — जैसे हिमालय की हवा किसी के होंठों से उतरे। नाम ही माला बन गया।",
        },
        {
          title: "दो परछाइयाँ",
          text: "एक रास्ता, दो कदम। एक आरती, दो आँखें। फिर से कुछ अलग न रहा — बस हम।",
        },
        {
          title: "हमेशा के लिए",
          text: "भारद्वाज के आँगन में दो दीये। एक चन्द्र, एक हिम। और बीच में वो वचन — I Love You.",
        },
      ],
    },
    {
      id: "vaade",
      kind: "promises",
      emoji: "💍",
      title: "इश्क़ के वादे",
      hindi: "पाँच वचन",
      hint: "सभी वचन स्वीकार करो — दिल की मंगनी पूरी हो।",
      promises: [
        "मैं तुम्हारी हर सुबह की पहली दुआ रहूँगी",
        "तुम्हारे मंदिर का दीया बुझने न दूँगी",
        "हँसना, रोना, मौन — सब तुम्हारे संग बाँटूँगी",
        "तुम्हारा नाम मेरी आखिरी साँस तक रहेगा",
        "मैं हर जन्म में हिमाश्री भारद्वाज बनूँगी",
      ],
    },
    {
      id: "taala",
      kind: "unlock",
      emoji: "🔐",
      title: "दिल का ताला",
      hindi: "चाबी तुम्हारा नाम",
      hint: "तीन चाबियाँ इकट्ठा करो, फिर प्रेम-शब्द लिखो।",
      unlockWord: "I LOVE YOU",
    },
  ],
  shayari: [
    "हिमाश्री… नाम में हिम की शीतल छाँव है,\nश्री में छिपी मेरी सारी चाह है।",
    "तेरी हँसी से रोशन है ये जहाँ,\nतू मेरी जान, तू मेरी दुआ है।",
    "मैं शायरी लिखूँ या लिखूँ तेरा नाम —\nदोनों एक हैं, तू ही मेरी शाम है।",
    "I Love You… तीन शब्द, एक जहाँ,\nहिमाश्री भारद्वाज — मेरी जान।",
  ],
  letter: [
    "मेरी हिमाश्री भारद्वाज,",
    "तुम वो हिम हो जो जलन बुझाती हो, वो श्री हो जिससे मेरा घर मंदिर लगता है। चन्द्र मोहन का चांद तुम्हारे बिना अधूरा है।",
    "आज ये दिल सिर्फ़ इतना कहता है — I Love You. हमेशा। हर जन्म।",
  ],
  thanks:
    "हिमाश्री, तुम्हारे प्रेम ने चन्द्र मोहन के जीवन को कविता बना दिया। तुम धन्य हो, तुम प्रिय हो, तुम घर हो।",
};

export const welcomeLines = [
  "Hi…",
  "tum Shri Chandra Mohan ki",
  "Maa ho ya Wife?",
];

export const finaleThanks = [
  "श्री चन्द्र मोहन भारद्वाज",
  "आपके प्रेम ने ये संसार सजाया।",
  "माँ को देवी बनाया, पत्नी को दुआ बनाया।",
  "आपके प्यार के लिए… शुक्रिया।",
  "I Love You.",
];
