import actFamilies from "@/assets/bird-care.png";
import actEducation from "@/assets/Education-and-student-support-1.jpeg";
import actAnimals from "@/assets/Animal.jpeg";
import actEnv from "@/assets/act-environment.jpg";
import actAwareness from "@/assets/act-awareness.jpg";
import actDisaster from "@/assets/act-disaster.jpg";
import {
  HeartHandshake,
  GraduationCap,
  PawPrint,
  Leaf,
  Megaphone,
  LifeBuoy,
} from "lucide-react";

const prashantImg = "/gallery/prashant.png";
const mamrajImg = "/gallery/mamraj.png";
const prakashImg = "/gallery/prakash.png";
const kisanImg = "/gallery/kisan.png";
const ramniwasImg = "/gallery/ramniwas.png";
const opImg = "/gallery/op.png";
const sohanImg = "/gallery/sohan.png";

export const stats = [
  { label: "Families Helped", value: 1240 },
  { label: "Students Supported", value: 860 },
  { label: "Animals Served", value: 3200 },
  { label: "Trees Planted", value: 5400 },
  { label: "Active Volunteers", value: 215 },
];

export const activities = [
  {
    id: "families",
    icon: HeartHandshake,
    image: actFamilies,
    title: "जरूरतमंद परिवारों की सहायता",
    subtitle: "Support for Needy Families",
    items: ["Food & Ration Support", "Medical Assistance", "Emergency Help"],
    color: "from-[oklch(0.72_0.19_45)] to-[oklch(0.82_0.16_70)]",
  },
  {
    id: "education",
    icon: GraduationCap,
    image: actEducation,
    title: "शिक्षा एवं छात्र सहायता",
    subtitle: "Education & Student Support",
    items: ["Books Distribution", "School Fee Support", "Scholarships", "Career Guidance"],
    color: "from-[oklch(0.6_0.16_260)] to-[oklch(0.7_0.16_220)]",
  },
  {
    id: "animals",
    icon: PawPrint,
    image: actAnimals,
    title: "पशु एवं पक्षी सेवा",
    subtitle: "Care for Animals & Birds",
    items: ["Animal Feeding", "Bird Water Pots", "Rescue Support"],
    color: "from-[oklch(0.7_0.14_50)] to-[oklch(0.8_0.16_90)]",
  },
  {
    id: "environment",
    icon: Leaf,
    image: actEnv,
    title: "पर्यावरण संरक्षण",
    subtitle: "Environmental Protection",
    items: ["Tree Plantation", "Cleanliness Drives", "Water Conservation"],
    color: "from-[oklch(0.55_0.13_155)] to-[oklch(0.7_0.14_140)]",
  },
  {
    id: "awareness",
    icon: Megaphone,
    image: actAwareness,
    title: "सामाजिक जागरूकता",
    subtitle: "Social Awareness",
    items: ["Awareness Campaigns", "Health Camps", "Community Programs"],
    color: "from-[oklch(0.65_0.18_330)] to-[oklch(0.72_0.16_15)]",
  },
  {
    id: "disaster",
    icon: LifeBuoy,
    image: actDisaster,
    title: "आपदा राहत कार्य",
    subtitle: "Disaster Relief",
    items: ["Flood Relief", "Emergency Support", "Disaster Assistance"],
    color: "from-[oklch(0.62_0.2_25)] to-[oklch(0.72_0.18_55)]",
  },
];

export const testimonials = [
  {
    name: "PRASHANT YADAV",
    role: "Sr. DevOps Engineer",
    image: prashantImg,
    quote:
      "सत्य करुणा सेवा केवल एक संस्था नहीं बल्कि समाज सेवा का एक परिवार है, जहाँ हर सदस्य मिलकर बदलाव लाने का प्रयास करता है।",
  },
  {
    name: "RAMNIWAS YADAV",
    role: "yadav construction company",
    image: ramniwasImg,
    quote: "सामाजिक सेवा के माध्यम से समाज को वापस कुछ देना मेरे जीवन का महत्वपूर्ण उद्देश्य है।",
  },
  {
    name: "SOHAN YADAV",
    role: "Founder OpsStation",
    image: sohanImg,
    quote:
      "समाज सेवा केवल मदद करने का माध्यम नहीं है, बल्कि लोगों के जीवन में सकारात्मक परिवर्तन लाने का एक सशक्त प्रयास है। सत्य करुणा सेवा के साथ जुड़कर मुझे सेवा का वास्तविक आनंद मिला है।",
  },
  {
    name: "PRAKASH YADAV",
    role: "Co-Founder OpsStation",
    image: prakashImg,
    quote: "पारदर्शिता, सेवा और समर्पण ही इस संस्था की सबसे बड़ी ताकत है।",
  },
  {
    name: "KISAN YADAV",
    role: "K.K Fashion point",
    image: kisanImg,
    quote: "जरूरतमंद लोगों के चेहरे पर मुस्कान लाना ही हमारे लिए सबसे बड़ा पुरस्कार है।",
  },
  {
    name: "MAMRAJ YADAV",
    role: "Sr. DevOps Engineer",
    image: mamrajImg,
    quote:
      "जब हम सब मिलकर छोटे-छोटे प्रयास करते हैं, तो उनका प्रभाव समाज में बहुत बड़ा बदलाव लेकर आता है।",
  },
  {
    name: "OMPRAKASH (O.P)",
    role: "Royal Fashion point",
    image: opImg,
    quote:
      "सेवा का वास्तविक अर्थ तब समझ आता है जब किसी जरूरतमंद की सहायता करके उसके चेहरे पर खुशी देखी जाए। यही भावना हमें निरंतर समाज सेवा के लिए प्रेरित करती है।",
  },
];
export const stories = [
  {
    title: "जरूरतमंद परिवारों तक सहायता",
    body: "Satya Karuna Foundation के सदस्यों द्वारा समय-समय पर जरूरतमंद परिवारों तक राशन, कपड़े और आवश्यक सामग्री पहुँचाई जाती है।",
    tag: "Family Support",
  },
  {
    title: "शिक्षा से उज्जवल भविष्य",
    body: "कई विद्यार्थियों को पुस्तकें, कॉपियाँ, स्कूल फीस सहायता और शैक्षणिक सामग्री उपलब्ध कराकर उनकी पढ़ाई जारी रखने में सहयोग दिया गया।",
    tag: "Education",
  },
  {
    title: "पशु एवं पक्षी सेवा",
    body: "गर्मी के मौसम में पक्षियों के लिए परिंडे लगाए गए तथा बेसहारा पशुओं के भोजन और देखभाल की व्यवस्था की गई।",
    tag: "Animal Care",
  },
];

export const faqs = [
  {
    q: "What is the monthly contribution?",
    a: "Every member contributes ₹200 per month. Members may voluntarily contribute more whenever they wish.",
  },
  {
    q: "Where does my money go?",
    a: "100% of collected funds are used for social welfare — families in need, students, animals, environment, and emergency relief.",
  },
  {
    q: "How do I join the Foundation?",
    a: "Fill the Join Foundation form. Our team contacts you within 24 hours to onboard you and add you to our member group.",
  },
  {
    q: "Is my donation receipt available?",
    a: "Yes. Every donation is acknowledged with a receipt and a short impact update on how the funds were used.",
  },
  {
    q: "Can I volunteer without contributing?",
    a: "Absolutely. Volunteering your time is just as valuable — we welcome help in events, content, fundraising, and on-ground work.",
  },
];
