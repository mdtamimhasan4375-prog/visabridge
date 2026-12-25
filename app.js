/* VisaBridge Consultancy — front-end application.
   All account and booking data stays in this browser (localStorage).
   Passwords are stored only as a salted hash, never in plain text,
   and nothing is sent to any server. */
"use strict";

/* ---------------- data ---------------- */
const DESTINATIONS = [
 {id:"canada",name:"Canada",city:"Toronto · Vancouver · Montreal",region:"North America",img:"images/canada.jpg",
  tagline:"Study, work and settle in one of the world's most welcoming countries.",
  types:["Student","Work","Visit","Family"],fee:45000,govt:"CAD 150–235 application + biometrics",days:45,success:92,rating:4.9,reviews:1284,
  intake:"Jan · May · Sep",lang:"IELTS 6.0+ (study)",
  about:"Canada remains the top choice for Bangladeshi students and skilled workers thanks to post-study work permits of up to three years, clear permanent-residence pathways and a large, supportive Bangladeshi community in Toronto and Calgary.",
  requirements:["Valid passport with at least 12 months validity","Proof of funds covering tuition and living costs","IELTS or equivalent language score for study and work routes","Letter of acceptance from a designated learning institution (study)","Clean police clearance certificate","Upfront medical examination from a panel physician"],
  documents:["Passport (all pages, colour scan)","National ID and birth certificate","Academic transcripts and certificates","IELTS test report form","Bank statements for the last 6 months","Statement of purpose / study plan","Police clearance certificate","Digital photo (35 × 45 mm, white background)"],
  steps:["Profile assessment and route selection","Institution application and offer letter","GIC / funds arrangement and tuition deposit","Visa file preparation and submission","Biometrics at the VAC in Dhaka","Decision, passport stamping and pre-departure briefing"]},
 {id:"uk",name:"United Kingdom",city:"London · Manchester · Edinburgh",region:"Europe",img:"images/uk.jpg",
  tagline:"World-ranked universities and a two-year Graduate Route after study.",
  types:["Student","Work","Visit","Business"],fee:42000,govt:"GBP 490–1,258 + Immigration Health Surcharge",days:21,success:94,rating:4.9,reviews:1107,
  intake:"Jan · Sep",lang:"IELTS UKVI 5.5–6.5",
  about:"The UK offers one-year master's degrees, the Graduate Route work visa and a fast, predictable student visa process. Our team works with universities across England, Scotland and Wales and prepares every CAS and financial document with you.",
  requirements:["CAS from a licensed student sponsor","Maintenance funds held for 28 consecutive days","IELTS UKVI or university-approved English test","TB test certificate from an approved clinic","Academic progression from previous study"],
  documents:["Passport and previous travel history","CAS letter from the university","Bank statements showing 28-day maintenance","IELTS UKVI test report","TB certificate","Academic certificates and transcripts","ATAS certificate (where required)"],
  steps:["University shortlisting and application","Offer, deposit and CAS issuance","Funds and TB test preparation","Online visa form and IHS payment","Biometrics at the VAC","Decision and BRP / eVisa setup guidance"]},
 {id:"usa",name:"United States",city:"New York · Texas · California",region:"North America",img:"images/usa.jpg",
  tagline:"F-1 study, B1/B2 visit and business travel with interview preparation.",
  types:["Student","Visit","Business","Family"],fee:48000,govt:"USD 185–205 MRV fee + SEVIS (study)",days:30,success:88,rating:4.8,reviews:986,
  intake:"Jan · Aug",lang:"TOEFL / IELTS / Duolingo",
  about:"US visas are decided largely at the interview. We prepare your DS-160, financial story and interview answers through mock sessions with consultants who have guided more than a thousand applicants to the Dhaka consulate.",
  requirements:["DS-160 confirmation and MRV fee receipt","I-20 from a SEVP-certified school (F-1)","Strong ties to Bangladesh and clear travel purpose","Sponsor financial documents","Consular interview attendance in Dhaka"],
  documents:["Passport valid at least 6 months beyond travel","DS-160 confirmation page","Interview appointment confirmation","I-20 and SEVIS fee receipt (students)","Bank statements and sponsor affidavit","Employment / business documents","Academic records and test scores"],
  steps:["Route and school selection","DS-160 filing and fee payment","Interview slot booking","Document file and mock interviews","Consular interview in Dhaka","Passport collection and travel briefing"]},
 {id:"australia",name:"Australia",city:"Sydney · Melbourne · Brisbane",region:"Oceania",img:"images/australia.jpg",
  tagline:"Subclass 500 study and skilled migration with generous work rights.",
  types:["Student","Work","Visit","Family"],fee:44000,govt:"AUD 1,600 (student) · AUD 195 (visitor)",days:35,success:91,rating:4.8,reviews:874,
  intake:"Feb · Jul · Nov",lang:"IELTS 6.0+ (study)",
  about:"Australia combines top-100 universities, part-time work rights during study and the Temporary Graduate visa. We assess Genuine Student criteria carefully so your statement and finances tell one consistent story.",
  requirements:["Confirmation of Enrolment (CoE) from a CRICOS provider","Genuine Student statement","Overseas Student Health Cover (OSHC)","Proof of funds for tuition, travel and living costs","English language evidence"],
  documents:["Passport and national ID","CoE and offer letter","OSHC policy certificate","Bank statements / education loan sanction","IELTS or PTE score report","Academic transcripts","Genuine Student statement"],
  steps:["Course and city selection","Offer and CoE after deposit","OSHC and funds documentation","ImmiAccount lodgement","Biometrics and health examination","Grant letter and arrival support"]},
 {id:"germany",name:"Germany",city:"Berlin · Munich · Hamburg",region:"Europe",img:"images/germany.jpg",
  tagline:"Low-tuition public universities and the new Opportunity Card.",
  types:["Student","Work","Visit","Business"],fee:38000,govt:"EUR 75–90 visa fee + blocked account",days:40,success:90,rating:4.7,reviews:642,
  intake:"Apr · Oct",lang:"IELTS 6.0 / German A2–B1",
  about:"Germany's public universities charge little or no tuition, and the Chancenkarte (Opportunity Card) lets skilled workers job-search on the ground. We handle APS verification, blocked accounts and embassy appointments end to end.",
  requirements:["University admission (Zulassungsbescheid) for study","Blocked account with the required annual amount","APS certificate for Bangladeshi degrees","Health insurance valid in Germany","Motivation letter and CV in Europass format"],
  documents:["Passport and biometric photos","Admission letter","Blocked account confirmation","APS certificate","Academic certificates with translations","Language certificates","Health insurance proof"],
  steps:["Programme shortlisting via uni-assist","APS verification","Admission and blocked account","Embassy appointment in Dhaka","Visa interview and document check","Enrolment and city registration guidance"]},
 {id:"japan",name:"Japan",city:"Tokyo · Osaka · Fukuoka",region:"Asia",img:"images/japan.jpg",
  tagline:"Language schools, universities and Specified Skilled Worker routes.",
  types:["Student","Work","Visit"],fee:36000,govt:"JPY 3,000–6,000 entry visa fee",days:28,success:93,rating:4.8,reviews:731,
  intake:"Jan · Apr · Jul · Oct",lang:"JLPT N5+ (language school)",
  about:"Japan is actively welcoming Bangladeshi students and skilled workers. We work with language schools and universities in Tokyo, Osaka and Fukuoka, and prepare your Certificate of Eligibility file with meticulous financial documentation.",
  requirements:["Certificate of Eligibility (CoE) issued in Japan","Sponsor financial proof (usually a parent)","Japanese language study record (150+ hours)","Academic completion certificate","Clear study or work plan"],
  documents:["Passport","CoE (original and copy)","Academic certificates","Sponsor bank statements and income proof","Japanese language certificate","Family relationship proof","Photo 4 × 3 cm"],
  steps:["School selection and application","CoE application in Japan","Tuition payment after CoE approval","Embassy visa submission in Dhaka","Decision within about a week of submission","Pre-departure orientation and housing help"]},
 {id:"south-korea",name:"South Korea",city:"Seoul · Busan · Incheon",region:"Asia",img:"images/korea.jpg",
  tagline:"D-2 study, D-4 language and E-9 employment pathways.",
  types:["Student","Work","Visit"],fee:34000,govt:"KRW 60,000–90,000 visa fee",days:24,success:89,rating:4.7,reviews:518,
  intake:"Mar · Sep",lang:"TOPIK / IELTS depending on route",
  about:"South Korea offers affordable tuition, generous scholarships and strong part-time work options. Our consultants prepare bank-balance documentation and study plans that meet consular expectations for D-2 and D-4 visas.",
  requirements:["Standard admission letter from a Korean university","Bank balance certificate (USD 10,000–20,000 by route)","Academic transcripts with apostille/consular attestation","Study plan and self-introduction","TB test for long-term visas"],
  documents:["Passport","Admission letter","Bank balance certificate","Transcripts and certificates (attested)","Family relation certificate","Study plan","Photo 3.5 × 4.5 cm"],
  steps:["University and scholarship matching","Application and admission","Funds documentation","Visa submission in Dhaka","Decision and flight planning","Dormitory and ARC guidance"]},
 {id:"malaysia",name:"Malaysia",city:"Kuala Lumpur · Penang · Johor",region:"Asia",img:"images/malaysia.jpg",
  tagline:"Affordable degrees, EMGS processing and a familiar culture.",
  types:["Student","Visit","Business"],fee:22000,govt:"MYR 1,000–2,000 EMGS + visa approval letter",days:18,success:96,rating:4.8,reviews:823,
  intake:"Jan · May · Sep",lang:"IELTS 5.0–6.0",
  about:"Malaysia is the most affordable quality-study destination for Bangladeshi families, with branch campuses of UK and Australian universities. We manage EMGS, eVAL and single-entry visa steps so you arrive stress-free.",
  requirements:["Offer letter from a Malaysian institution","EMGS approval and eVAL","Medical screening (pre-arrival declaration)","Proof of funds for first year","English proficiency evidence"],
  documents:["Passport (all pages)","Offer letter","Academic certificates and transcripts","Passport photo (white background)","Medical declaration form","Bank statement"],
  steps:["University selection and application","EMGS submission and tracking","eVAL issuance","Single-entry visa at the mission","Travel and airport pickup options","Student pass endorsement after arrival"]},
 {id:"thailand",name:"Thailand",city:"Bangkok · Chiang Mai · Phuket",region:"Asia",img:"images/thailand.jpg",
  tagline:"Tourist, medical, education and business travel made simple.",
  types:["Visit","Student","Business"],fee:12000,govt:"THB 1,000–2,000 visa fee",days:7,success:97,rating:4.8,reviews:694,
  intake:"Year-round",lang:"Not required for visit",
  about:"Thailand is Bangladesh's favourite short-haul destination for holidays, medical treatment and business. We prepare complete tourist and ED-visa files with hotel, flight and financial evidence arranged to consular standards.",
  requirements:["Passport valid 6+ months","Confirmed return flight and hotel booking","Bank statement with healthy balance","Travel itinerary","Invitation letter for business visits"],
  documents:["Passport","Recent photo (3.5 × 4.5 cm)","Bank statements (6 months)","Flight and hotel confirmations","Employment / trade licence proof","Invitation letter (business)"],
  steps:["File preparation and bookings","Online application and fee","Submission through the authorised centre","Decision in about a week","Passport collection","Travel tips and insurance options"]},
 {id:"singapore",name:"Singapore",city:"Singapore",region:"Asia",img:"images/singapore.jpg",
  tagline:"Business, visit and study in Asia's financial hub.",
  types:["Visit","Business","Student","Work"],fee:16000,govt:"SGD 30–90 application fee",days:6,success:95,rating:4.8,reviews:457,
  intake:"Year-round",lang:"IELTS for study routes",
  about:"Singapore visas are fully electronic and fast when the file is right. We prepare visit and business applications with local contact details, travel history presentation and supporting financial documents.",
  requirements:["Passport valid 6+ months","Form 14A completed accurately","Local contact or hotel details","Proof of funds and employment","Return ticket"],
  documents:["Passport bio page scan","Photo (ICA specification)","Form 14A","Bank statement","Employment letter / trade licence","Flight and hotel bookings"],
  steps:["Eligibility and document check","Online submission via authorised agent","ICA processing (usually 3–5 working days)","e-Visa issuance","Print and travel briefing"]},
 {id:"uae",name:"United Arab Emirates",city:"Dubai · Abu Dhabi · Sharjah",region:"Middle East",img:"images/uae.jpg",
  tagline:"Visit, business and employment visas for the Emirates.",
  types:["Visit","Work","Business","Family"],fee:18000,govt:"AED 350–1,200 by visa type",days:5,success:96,rating:4.7,reviews:588,
  intake:"Year-round",lang:"Not required for visit",
  about:"From 30/60-day visit visas to employment entry permits, we process UAE applications through licensed channels with clear pricing and no hidden charges. Family sponsorship files are prepared with attested documents.",
  requirements:["Passport valid 6+ months","Clear colour photo with white background","Return ticket for visit visas","Sponsor documents for family visas","Attested certificates for employment"],
  documents:["Passport scan","Photo","Previous UAE visa copies (if any)","Sponsor Emirates ID and salary certificate (family)","Attested degree (employment)"],
  steps:["Visa type selection","Document upload and payment","Immigration approval","e-Visa issuance by email","Travel and entry guidance"]},
 {id:"france",name:"France (Schengen)",city:"Paris · Lyon · Nice",region:"Europe",img:"images/france.jpg",
  tagline:"Schengen visit, study and business across 29 countries.",
  types:["Visit","Student","Business","Family"],fee:32000,govt:"EUR 90 Schengen visa fee",days:15,success:90,rating:4.8,reviews:466,
  intake:"Year-round · Sep (study)",lang:"IELTS / French by route",
  about:"A French Schengen visa opens 29 European countries. We build day-by-day itineraries, travel insurance and financial files that answer exactly what visa officers look for, and coach you for the VFS appointment.",
  requirements:["Travel medical insurance (EUR 30,000 coverage)","Confirmed flights and accommodation","Bank statements for 6 months","Employment or business proof","Detailed travel itinerary"],
  documents:["Passport with 2 blank pages","Schengen application form","Insurance certificate","Flight and hotel bookings","Bank statements and salary slips","Leave approval / trade licence","Photo (ICAO specification)"],
  steps:["Itinerary and insurance arrangement","Form filling and appointment booking","Biometrics at VFS Dhaka","Consular processing (about 15 days)","Passport collection and travel briefing"]},
 {id:"new-zealand",name:"New Zealand",city:"Auckland · Wellington · Christchurch",region:"Oceania",img:"images/newzealand.jpg",
  tagline:"Study and work in a safe, scenic, English-speaking country.",
  types:["Student","Work","Visit","Family"],fee:40000,govt:"NZD 750 (student) · NZD 441 (visitor)",days:38,success:91,rating:4.8,reviews:402,
  intake:"Feb · Jul",lang:"IELTS 5.5–6.5",
  about:"New Zealand's fee-paying student visa allows part-time work and a post-study work visa of up to three years. We prepare funds-transfer evidence and statements of purpose that satisfy Immigration New Zealand.",
  requirements:["Offer of place from an approved provider","Tuition fee payment evidence","Funds for living costs (NZD 20,000/year)","Medical and police certificates","Genuine intention to study"],
  documents:["Passport","Offer of place and fee receipt","Bank statements / funds transfer proof","IELTS score report","Medical certificate","Police clearance","Statement of purpose"],
  steps:["Institution selection and offer","Fee payment and funds evidence","Online application via RealMe","Medical and biometrics","Decision and eVisa","Arrival and accommodation support"]},
 {id:"ireland",name:"Ireland",city:"Dublin · Cork · Galway",region:"Europe",img:"images/ireland.jpg",
  tagline:"English-speaking EU study with a two-year stay-back option.",
  types:["Student","Work","Visit"],fee:39000,govt:"EUR 60–100 visa fee",days:32,success:92,rating:4.8,reviews:358,
  intake:"Jan · Sep",lang:"IELTS 6.0–6.5",
  about:"Ireland hosts the European headquarters of major tech firms and offers a two-year Third Level Graduate Programme. We prepare financial summaries and study plans tailored to Irish visa officer expectations.",
  requirements:["Letter of acceptance from an Irish institution","Evidence of tuition payment (minimum EUR 6,000)","Access to EUR 10,000 living funds","Private medical insurance","Clear study progression"],
  documents:["Passport and previous passports","Acceptance letter and fee receipt","Bank statements with summary sheet","IELTS report","Medical insurance","Academic records","Sponsor documents (if applicable)"],
  steps:["College selection and application","Fee payment and insurance","Online AVATS application","Document submission via VFS","Decision in 4–8 weeks","Travel and IRP registration guidance"]}
];

const CONSULTANTS = [
 {id:"farhana",name:"Farhana Rahman",role:"Head of Student Visas",exp:11,rating:4.9,cases:2140,langs:["Bangla","English"],spec:["Canada","UK","Australia"],initials:"FR",fee:2500,
  bio:"Former university admissions officer who has guided more than two thousand students to Canada, the UK and Australia. Known for honest assessments and meticulous financial files."},
 {id:"tanvir",name:"Tanvir Ahmed",role:"Senior Consultant — North America",exp:9,rating:4.9,cases:1680,langs:["Bangla","English"],spec:["USA","Canada"],initials:"TA",fee:2500,
  bio:"Specialises in F-1 and B1/B2 interview preparation with mock sessions modelled on real consular questions. His students consistently report feeling calm and ready on interview day."},
 {id:"sharmin",name:"Sharmin Akter",role:"Europe & Schengen Specialist",exp:8,rating:4.8,cases:1325,langs:["Bangla","English","German (A2)"],spec:["Germany","France (Schengen)","Ireland"],initials:"SA",fee:2000,
  bio:"Handles APS verification, blocked accounts and Schengen itineraries. Sharmin personally reviews every travel plan so your file reads clearly to a visa officer."},
 {id:"rakibul",name:"Rakibul Islam",role:"Asia-Pacific Consultant",exp:7,rating:4.8,cases:1490,langs:["Bangla","English","Japanese (N3)"],spec:["Japan","South Korea","Malaysia"],initials:"RI",fee:2000,
  bio:"Lived in Osaka for four years. Rakibul prepares CoE files for Japan, D-2 applications for Korea and EMGS submissions for Malaysia with insider knowledge of each system."},
 {id:"nusrat",name:"Nusrat Jahan",role:"Visit & Family Visa Consultant",exp:6,rating:4.9,cases:1875,langs:["Bangla","English"],spec:["Thailand","Singapore","UAE","United Kingdom"],initials:"NJ",fee:1500,
  bio:"The fastest pair of hands in the office for visit and family visas. Nusrat arranges bookings, insurance and invitation letters so complete files go out the same day."},
 {id:"arif",name:"Arif Chowdhury",role:"Work & Migration Consultant",exp:10,rating:4.8,cases:1150,langs:["Bangla","English"],spec:["Australia","New Zealand","UAE"],initials:"AC",fee:2500,
  bio:"Focuses on skilled work routes and employer-sponsored permits, with careful document attestation and realistic timelines explained before you commit to anything."}
];

const PACKAGES = [
 {id:"essential",name:"Essential",price:15000,tag:"For straightforward visit visas",features:["Eligibility assessment","Document checklist and review","Application form filling","Appointment booking","Email support"]},
 {id:"complete",name:"Complete",price:35000,tag:"Our most chosen package",popular:true,features:["Everything in Essential","Dedicated consultant","Statement of purpose / cover letter drafting","Financial file structuring","Mock interview session","Priority WhatsApp support","Pre-departure briefing"]},
 {id:"premium",name:"Premium",price:65000,tag:"End-to-end, handled for you",features:["Everything in Complete","University / employer application handling","Scholarship and loan guidance","Two mock interview sessions","Accommodation and flight guidance","Family member file included","Dedicated relationship manager"]}
];

const ADDONS = [
 {id:"mock",name:"Extra mock interview session",price:3000},
 {id:"sop",name:"Statement of purpose writing",price:5000},
 {id:"insurance",name:"Travel medical insurance arrangement",price:4500},
 {id:"translation",name:"Document translation (per set)",price:2500},
 {id:"attestation",name:"Certificate attestation assistance",price:4000},
 {id:"courier",name:"Passport courier delivery",price:600}
];

const STORIES = [
 {name:"Mehedi Hasan",from:"Dhaka",dest:"Canada",type:"Student",year:2025,rating:5,img:"images/graduation.jpg",
  text:"Farhana ma'am rebuilt my financial file after another agency had made a mess of it. My study permit was approved in five weeks, and the pre-departure session answered every question my parents had."},
 {name:"Priya Das",from:"Chattogram",dest:"United Kingdom",type:"Student",year:2025,rating:5,img:"images/students.jpg",
  text:"From choosing universities to my CAS and visa, everything was explained in plain Bangla. I am now doing my MSc in Manchester and working part-time under the Graduate Route plan we discussed."},
 {name:"Sabbir Rahman",from:"Sylhet",dest:"USA",type:"Student",year:2024,rating:5,img:"images/airport.jpg",
  text:"The mock interviews were the difference. Tanvir sir asked me harder questions than the consular officer did. My F-1 was approved on the first attempt."},
 {name:"Ayesha Siddiqua",from:"Khulna",dest:"Japan",type:"Student",year:2025,rating:5,img:"images/japan.jpg",
  text:"Rakibul vai prepared my CoE file and even helped my father organise his bank documents. I am now in a language school in Osaka and planning for university next year."},
 {name:"Rashedul Karim",from:"Rajshahi",dest:"Germany",type:"Student",year:2024,rating:4,img:"images/germany.jpg",
  text:"APS, blocked account, embassy appointment — Sharmin ma'am tracked every step and sent reminders before each deadline. Studying in Berlin now with almost no tuition."},
 {name:"Fatema Begum",from:"Barishal",dest:"United Kingdom",type:"Family",year:2025,rating:5,img:"images/uk.jpg",
  text:"I wanted to visit my daughter in London. Nusrat arranged my invitation letter, bank file and insurance, and my visit visa came in twelve days. Very respectful service for senior citizens."},
 {name:"Imran Hossain",from:"Cumilla",dest:"Australia",type:"Work",year:2024,rating:5,img:"images/australia.jpg",
  text:"Arif sir was honest about timelines from day one — no false promises. My employer-sponsored visa was granted exactly when he said it would be."},
 {name:"Sharika Islam",from:"Dhaka",dest:"Malaysia",type:"Student",year:2025,rating:5,img:"images/malaysia.jpg",
  text:"EMGS tracking updates came to my phone at every stage. eVAL, single-entry visa, airport pickup — I did not have to chase anyone for anything."},
 {name:"Tanisha Rahman",from:"Narayanganj",dest:"France (Schengen)",type:"Visit",year:2025,rating:5,img:"images/france.jpg",
  text:"My Schengen itinerary covered three countries and the file was so organised that VFS accepted everything without a single correction. Paris was worth every taka."}
];

const FAQS = [
 {q:"Do you guarantee visa approval?",a:"No honest consultancy can guarantee a visa, and we never do. The final decision always rests with the embassy, high commission or immigration authority of the destination country. What we guarantee is a complete, accurate and well-presented application, honest advice about your chances before you pay, and full preparation for interviews and biometrics."},
 {q:"How much does your service cost in total?",a:"Our consultancy packages start at ৳15,000 for visit visas. Government visa fees, biometrics, medical tests and insurance are paid separately at actual cost and are always itemised in writing before you commit. There are no hidden charges."},
 {q:"Can I pay in instalments?",a:"Yes. Most clients pay a booking deposit to start the file and the balance before submission. You can pay by bKash, Nagad, bank transfer or card at our office, and every payment receives a printed and emailed receipt."},
 {q:"What if my visa is refused?",a:"We review the refusal letter with you free of charge, explain exactly what the officer was not satisfied about, and advise whether reapplying, appealing (where the country allows it) or choosing another route makes sense. Package terms for refusal support are explained before you sign."},
 {q:"Do I need IELTS for every country?",a:"No. Visit visas generally need no language test. Malaysia, Japan language schools and several European programmes accept alternatives or lower scores. For Canada, the UK, Australia and Ireland, IELTS (or PTE/TOEFL) is usually required for study — we will tell you the exact score your chosen route needs."},
 {q:"How long does the whole process take?",a:"It depends on the country: Thailand and Singapore visit visas often take under a week, while Canada study permits can take six to ten weeks including biometrics. Each destination page shows a realistic processing range, and your consultant gives you a personal timeline at the first meeting."},
 {q:"Can you help with university admission and scholarships?",a:"Yes — our Complete and Premium packages include university shortlisting, application submission and scholarship guidance for Canada, the UK, Australia, Germany, Japan, Korea, Malaysia, Ireland and New Zealand."},
 {q:"Where is your office and can I consult online?",a:"Our office is at Level 7, House 42, Road 11, Banani, Dhaka 1213, open Saturday to Thursday, 10am–8pm. Video consultations are available for clients outside Dhaka — book a slot on the Apply page and we will send the meeting link."},
 {q:"Which documents should I bring to the first meeting?",a:"Bring your passport, national ID, academic certificates and any previous visa refusal letters. If you do not have everything yet, come anyway — the free eligibility assessment will produce your personal document checklist."},
 {q:"Do you arrange flights, hotels and insurance?",a:"We arrange travel medical insurance and can advise on flights and accommodation bookings that satisfy visa requirements. For Schengen and visit visas, refundable bookings are arranged as part of the file."}
];

const SERVICES = [
 {icon:"🎓",title:"Student Visas",text:"University selection, admission, scholarships and study-permit files for 14 destinations, with statement-of-purpose coaching included."},
 {icon:"💼",title:"Work & Migration",text:"Skilled worker, employer-sponsored and post-study work routes assessed honestly against points systems and employer demand."},
 {icon:"✈️",title:"Visit & Tourist Visas",text:"Complete visit files with bookings, insurance and financial presentation that answer what visa officers actually check."},
 {icon:"👨‍👩‍👧",title:"Family & Spouse Visas",text:"Sponsorship files, relationship evidence and attested documents prepared with patience and privacy."},
 {icon:"🏢",title:"Business Visas",text:"Conference, trade-fair and investor travel with invitation letters and company documentation arranged end to end."},
 {icon:"🧭",title:"Free Eligibility Assessment",text:"A scored, route-by-route assessment of your profile before you spend anything — online in five minutes or in our Banani office."}
];

const PROMOS = {BRIDGE10:{type:"pct",value:10,label:"10% off the package price"},WELCOME1000:{type:"flat",value:1000,label:"৳1,000 off"}};

/* ---------------- storage ---------------- */
const LS = {
  get(k, d) { try { const v = localStorage.getItem("vb_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("vb_" + k, JSON.stringify(v)); } catch (e) {} }
};
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bdt = n => "৳" + Number(n).toLocaleString("en-IN");
const destById = id => DESTINATIONS.find(d => d.id === id);
const consById = id => CONSULTANTS.find(c => c.id === id);
const stars = r => "★★★★★".slice(0, Math.round(r)) + "☆☆☆☆☆".slice(0, 5 - Math.round(r));

function hashPw(pw, salt) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  const s = salt + "::" + pw;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}
const uid = p => p + "-" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();

/* ---------------- account ---------------- */
const users = () => LS.get("users", []);
const session = () => LS.get("session", null);
const currentUser = () => { const s = session(); return s ? users().find(u => u.email === s) || null : null; };
function saveUser(u) { const all = users(); const i = all.findIndex(x => x.email === u.email); if (i >= 0) all[i] = u; else all.push(u); LS.set("users", all); }
function notify(email, title, body) {
  const all = LS.get("notifications", []);
  all.unshift({ id: uid("N"), email, title, body, at: new Date().toISOString(), read: false });
  LS.set("notifications", all.slice(0, 60));
}
function addPoints(email, pts, why) {
  const u = users().find(x => x.email === email); if (!u) return;
  u.points = (u.points || 0) + pts; saveUser(u);
  if (why) notify(email, "BridgePoints earned", "+" + pts + " points — " + why);
}
const levelOf = p => p >= 1500 ? "Platinum Traveller" : p >= 800 ? "Gold Traveller" : p >= 300 ? "Silver Traveller" : "Explorer";

/* ---------------- chrome ---------------- */
function toast(msg, isErr) {
  const box = $("#toasts"); if (!box) return;
  const t = document.createElement("div");
  t.className = "toast" + (isErr ? " err-t" : ""); t.textContent = msg;
  box.appendChild(t); setTimeout(() => t.remove(), 4200);
}
function applyTheme() {
  const t = LS.get("theme", "light");
  document.documentElement.setAttribute("data-theme", t);
  const b = $("#themeBtn"); if (b) b.textContent = t === "dark" ? "☀️" : "🌙";
}
function chrome(active) {
  const u = currentUser();
  const links = [["index.html","Home"],["destinations.html","Destinations"],["eligibility.html","Eligibility"],
    ["checklist.html","Checklist"],["consultants.html","Consultants"],["pricing.html","Pricing"],
    ["success.html","Success Stories"],["about.html","About"],["faq.html","FAQ"],["contact.html","Contact"]];
  const nav = links.map(([h, t]) => `<a href="${h}" class="${active === h ? "active" : ""}">${t}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
  <header><div class="nav">
    <a class="logo" href="index.html"><span class="mark">🌉</span>Visa<span>Bridge</span></a>
    <nav id="mainNav">${nav}</nav>
    <a class="icon-btn" href="search.html" title="Search" style="display:grid;place-items:center">🔍</a>
    <button class="icon-btn" id="themeBtn" title="Toggle dark / light theme">🌙</button>
    ${u ? `<a class="btn small amber" href="dashboard.html">👤 ${esc(u.name.split(" ")[0])}</a>`
        : `<a class="btn small amber" href="login.html">Log in</a>`}
    <button class="icon-btn burger" id="burger" title="Menu">☰</button>
  </div></header><div id="toasts"></div>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer><div class="wrap">
    <div class="foot-grid">
      <div><a class="logo" href="index.html" style="color:#fff"><span class="mark">🌉</span>Visa<span>Bridge</span></a>
        <p style="margin-top:14px">Honest visa consultancy from Banani, Dhaka — student, work, visit, business and family visas for 14 destinations since 2016.</p>
        <p style="margin-top:10px">📍 Level 7, House 42, Road 11, Banani, Dhaka 1213<br>📞 <a href="tel:+8809612345678" style="display:inline">+880 9612-345678</a><br>✉️ <a href="mailto:hello@visabridge.example" style="display:inline">hello@visabridge.example</a></p></div>
      <div><h4>Destinations</h4>${DESTINATIONS.slice(0,7).map(d=>`<a href="destination.html?id=${d.id}">${d.name}</a>`).join("")}</div>
      <div><h4>More destinations</h4>${DESTINATIONS.slice(7).map(d=>`<a href="destination.html?id=${d.id}">${d.name}</a>`).join("")}</div>
      <div><h4>Quick links</h4>
        <a href="eligibility.html">Free eligibility check</a><a href="checklist.html">Document checklist builder</a>
        <a href="apply.html">Book a consultation</a><a href="pricing.html">Packages &amp; pricing</a>
        <a href="consultants.html">Meet the consultants</a><a href="success.html">Success stories</a>
        <a href="dashboard.html">My dashboard</a><a href="contact.html">Contact us</a></div>
    </div>
    <div class="legal">
      <p><strong style="color:#fff">Important:</strong> VisaBridge Consultancy prepares and advises on visa applications. We do not issue visas and cannot guarantee approval — final decisions rest solely with the embassy, high commission or immigration authority of the destination country. Government fees, processing times and success rates shown on this site are indicative, based on recent cases, and may change without notice. Always confirm current requirements with your consultant before applying.</p>
      <p style="margin-top:10px">© ${new Date().getFullYear()} VisaBridge Consultancy · Banani, Dhaka · Open Saturday–Thursday, 10am–8pm</p>
    </div>
  </div></footer>`);
  $("#themeBtn").onclick = () => { LS.set("theme", LS.get("theme","light") === "dark" ? "light" : "dark"); applyTheme(); };
  $("#burger").onclick = () => $("#mainNav").classList.toggle("open");
  applyTheme();
}

/* ---------------- wishlist / compare ---------------- */
const wishlist = () => LS.get("wishlist", []);
function toggleWish(id, btn) {
  let w = wishlist();
  if (w.includes(id)) { w = w.filter(x => x !== id); toast(destById(id).name + " removed from your wishlist."); }
  else { w.push(id); toast(destById(id).name + " saved to your wishlist ♥"); }
  LS.set("wishlist", w);
  if (btn) { btn.classList.toggle("on", w.includes(id)); btn.textContent = w.includes(id) ? "♥" : "♡"; }
}
const compareList = () => LS.get("compare", []);
function toggleCompare(id) {
  let c = compareList();
  if (c.includes(id)) c = c.filter(x => x !== id);
  else {
    if (c.length >= 3) { toast("You can compare up to 3 destinations at a time.", true); return; }
    c.push(id);
  }
  LS.set("compare", c); renderCompareBar();
  $$("[data-compare]").forEach(b => b.textContent = c.includes(b.dataset.compare) ? "✓ Comparing" : "⇄ Compare");
}
function renderCompareBar() {
  let bar = $("#compareBar");
  if (!bar) {
    document.body.insertAdjacentHTML("beforeend",
      `<div class="compare-bar" id="compareBar"><span id="compareTxt"></span>
       <button class="btn small amber" id="compareGo">Compare now</button>
       <button class="btn small ghost" id="compareClear" style="color:#fff;border-color:rgba(255,255,255,.4)">Clear</button></div>
       <div class="modal-bg" id="compareModal"><div class="modal"><div id="compareBody"></div>
       <p style="margin-top:18px;text-align:right"><button class="btn ghost" id="compareClose">Close</button></p></div></div>`);
    bar = $("#compareBar");
    $("#compareClear").onclick = () => { LS.set("compare", []); renderCompareBar();
      $$("[data-compare]").forEach(b => b.textContent = "⇄ Compare"); };
    $("#compareClose").onclick = () => $("#compareModal").classList.remove("show");
    $("#compareGo").onclick = () => {
      const ds = compareList().map(destById).filter(Boolean);
      if (ds.length < 2) { toast("Pick at least 2 destinations to compare.", true); return; }
      const row = (label, fn) => `<tr><th>${label}</th>${ds.map(d => `<td>${fn(d)}</td>`).join("")}</tr>`;
      $("#compareBody").innerHTML = `<h2>Compare destinations</h2><div style="overflow:auto"><table>
        <tr><th></th>${ds.map(d => `<td><img src="${d.img}" alt="${d.name}" style="height:90px;width:100%;object-fit:cover;border-radius:10px"><h3 style="margin-top:8px">${d.name}</h3><span class="muted small">${d.city}</span></td>`).join("")}</tr>
        ${row("Visa types", d => d.types.join(", "))}
        ${row("Consultancy fee from", d => `<span class="price">${bdt(d.fee)}</span>`)}
        ${row("Government fee", d => esc(d.govt))}
        ${row("Processing time", d => "≈ " + d.days + " days")}
        ${row("Recent success rate", d => d.success + "%")}
        ${row("Client rating", d => d.rating + " ★ (" + d.reviews.toLocaleString() + " reviews)")}
        ${row("Intakes", d => d.intake)}
        ${row("Language", d => d.lang)}
        <tr><th></th>${ds.map(d => `<td><a class="btn small" href="destination.html?id=${d.id}">View ${d.name}</a></td>`).join("")}</tr>
        </table></div><p class="muted small" style="margin-top:12px">Fees and timelines are indicative; final decisions rest with the respective embassies and immigration authorities.</p>`;
      $("#compareModal").classList.add("show");
    };
  }
  const c = compareList();
  bar.classList.toggle("show", c.length > 0);
  $("#compareTxt").textContent = c.length + " destination" + (c.length > 1 ? "s" : "") + " selected: " +
    c.map(id => destById(id).name).join(", ");
}

function destCard(d) {
  const w = wishlist().includes(d.id), c = compareList().includes(d.id);
  return `<article class="card dest">
    <div class="ph"><a href="destination.html?id=${d.id}"><img src="${d.img}" alt="${d.name}" loading="lazy"></a>
      <button class="heart ${w ? "on" : ""}" data-wish="${d.id}" title="Save to wishlist">${w ? "♥" : "♡"}</button></div>
    <div class="body">
      <div><span class="chip teal">${d.region}</span><span class="chip amber">★ ${d.rating} (${d.reviews.toLocaleString()})</span></div>
      <h3><a href="destination.html?id=${d.id}">${d.name}</a></h3>
      <p class="muted small">${d.city}</p>
      <p class="small">${d.tagline}</p>
      <div>${d.types.map(t => `<span class="chip">${t}</span>`).join("")}</div>
      <div class="meta"><span>⏱ ≈ ${d.days} days</span><span>✓ ${d.success}% success</span></div>
      <div class="meta"><span>Consultancy from</span><span class="price">${bdt(d.fee)}</span></div>
      <div style="display:flex;gap:8px;margin-top:auto">
        <a class="btn small" href="destination.html?id=${d.id}" style="flex:1;justify-content:center">View details</a>
        <button class="btn small ghost" data-compare="${d.id}">${c ? "✓ Comparing" : "⇄ Compare"}</button>
      </div>
    </div></article>`;
}
function bindCards(root) {
  $$("[data-wish]", root).forEach(b => b.onclick = () => toggleWish(b.dataset.wish, b));
  $$("[data-compare]", root).forEach(b => b.onclick = () => toggleCompare(b.dataset.compare));
}
function fieldError(input, msg) {
  const f = input.closest(".field") || input.parentElement;
  f.classList.add("bad");
  let e = f.querySelector(".err");
  if (!e) { e = document.createElement("div"); e.className = "err"; f.appendChild(e); }
  e.textContent = msg;
  input.addEventListener("input", () => f.classList.remove("bad"), { once: true });
  return false;
}
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const validPhone = p => /^(\+?880|0)1[3-9]\d{8}$/.test(p.replace(/[\s-]/g, ""));
function faqItem(f) {
  return `<div class="acc"><button type="button">${esc(f.q)}<span class="chev">▾</span></button>
    <div class="panel">${esc(f.a)}</div></div>`;
}
function bindAccordions(root) {
  $$(".acc > button", root).forEach(b => b.onclick = () => b.parentElement.classList.toggle("open"));
}
function storyCard(s) {
  return `<article class="card" style="overflow:hidden">
    <img src="${s.img}" alt="${esc(s.dest)}" style="height:170px;width:100%;object-fit:cover" loading="lazy">
    <div style="padding:20px">
      <div class="stars">${stars(s.rating)}</div>
      <p style="margin:10px 0">“${esc(s.text)}”</p>
      <p><strong>${esc(s.name)}</strong> <span class="muted">· ${esc(s.from)}</span></p>
      <p class="small"><span class="chip teal">${esc(s.dest)}</span><span class="chip">${esc(s.type)} visa</span><span class="chip">${s.year}</span></p>
    </div></article>`;
}
function consultantCard(c) {
  return `<article class="card" style="padding:24px;text-align:center">
    <div class="avatar" style="margin:0 auto 14px">${c.initials}</div>
    <h3>${c.name}</h3><p class="muted small">${c.role}</p>
    <p style="margin:8px 0"><span class="stars">${stars(c.rating)}</span> <strong>${c.rating}</strong></p>
    <p class="small muted">${c.exp} years experience · ${c.cases.toLocaleString()}+ cases<br>Speaks: ${c.langs.join(", ")}</p>
    <div style="margin:12px 0">${c.spec.map(s => `<span class="chip teal">${s}</span>`).join("")}</div>
    <p class="small" style="text-align:left">${c.bio}</p>
    <a class="btn small" href="apply.html?consultant=${c.id}" style="margin-top:16px">Book with ${c.name.split(" ")[0]} · ${bdt(c.fee)}</a>
  </article>`;
}

/* ---------------- pages ---------------- */
const Pages = {};

Pages.home = () => {
  const popular = ["canada","uk","japan","malaysia","australia","germany"].map(destById);
  $("#app").innerHTML = `
  <div class="hero"><div class="wrap">
    <div class="hero-grid">
      <div>
        <span class="eyebrow" style="color:var(--amber)">VisaBridge Consultancy · Dhaka</span>
        <h1>Your bridge to studying, working and living abroad.</h1>
        <p class="lead">Honest assessments, complete files and interview preparation for 14 destinations — from our Banani office or fully online. No false promises, ever: we tell you your real chances before you pay.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          <a class="btn amber" href="apply.html">Book a consultation</a>
          <a class="btn ghost" href="destinations.html" style="color:#fff;border-color:rgba(255,255,255,.5)">Explore destinations</a>
        </div>
      </div>
      <form class="quick" id="quickForm">
        <h3>⚡ 60-second eligibility quick-check</h3>
        <p class="muted small">Answer three questions for an instant first impression. The full scored assessment is free too.</p>
        <div class="field"><label for="qDest">Where do you want to go?</label>
          <select id="qDest">${DESTINATIONS.map(d=>`<option value="${d.id}">${d.name}</option>`).join("")}</select></div>
        <div class="field"><label for="qPurpose">Purpose</label>
          <select id="qPurpose"><option>Student</option><option>Work</option><option>Visit</option><option>Business</option><option>Family</option></select></div>
        <div class="field"><label for="qFunds">Funds you can show (BDT)</label>
          <select id="qFunds"><option value="1">Under ৳10 lakh</option><option value="2">৳10–25 lakh</option><option value="3">৳25–50 lakh</option><option value="4">Over ৳50 lakh</option></select></div>
        <button class="btn" style="width:100%;justify-content:center;margin-top:18px">Check my chances</button>
        <div id="quickResult"></div>
      </form>
    </div>
    <div class="stats">
      <div class="stat"><b>12,400+</b><span>visas approved since 2016</span></div>
      <div class="stat"><b>14</b><span>destinations covered</span></div>
      <div class="stat"><b>93%</b><span>average recent success rate</span></div>
      <div class="stat"><b>4.8 ★</b><span>from 9,800+ client reviews</span></div>
    </div>
  </div></div>

  <section><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Popular destinations</span><h2>Where Bangladeshis are heading this year</h2>
    <p class="muted">Real fees, realistic timelines and the visa types we handle for each country. Save favourites with the heart, compare up to three side by side.</p></div>
    <div class="grid g3" id="popGrid">${popular.map(destCard).join("")}</div>
    <p style="text-align:center;margin-top:28px"><a class="btn ghost" href="destinations.html">See all 14 destinations →</a></p>
  </div></section>

  <section style="background:var(--surface2)"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">What we do</span><h2>Services built around your file</h2></div>
    <div class="grid g3">${SERVICES.map(s=>`<div class="card" style="padding:26px"><div style="font-size:2rem">${s.icon}</div>
      <h3 style="margin:10px 0 6px">${s.title}</h3><p class="muted">${s.text}</p></div>`).join("")}</div>
  </div></section>

  <section><div class="wrap">
    <div class="sec-head"><span class="eyebrow">How it works</span><h2>From first call to boarding pass</h2></div>
    <div class="steps">
      ${[["Free assessment","We score your profile and tell you honestly which routes are realistic."],
         ["Personal checklist","You get a document list built for your country, visa type and profile."],
         ["File preparation","Forms, finances, statements and bookings prepared and double-checked."],
         ["Submission & interview","Biometrics, embassy submission and mock interviews until you feel ready."],
         ["Decision & departure","Passport collection, pre-departure briefing and arrival support abroad."]]
        .map((s,i)=>`<div class="card step"><div class="n">${i+1}</div><h3>${s[0]}</h3><p class="muted small" style="margin-top:6px">${s[1]}</p></div>`).join("")}
    </div>
    <div class="note" style="margin-top:30px">🛡️ <strong>Our honesty promise:</strong> no consultancy can guarantee a visa — final decisions rest with embassies and immigration authorities. We guarantee a complete, truthful file, clear pricing and a straight answer about your chances before you commit.</div>
  </div></section>

  <section style="background:var(--surface2)"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Success stories</span><h2>Clients who crossed the bridge</h2></div>
    <div class="grid g3">${STORIES.slice(0,3).map(storyCard).join("")}</div>
    <p style="text-align:center;margin-top:28px"><a class="btn ghost" href="success.html">Read more stories →</a></p>
  </div></section>

  <section><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Meet your consultants</span><h2>Specialists for every route</h2></div>
    <div class="grid g3">${CONSULTANTS.slice(0,3).map(consultantCard).join("")}</div>
    <p style="text-align:center;margin-top:28px"><a class="btn ghost" href="consultants.html">Meet the whole team →</a></p>
  </div></section>

  <section style="background:var(--surface2)"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Common questions</span><h2>Before you ask, answered</h2></div>
    ${FAQS.slice(0,4).map(faqItem).join("")}
    <p style="margin-top:18px"><a class="btn ghost" href="faq.html">All frequently asked questions →</a></p>
  </div></section>

  <section><div class="wrap"><div class="card" style="overflow:hidden;display:grid;grid-template-columns:1fr 1fr" id="ctaCard">
    <img src="images/airport.jpg" alt="Airport departure terminal" style="height:100%;min-height:260px;width:100%;object-fit:cover">
    <div style="padding:38px"><span class="eyebrow">Start today</span>
      <h2>Your first assessment is free.</h2>
      <p class="muted" style="margin:10px 0 22px">Book a consultation in Banani or by video call. Bring your passport and certificates — leave with a scored assessment, a document checklist and a clear price.</p>
      <a class="btn amber" href="apply.html">Book my consultation</a>
      <a class="btn ghost" href="eligibility.html" style="margin-left:8px">Check eligibility online</a>
    </div></div></div></section>`;
  bindCards($("#popGrid")); bindAccordions(document);
  if (window.innerWidth < 760) $("#ctaCard").style.gridTemplateColumns = "1fr";
  $("#quickForm").onsubmit = e => {
    e.preventDefault();
    const d = destById($("#qDest").value), purpose = $("#qPurpose").value, funds = +$("#qFunds").value;
    const supported = d.types.includes(purpose);
    const need = purpose === "Visit" || purpose === "Business" ? 1 : purpose === "Family" ? 2 : 3;
    let verdict, cls;
    if (!supported) { verdict = `We do not currently process ${purpose.toLowerCase()} visas for ${d.name}. Try the full assessment — it will suggest routes that fit.`; cls = "wait"; }
    else if (funds >= need) { verdict = `Good first impression: your funds look in range for a ${purpose.toLowerCase()} visa to ${d.name} (recent success rate ${d.success}%, ≈${d.days} days processing). The full assessment will score your whole profile.`; cls = "ok"; }
    else { verdict = `Possible, but funds will be the hard part for a ${purpose.toLowerCase()} visa to ${d.name}. A consultant can show you sponsor, loan and scholarship options that strengthen the file.`; cls = "wait"; }
    $("#quickResult").innerHTML = `<div class="note" style="margin-top:16px"><span class="badge ${cls}">${supported ? "First impression" : "Route check"}</span>
      <p class="small" style="margin-top:8px">${verdict}</p>
      <p class="small" style="margin-top:8px"><a href="eligibility.html?dest=${d.id}&purpose=${purpose}" style="color:var(--teal);font-weight:700">Take the full scored assessment →</a></p></div>`;
  };
};

Pages.destinations = () => {
  $("#app").innerHTML = `<section><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Destinations</span><h1 style="font-size:2.2rem">14 countries, one honest file</h1>
    <p class="muted">Search and filter by region, visa type, consultancy fee and processing time. Fees are our consultancy charges; government fees are listed on each destination page.</p></div>
    <div class="toolbar card" style="padding:18px">
      <div class="field" style="flex:2"><label for="fSearch">Search</label><input id="fSearch" type="search" placeholder="Country, city or keyword…"></div>
      <div class="field"><label for="fRegion">Region</label><select id="fRegion"><option value="">All regions</option>
        ${[...new Set(DESTINATIONS.map(d=>d.region))].map(r=>`<option>${r}</option>`).join("")}</select></div>
      <div class="field"><label for="fType">Visa type</label><select id="fType"><option value="">All types</option>
        ${["Student","Work","Visit","Business","Family"].map(t=>`<option>${t}</option>`).join("")}</select></div>
      <div class="field"><label for="fFee">Max consultancy fee</label><select id="fFee">
        <option value="999999">Any fee</option><option value="20000">Up to ৳20,000</option>
        <option value="35000">Up to ৳35,000</option><option value="45000">Up to ৳45,000</option></select></div>
      <div class="field"><label for="fDays">Processing within</label><select id="fDays">
        <option value="999">Any time</option><option value="7">1 week</option><option value="21">3 weeks</option><option value="35">5 weeks</option></select></div>
      <div class="field"><label for="fSort">Sort by</label><select id="fSort">
        <option value="pop">Most popular</option><option value="feeAsc">Fee: low to high</option>
        <option value="feeDesc">Fee: high to low</option><option value="fast">Fastest processing</option>
        <option value="success">Highest success rate</option><option value="name">Name A–Z</option></select></div>
    </div>
    <p class="muted" id="destCount" style="margin-bottom:16px"></p>
    <div class="grid g3" id="destGrid"></div>
  </div></section>`;
  const render = () => {
    const q = $("#fSearch").value.trim().toLowerCase();
    let list = DESTINATIONS.filter(d =>
      (!q || (d.name + " " + d.city + " " + d.tagline + " " + d.types.join(" ")).toLowerCase().includes(q)) &&
      (!$("#fRegion").value || d.region === $("#fRegion").value) &&
      (!$("#fType").value || d.types.includes($("#fType").value)) &&
      d.fee <= +$("#fFee").value && d.days <= +$("#fDays").value);
    const s = $("#fSort").value;
    list.sort((a,b) => s==="feeAsc" ? a.fee-b.fee : s==="feeDesc" ? b.fee-a.fee : s==="fast" ? a.days-b.days :
      s==="success" ? b.success-a.success : s==="name" ? a.name.localeCompare(b.name) : b.reviews-a.reviews);
    $("#destCount").textContent = list.length + " destination" + (list.length===1?"":"s") + " match your filters.";
    $("#destGrid").innerHTML = list.length ? list.map(destCard).join("") :
      `<div class="empty" style="grid-column:1/-1"><span class="ic">🧭</span><h3>No destination matches those filters</h3>
       <p>Try widening the fee or processing-time range.</p>
       <button class="btn small" id="clearFilters" style="margin-top:14px">Clear all filters</button></div>`;
    bindCards($("#destGrid"));
    const cf = $("#clearFilters");
    if (cf) cf.onclick = () => { ["fSearch","fRegion","fType"].forEach(id => $("#"+id).value = "");
      $("#fFee").value = "999999"; $("#fDays").value = "999"; render(); };
  };
  ["fSearch","fRegion","fType","fFee","fDays","fSort"].forEach(id =>
    $("#"+id).addEventListener(id === "fSearch" ? "input" : "change", render));
  render();
};

Pages.destination = () => {
  const id = new URLSearchParams(location.search).get("id") || "canada";
  const d = destById(id) || DESTINATIONS[0];
  document.title = d.name + " visas — VisaBridge Consultancy";
  const related = DESTINATIONS.filter(x => x.id !== d.id && x.region === d.region)
    .concat(DESTINATIONS.filter(x => x.id !== d.id && x.region !== d.region)).slice(0,3);
  const myStories = STORIES.filter(s => s.dest === d.name);
  const specialists = CONSULTANTS.filter(c => c.spec.some(s => d.name.startsWith(s.split(" ")[0]) || s === d.name));
  $("#app").innerHTML = `<section style="padding-top:34px"><div class="wrap">
    <p class="small muted"><a href="destinations.html">Destinations</a> › ${d.region} › <strong>${d.name}</strong></p>
    <img class="banner" src="${d.img}" alt="${d.name}" style="margin:16px 0 24px">
    <div class="detail-grid"><div>
      <span class="eyebrow">${d.region}</span>
      <h1 style="font-size:2.3rem">${d.name}</h1>
      <p class="muted" style="margin:6px 0 14px">📍 ${d.city} · <span class="stars">${stars(d.rating)}</span> ${d.rating} from ${d.reviews.toLocaleString()} client reviews</p>
      <div>${d.types.map(t=>`<span class="chip teal">${t} visa</span>`).join("")}<span class="chip amber">✓ ${d.success}% recent success</span></div>
      <p style="margin:18px 0">${d.about}</p>
      <div class="tabs" id="destTabs">
        <button class="on" data-tab="req">Requirements</button><button data-tab="docs">Documents</button>
        <button data-tab="steps">Process &amp; timeline</button><button data-tab="fees">Fees breakdown</button>
      </div>
      <div id="tabBody"></div>
      ${myStories.length ? `<h2 style="margin:36px 0 18px">Clients who went to ${d.name}</h2>
        <div class="grid g2">${myStories.map(storyCard).join("")}</div>` : ""}
      ${specialists.length ? `<h2 style="margin:36px 0 18px">Your ${d.name} specialists</h2>
        <div class="grid g2">${specialists.slice(0,2).map(consultantCard).join("")}</div>` : ""}
    </div>
    <aside class="card sticky" style="padding:26px">
      <p class="muted small">Consultancy fee from</p>
      <p class="price" style="font-size:1.9rem">${bdt(d.fee)}</p>
      <table style="margin:14px 0">
        <tr><td class="muted">Government fee</td><td style="text-align:right">${esc(d.govt)}</td></tr>
        <tr><td class="muted">Processing time</td><td style="text-align:right">≈ ${d.days} days</td></tr>
        <tr><td class="muted">Success rate (recent)</td><td style="text-align:right">${d.success}%</td></tr>
        <tr><td class="muted">Intakes</td><td style="text-align:right">${d.intake}</td></tr>
        <tr><td class="muted">Language</td><td style="text-align:right">${d.lang}</td></tr>
      </table>
      <a class="btn amber" href="apply.html?dest=${d.id}" style="width:100%;justify-content:center">Apply / book consultation</a>
      <a class="btn ghost" href="eligibility.html?dest=${d.id}" style="width:100%;justify-content:center;margin-top:10px">Check my eligibility</a>
      <a class="btn ghost" href="checklist.html?dest=${d.id}" style="width:100%;justify-content:center;margin-top:10px">Build my document checklist</a>
      <div style="display:flex;gap:8px;margin-top:14px">
        <button class="btn small ghost" id="wishBtn" style="flex:1;justify-content:center">${wishlist().includes(d.id) ? "♥ In wishlist" : "♡ Add to wishlist"}</button>
        <button class="btn small ghost" data-compare="${d.id}" style="flex:1;justify-content:center">${compareList().includes(d.id) ? "✓ Comparing" : "⇄ Compare"}</button>
      </div>
      <p class="muted small" style="margin-top:16px">Fees and timelines are indicative and can change. The final visa decision rests with the ${d.name} authorities — we prepare the strongest honest file possible.</p>
    </aside></div>
    <h2 style="margin:48px 0 20px">You may also consider</h2>
    <div class="grid g3" id="relGrid">${related.map(destCard).join("")}</div>
  </div></section>`;
  const tabs = {
    req: `<h3>Who can apply</h3><ul class="tick" style="margin-top:10px">${d.requirements.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`,
    docs: `<h3>Documents you will need</h3><ul class="tick" style="margin-top:10px">${d.documents.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>
      <p style="margin-top:14px"><a class="btn small" href="checklist.html?dest=${d.id}">Turn this into my personal checklist</a></p>`,
    steps: `<h3>Step by step (≈ ${d.days} days processing after submission)</h3>
      <ol style="margin:12px 0 0 20px">${d.steps.map(s=>`<li style="padding:5px 0">${esc(s)}</li>`).join("")}</ol>`,
    fees: `<h3>What you pay, clearly</h3><table style="margin-top:10px">
      <tr><th>Item</th><th style="text-align:right">Amount</th></tr>
      <tr><td>VisaBridge consultancy (from)</td><td style="text-align:right">${bdt(d.fee)}</td></tr>
      <tr><td>Government visa fee</td><td style="text-align:right">${esc(d.govt)}</td></tr>
      <tr><td>Biometrics / VAC service</td><td style="text-align:right">At actual cost, receipted</td></tr>
      <tr><td>Medical, insurance, translations</td><td style="text-align:right">Only if your route needs them</td></tr></table>
      <p class="muted small" style="margin-top:10px">Package discounts and promo codes apply on the Apply page. Government fees are paid to the authority and are generally non-refundable, whatever the decision.</p>`
  };
  const show = k => { $("#tabBody").innerHTML = `<div class="card" style="padding:24px">${tabs[k]}</div>`; };
  show("req");
  $$("#destTabs button").forEach(b => b.onclick = () => {
    $$("#destTabs button").forEach(x => x.classList.remove("on")); b.classList.add("on"); show(b.dataset.tab);
  });
  $("#wishBtn").onclick = e => { toggleWish(d.id); e.target.textContent = wishlist().includes(d.id) ? "♥ In wishlist" : "♡ Add to wishlist"; };
  bindCards($("#relGrid"));
  $$("[data-compare]").forEach(b => { if (!b.closest("#relGrid")) b.onclick = () => toggleCompare(b.dataset.compare); });
};

Pages.eligibility = () => {
  const qs = new URLSearchParams(location.search);
  const state = { step: 0, dest: qs.get("dest") || "canada", purpose: qs.get("purpose") || "Student",
    age: "", education: "", experience: "", language: "", funds: "", travel: "", refusal: "" };
  const steps = ["Destination & purpose","About you","Language & funds","History","Your result"];
  $("#app").innerHTML = `<section><div class="wrap" style="max-width:860px">
    <div class="sec-head"><span class="eyebrow">Free eligibility assessment</span>
    <h1 style="font-size:2.2rem">How strong is your profile?</h1>
    <p class="muted">Five short steps, scored against what visa officers actually weigh. Your result is saved to your dashboard if you are logged in. This is guidance, not a promise — embassies decide every case individually.</p></div>
    <div class="wiz-steps" id="wizSteps"></div>
    <div class="card" style="padding:30px" id="wizBody"></div>
  </div></section>`;
  const optGroup = (key, options) => `<div class="opt-grid">${options.map(([v, ic, label]) =>
    `<div class="opt ${state[key] === v ? "sel" : ""}" data-key="${key}" data-val="${v}"><span class="ic">${ic}</span>${label}</div>`).join("")}</div>`;
  function render() {
    $("#wizSteps").innerHTML = steps.map((s, i) =>
      `<span class="${i === state.step ? "on" : i < state.step ? "done" : ""}">${i + 1}. ${s}</span>`).join("");
    const body = $("#wizBody");
    const nav = (nextLabel) => `<div style="display:flex;gap:12px;margin-top:26px">
      ${state.step > 0 ? `<button class="btn ghost" id="wizBack">← Back</button>` : ""}
      <button class="btn" id="wizNext" style="margin-left:auto">${nextLabel || "Continue →"}</button></div>`;
    if (state.step === 0) {
      body.innerHTML = `<h3>Where do you want to go, and why?</h3>
        <div class="field"><label for="eDest">Destination</label>
        <select id="eDest">${DESTINATIONS.map(d=>`<option value="${d.id}" ${state.dest===d.id?"selected":""}>${d.name} — ${d.types.join(", ")}</option>`).join("")}</select></div>
        <label style="margin-top:20px">Purpose of travel</label>
        ${optGroup("purpose", [["Student","🎓","Study"],["Work","💼","Work"],["Visit","✈️","Visit / tourism"],["Business","🏢","Business"],["Family","👨‍👩‍👧","Join family"]])}
        ${nav()}`;
      $("#eDest").onchange = e => state.dest = e.target.value;
    } else if (state.step === 1) {
      body.innerHTML = `<h3>About you</h3>
        <label>Your age group</label>
        ${optGroup("age", [["u18","🧑","Under 18"],["18-25","🎒","18–25"],["26-35","💼","26–35"],["36-50","🧑‍💼","36–50"],["50+","🌿","Over 50"]])}
        <label style="margin-top:22px">Highest education completed</label>
        ${optGroup("education", [["ssc","📘","SSC / equivalent"],["hsc","📗","HSC / A-levels"],["bachelor","🎓","Bachelor's degree"],["master","🏛️","Master's or higher"],["diploma","🛠️","Diploma / vocational"]])}
        <label style="margin-top:22px">Work experience</label>
        ${optGroup("experience", [["none","🌱","None / student"],["1-2","📈","1–2 years"],["3-5","📊","3–5 years"],["5+","🏆","Over 5 years"]])}
        ${nav()}`;
    } else if (state.step === 2) {
      body.innerHTML = `<h3>Language and funds</h3>
        <label>English proficiency (IELTS or equivalent)</label>
        ${optGroup("language", [["none","🔤","No test yet"],["below5","📝","Below 5.0"],["5-5.5","📝","5.0 – 5.5"],["6-6.5","✅","6.0 – 6.5"],["7+","🌟","7.0 or higher"]])}
        <label style="margin-top:22px">Funds you can document (bank balance, sponsor, loan)</label>
        ${optGroup("funds", [["u10","💵","Under ৳10 lakh"],["10-25","💵","৳10–25 lakh"],["25-50","💰","৳25–50 lakh"],["50+","🏦","Over ৳50 lakh"]])}
        ${nav()}`;
    } else if (state.step === 3) {
      body.innerHTML = `<h3>Travel history</h3>
        <label>Previous international travel</label>
        ${optGroup("travel", [["none","🏠","Never travelled abroad"],["asia","🌏","Asia (India, Thailand, Malaysia…)"],["west","🌍","UK / Europe / North America / Australia"]])}
        <label style="margin-top:22px">Any previous visa refusal?</label>
        ${optGroup("refusal", [["no","✅","No refusals"],["yes","⚠️","Yes, refused before"]])}
        ${nav("See my result →")}`;
    } else {
      const r = scoreEligibility(state);
      const d = destById(state.dest);
      body.innerHTML = `<div style="text-align:center">
        <div class="score-ring" style="--p:${r.score}"><div><span><b>${r.score}</b><span class="muted small">/ 100</span></span></div></div>
        <h2 style="margin-top:18px">${r.band}</h2>
        <p class="muted" style="max-width:560px;margin:0 auto">${r.summary}</p></div>
        <h3 style="margin:28px 0 12px">What helped and what to strengthen</h3>
        <ul class="tick">${r.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>
        <h3 style="margin:26px 0 12px">Recommended routes for you</h3>
        <div class="grid g3" id="recGrid">${r.routes.map(id => destCard(destById(id))).join("")}</div>
        <div class="note" style="margin-top:26px">⚖️ This score is guidance based on the answers you gave. It is <strong>not</strong> a guarantee of approval — the final decision rests with the ${d.name} embassy or immigration authority, which weighs your full file and interview.</div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
          <a class="btn amber" href="apply.html?dest=${state.dest}">Book a consultation about this result</a>
          <a class="btn ghost" href="checklist.html?dest=${state.dest}">Build my document checklist</a>
          <button class="btn ghost" id="wizRestart">Start again</button>
        </div>`;
      bindCards($("#recGrid"));
      const u = currentUser();
      const rec = { id: uid("EL"), email: u ? u.email : "guest", at: new Date().toISOString(),
        dest: state.dest, purpose: state.purpose, score: r.score, band: r.band, answers: { ...state } };
      const all = LS.get("eligibility", []);
      if (!all.some(x => x.at === rec.at)) { all.unshift(rec); LS.set("eligibility", all.slice(0, 30)); }
      if (u) { notify(u.email, "Eligibility result saved", `You scored ${r.score}/100 for ${d.name} (${state.purpose}).`);
        addPoints(u.email, 50, "completed the eligibility assessment"); }
      $("#wizRestart").onclick = () => { state.step = 0; render(); };
      return;
    }
    $$(".opt", body).forEach(o => o.onclick = () => {
      state[o.dataset.key] = o.dataset.val;
      $$(`.opt[data-key="${o.dataset.key}"]`, body).forEach(x => x.classList.toggle("sel", x === o));
    });
    const back = $("#wizBack"); if (back) back.onclick = () => { state.step--; render(); };
    $("#wizNext").onclick = () => {
      const required = [["purpose"], ["age","education","experience"], ["language","funds"], ["travel","refusal"]][state.step] || [];
      const missing = required.filter(k => !state[k]);
      if (missing.length) { toast("Please answer every question on this step to continue.", true); return; }
      state.step++; render(); window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }
  render();
};
function scoreEligibility(s) {
  const d = destById(s.dest);
  let score = 30; const notes = [];
  if (d.types.includes(s.purpose)) { score += 8; notes.push(`${d.name} offers a ${s.purpose.toLowerCase()} route that we process regularly.`); }
  else { score -= 12; notes.push(`${d.name} does not currently have a straightforward ${s.purpose.toLowerCase()} route — a consultant can suggest alternatives.`); }
  const edu = { ssc: 2, hsc: 5, diploma: 6, bachelor: 10, master: 12 }[s.education] || 0;
  score += edu;
  if (s.purpose === "Student" && edu >= 10) notes.push("Your education level supports a credible study plan with clear progression.");
  if (s.purpose === "Student" && edu <= 2) notes.push("For study routes, officers look for academic progression — a foundation or diploma pathway may fit better first.");
  const exp = { none: 0, "1-2": 4, "3-5": 8, "5+": 10 }[s.experience] || 0;
  score += s.purpose === "Work" ? exp : Math.round(exp / 2);
  if (s.purpose === "Work" && exp >= 8) notes.push("Your work experience is a real asset for skilled and employer-sponsored routes.");
  const lang = { none: -4, below5: 0, "5-5.5": 5, "6-6.5": 11, "7+": 14 }[s.language] || 0;
  score += (s.purpose === "Visit" || s.purpose === "Business") ? Math.max(0, Math.round(lang / 3)) : lang;
  if (s.language === "none" && (s.purpose === "Student" || s.purpose === "Work"))
    notes.push("Book an IELTS (or PTE) test soon — most study and work routes need a score, and preparation takes 6–10 weeks.");
  if (s.language === "6-6.5" || s.language === "7+") notes.push("Your English score meets the requirement for most universities and skilled routes.");
  const funds = { u10: -2, "10-25": 5, "25-50": 11, "50+": 15 }[s.funds] || 0;
  const fundsNeed = (s.purpose === "Visit" || s.purpose === "Business") ? 0.5 : 1;
  score += Math.round(funds * fundsNeed);
  if (s.funds === "u10" && s.purpose === "Student")
    notes.push("Funds are your biggest hurdle for study routes — ask us about education loans, scholarships and lower-cost destinations like Malaysia or Germany.");
  if (s.funds === "50+") notes.push("Documented funds at this level satisfy financial requirements for nearly every route we handle.");
  if (s.travel === "asia") { score += 5; notes.push("Previous travel in Asia shows you respect visa conditions — officers notice that."); }
  if (s.travel === "west") { score += 9; notes.push("Travel to the UK, Europe, North America or Australia significantly strengthens credibility."); }
  if (s.refusal === "yes") { score -= 10; notes.push("A previous refusal is not the end — but the new file must directly answer the refusal reasons. Bring the refusal letter to your consultation."); }
  else score += 4;
  if ((s.age === "18-25" || s.age === "26-35") && s.purpose === "Student") score += 4;
  if (s.age === "36-50" && s.purpose === "Student") { score -= 3; notes.push("Mature students succeed when the study plan clearly connects to their career — we will help you frame that story."); }
  score = Math.max(5, Math.min(97, score));
  const band = score >= 75 ? "Strong profile" : score >= 55 ? "Promising profile" : score >= 38 ? "Possible, with work to do" : "Needs a different plan first";
  const summary = score >= 75
    ? `Your profile is well matched to a ${s.purpose.toLowerCase()} visa for ${d.name}. With a complete, truthful file your chances are genuinely good.`
    : score >= 55
    ? `You have a realistic path to a ${s.purpose.toLowerCase()} visa for ${d.name}. Strengthening the points below before applying will make a real difference.`
    : score >= 38
    ? `A ${s.purpose.toLowerCase()} visa for ${d.name} is possible but not yet strong. A consultant can help you build funds, language scores or choose a better-fitting route first.`
    : `Applying for ${d.name} right now would likely waste government fees. Let a consultant map a longer-term plan — language, funds, experience or a different destination.`;
  const routes = [s.dest, ...DESTINATIONS.filter(x => x.id !== s.dest && x.types.includes(s.purpose))
    .sort((a, b) => b.success - a.success).slice(0, 2).map(x => x.id)];
  return { score, band, summary, notes, routes };
}

Pages.checklist = () => {
  const qs = new URLSearchParams(location.search);
  const saved = LS.get("checklist", {});
  const state = { dest: qs.get("dest") || saved.dest || "canada", type: saved.type || "Student",
    profile: saved.profile || "self", checked: saved.checked || {} };
  $("#app").innerHTML = `<section><div class="wrap" style="max-width:920px">
    <div class="sec-head"><span class="eyebrow">Document checklist builder</span>
    <h1 style="font-size:2.2rem">Know exactly what to gather</h1>
    <p class="muted">Pick a destination, visa type and applicant profile. Tick documents off as you collect them — progress is saved on this device, and you can print the list for your file.</p></div>
    <div class="card no-print" style="padding:24px;margin-bottom:24px">
      <div class="row">
        <div class="field"><label for="cDest">Destination</label>
          <select id="cDest">${DESTINATIONS.map(d=>`<option value="${d.id}">${d.name}</option>`).join("")}</select></div>
        <div class="field"><label for="cType">Visa type</label>
          <select id="cType">${["Student","Work","Visit","Business","Family"].map(t=>`<option>${t}</option>`).join("")}</select></div>
      </div>
      <div class="field"><label for="cProfile">Applicant profile</label>
        <select id="cProfile">
          <option value="self">Self-funded applicant</option>
          <option value="parent">Sponsored by parent / family</option>
          <option value="employed">Employed (salaried)</option>
          <option value="business">Business owner</option>
          <option value="student">Current student</option>
        </select></div>
    </div>
    <div id="checkBody"></div>
  </div></section>`;
  $("#cDest").value = state.dest; $("#cType").value = state.type; $("#cProfile").value = state.profile;
  function items() {
    const d = destById(state.dest);
    const base = [...d.documents];
    const extra = {
      Student: ["Statement of purpose / study plan", "Tuition deposit receipt (where required)"],
      Work: ["Job offer / employment contract", "Experience certificates from previous employers"],
      Visit: ["Day-by-day travel itinerary", "Travel medical insurance certificate"],
      Business: ["Invitation letter from host company", "Company registration and tax documents"],
      Family: ["Marriage / birth certificates (attested)", "Sponsor's status documents abroad"]
    }[state.type] || [];
    const profileExtra = {
      self: ["Personal bank statements (6 months) with bank seal"],
      parent: ["Sponsor affidavit of support", "Sponsor bank statements and income proof", "Family relationship certificate"],
      employed: ["Employment verification letter on company letterhead", "Last 3 salary slips", "Leave approval letter"],
      business: ["Trade licence (renewed)", "Company bank statements (6 months)", "Tax identification (TIN) certificate"],
      student: ["Current institution ID card and enrolment letter", "Guardian consent letter (if under 18)"]
    }[state.profile] || [];
    return [...new Set([...base, ...extra, ...profileExtra])];
  }
  function render() {
    const list = items();
    const key = i => state.dest + "|" + state.type + "|" + state.profile + "|" + i;
    const done = list.filter((_, i) => state.checked[key(i)]).length;
    const pct = list.length ? Math.round(done / list.length * 100) : 0;
    $("#checkBody").innerHTML = `<div class="card" style="padding:28px">
      <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center">
        <div><h2 style="margin:0">${destById(state.dest).name} · ${state.type} visa</h2>
        <p class="muted small">${done} of ${list.length} documents ready</p></div>
        <div style="font-size:2rem;font-weight:800;color:var(--teal)">${pct}%</div>
      </div>
      <div class="progress" style="margin:16px 0 22px"><i style="width:${pct}%"></i></div>
      ${list.map((doc, i) => `<label class="check" style="padding:11px 12px;border:1px solid var(--border);border-radius:12px;margin-bottom:9px;cursor:pointer">
        <input type="checkbox" data-i="${i}" ${state.checked[key(i)] ? "checked" : ""}>
        <span style="${state.checked[key(i)] ? "text-decoration:line-through;color:var(--muted)" : ""}">${esc(doc)}</span></label>`).join("")}
      ${pct === 100 ? `<div class="note">🎉 Your document set is complete. Book a consultation and we will review every page before submission.</div>` : ""}
      <div class="no-print" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px">
        <button class="btn" id="printBtn">🖨️ Print checklist</button>
        <a class="btn amber" href="apply.html?dest=${state.dest}">Book a document review</a>
        <button class="btn ghost" id="resetBtn">Reset ticks</button>
      </div>
      <p class="muted small" style="margin-top:16px">Requirements vary by embassy and individual circumstances — your consultant confirms the final list. Final visa decisions rest with the destination authorities.</p>
    </div>`;
    $$("#checkBody input[type=checkbox]").forEach(cb => cb.onchange = () => {
      state.checked[key(+cb.dataset.i)] = cb.checked;
      LS.set("checklist", state); render();
      const u = currentUser();
      if (u && cb.checked) addPoints(u.email, 5, "document ticked off your checklist");
    });
    $("#printBtn").onclick = () => window.print();
    $("#resetBtn").onclick = () => {
      Object.keys(state.checked).forEach(k => { if (k.startsWith(state.dest + "|" + state.type + "|" + state.profile)) delete state.checked[k]; });
      LS.set("checklist", state); render(); toast("Checklist ticks cleared for this combination.");
    };
  }
  ["cDest","cType","cProfile"].forEach(id => $("#"+id).onchange = () => {
    state.dest = $("#cDest").value; state.type = $("#cType").value; state.profile = $("#cProfile").value;
    LS.set("checklist", state); render();
  });
  render();
};

Pages.apply = () => {
  const qs = new URLSearchParams(location.search);
  const u = currentUser();
  const state = { step: 0, dest: qs.get("dest") || "canada", type: "Student",
    pkg: qs.get("package") || "complete", consultant: qs.get("consultant") || "farhana",
    date: "", slot: "", name: u ? u.name : "", email: u ? u.email : "", phone: u ? (u.phone || "") : "",
    notes: "", addons: [], promo: "", promoApplied: null, payPlan: "deposit", method: "bKash", ref: "" };
  const steps = ["Destination & package","Consultant & time","Your details","Add-ons & payment","Confirmation"];
  const slots = ["10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"];
  const takenSlots = (date, cons) => {
    if (!date) return [];
    let h = 0; const s = date + cons;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return slots.filter((_, i) => (h >> i) % 3 === 0);
  };
  const totals = () => {
    const pkg = PACKAGES.find(p => p.id === state.pkg);
    const add = state.addons.reduce((sum, id) => sum + (ADDONS.find(a => a.id === id) || {price:0}).price, 0);
    let discount = 0;
    if (state.promoApplied) discount = state.promoApplied.type === "pct"
      ? Math.round(pkg.price * state.promoApplied.value / 100) : state.promoApplied.value;
    const total = pkg.price + add - discount;
    const dueNow = state.payPlan === "full" ? total : Math.round(total * 0.3);
    return { pkg, add, discount, total, dueNow, dueLater: total - dueNow };
  };
  $("#app").innerHTML = `<section><div class="wrap" style="max-width:920px">
    <div class="sec-head"><span class="eyebrow">Apply / book a consultation</span>
    <h1 style="font-size:2.2rem">Start your application</h1>
    <p class="muted">Choose a package, pick your consultant and time, and pay a deposit or in full. You will receive a booking reference instantly, and everything appears in your dashboard.</p></div>
    <div class="wiz-steps" id="applySteps"></div>
    <div class="card" style="padding:30px" id="applyBody"></div>
  </div></section>`;
  function render() {
    $("#applySteps").innerHTML = steps.map((s, i) =>
      `<span class="${i === state.step ? "on" : i < state.step ? "done" : ""}">${i + 1}. ${s}</span>`).join("");
    const body = $("#applyBody");
    const nav = (label) => `<div style="display:flex;gap:12px;margin-top:28px">
      ${state.step > 0 ? `<button class="btn ghost" id="aBack">← Back</button>` : ""}
      <button class="btn" id="aNext" style="margin-left:auto">${label || "Continue →"}</button></div>`;
    const wireNav = validate => {
      const b = $("#aBack"); if (b) b.onclick = () => { state.step--; render(); };
      $("#aNext").onclick = () => { if (validate && !validate()) return; state.step++; render(); window.scrollTo({top:0,behavior:"smooth"}); };
    };
    if (state.step === 0) {
      body.innerHTML = `<h3>1 · Destination and package</h3>
        <div class="row">
          <div class="field"><label for="aDest">Destination</label>
            <select id="aDest">${DESTINATIONS.map(d=>`<option value="${d.id}" ${state.dest===d.id?"selected":""}>${d.name}</option>`).join("")}</select></div>
          <div class="field"><label for="aType">Visa type</label>
            <select id="aType">${["Student","Work","Visit","Business","Family"].map(t=>`<option ${state.type===t?"selected":""}>${t}</option>`).join("")}</select></div>
        </div>
        <label style="margin-top:22px">Choose your package</label>
        <div class="grid g3">${PACKAGES.map(p => `<div class="opt ${state.pkg===p.id?"sel":""}" data-pkg="${p.id}" style="text-align:left">
          ${p.popular ? `<span class="badge wait">Most popular</span>` : ""}
          <h3 style="margin:6px 0 2px">${p.name}</h3><p class="muted small">${p.tag}</p>
          <p class="price" style="font-size:1.5rem;margin:10px 0">${bdt(p.price)}</p>
          <ul class="tick small">${p.features.slice(0,4).map(f=>`<li>${f}</li>`).join("")}</ul></div>`).join("")}</div>
        <p class="muted small" style="margin-top:14px">Government visa fees are separate and paid at actual cost. Full package comparison is on the <a href="pricing.html" style="color:var(--teal);font-weight:700">Pricing page</a>.</p>
        ${nav()}`;
      $("#aDest").onchange = e => state.dest = e.target.value;
      $("#aType").onchange = e => state.type = e.target.value;
      $$("[data-pkg]", body).forEach(el => el.onclick = () => { state.pkg = el.dataset.pkg; render(); });
      wireNav();
    } else if (state.step === 1) {
      const min = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
      const max = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
      const taken = takenSlots(state.date, state.consultant);
      body.innerHTML = `<h3>2 · Consultant, date and time</h3>
        <div class="grid g3">${CONSULTANTS.map(c => `<div class="opt ${state.consultant===c.id?"sel":""}" data-cons="${c.id}">
          <div class="avatar" style="margin:0 auto 10px;width:56px;height:56px;font-size:1.2rem">${c.initials}</div>
          <strong>${c.name}</strong><p class="muted small">${c.role}</p>
          <p class="small"><span class="stars">${stars(c.rating)}</span> ${c.rating} · ${c.spec.join(", ")}</p></div>`).join("")}</div>
        <div class="field" style="max-width:320px"><label for="aDate">Preferred date (Sat–Thu)</label>
          <input type="date" id="aDate" min="${min}" max="${max}" value="${state.date}">
          <div class="err">Please choose a date within the next 30 days (we are closed on Fridays).</div></div>
        <label>Available time slots ${state.date ? "for " + state.date : ""}</label>
        <div class="slot-grid">${slots.map(s => `<button type="button" class="slot ${state.slot===s?"sel":""}"
          data-slot="${s}" ${!state.date || taken.includes(s) ? "disabled" : ""}>${s}${taken.includes(s) ? " · booked" : ""}</button>`).join("")}</div>
        ${!state.date ? `<p class="muted small" style="margin-top:10px">Pick a date to see available slots.</p>` : ""}
        ${nav()}`;
      $$("[data-cons]", body).forEach(el => el.onclick = () => { state.consultant = el.dataset.cons; state.slot = ""; render(); });
      $("#aDate").onchange = e => { state.date = e.target.value; state.slot = ""; render(); };
      $$("[data-slot]", body).forEach(el => el.onclick = () => { state.slot = el.dataset.slot; render(); });
      wireNav(() => {
        if (!state.date) return fieldError($("#aDate"), "Please choose a consultation date.");
        if (new Date(state.date + "T12:00:00").getDay() === 5)
          return fieldError($("#aDate"), "Our office is closed on Fridays — please pick Saturday to Thursday.");
        if (!state.slot) { toast("Please pick an available time slot.", true); return false; }
        return true;
      });
    } else if (state.step === 2) {
      body.innerHTML = `<h3>3 · Your details</h3>
        ${u ? `<p class="note">👋 Booking as <strong>${esc(u.name)}</strong> (${esc(u.email)}). This application will appear in your dashboard.</p>`
            : `<p class="note">You can book as a guest, or <a href="signup.html" style="color:var(--teal);font-weight:700">create a free account</a> to track everything in your dashboard and earn BridgePoints.</p>`}
        <div class="row">
          <div class="field"><label for="aName">Full name (as in passport)</label>
            <input id="aName" value="${esc(state.name)}" placeholder="e.g. Md. Ariful Islam"><div class="err"></div></div>
          <div class="field"><label for="aPhone">Mobile number</label>
            <input id="aPhone" value="${esc(state.phone)}" placeholder="01XXXXXXXXX"><div class="err"></div></div>
        </div>
        <div class="field"><label for="aEmail">Email address</label>
          <input id="aEmail" type="email" value="${esc(state.email)}" placeholder="you@example.com"><div class="err"></div></div>
        <div class="field"><label for="aNotes">Anything we should know? (optional)</label>
          <textarea id="aNotes" rows="3" placeholder="Previous refusals, target intake, questions…">${esc(state.notes)}</textarea></div>
        ${nav()}`;
      wireNav(() => {
        state.name = $("#aName").value.trim(); state.phone = $("#aPhone").value.trim();
        state.email = $("#aEmail").value.trim(); state.notes = $("#aNotes").value.trim();
        if (state.name.length < 3) return fieldError($("#aName"), "Please enter your full name as it appears in your passport.");
        if (!validPhone(state.phone)) return fieldError($("#aPhone"), "Enter a valid Bangladeshi mobile number, e.g. 01712345678.");
        if (!validEmail(state.email)) return fieldError($("#aEmail"), "Enter a valid email address for your confirmation.");
        return true;
      });
    } else if (state.step === 3) {
      const t = totals();
      body.innerHTML = `<h3>4 · Add-ons and payment</h3>
        <label>Optional add-ons</label>
        <div class="grid g2">${ADDONS.map(a => `<label class="check" style="border:1.5px solid var(--border);border-radius:12px;padding:14px;cursor:pointer">
          <input type="checkbox" data-addon="${a.id}" ${state.addons.includes(a.id) ? "checked" : ""}>
          <span style="flex:1">${a.name}</span><strong>${bdt(a.price)}</strong></label>`).join("")}</div>
        <div class="row" style="margin-top:8px">
          <div class="field"><label for="aPromo">Promo code</label>
            <div style="display:flex;gap:8px"><input id="aPromo" value="${esc(state.promo)}" placeholder="BRIDGE10" style="flex:1">
            <button type="button" class="btn ghost" id="promoBtn">Apply</button></div>
            <p class="muted small" id="promoMsg">${state.promoApplied ? "✓ " + state.promoApplied.label + " applied." : "Try BRIDGE10 or WELCOME1000."}</p></div>
          <div class="field"><label>How would you like to pay?</label>
            <div style="display:flex;gap:8px">
              <button type="button" class="slot ${state.payPlan==="deposit"?"sel":""}" data-plan="deposit" style="flex:1">30% deposit now</button>
              <button type="button" class="slot ${state.payPlan==="full"?"sel":""}" data-plan="full" style="flex:1">Pay in full</button>
            </div></div>
        </div>
        <label>Payment method</label>
        <div class="opt-grid">${[["bKash","📱"],["Nagad","📲"],["Card","💳"]].map(([m, ic]) =>
          `<div class="opt ${state.method===m?"sel":""}" data-method="${m}"><span class="ic">${ic}</span>${m}</div>`).join("")}</div>
        <div class="card" style="padding:22px;margin-top:24px;background:var(--surface2)">
          <h3>Order summary</h3>
          <table style="margin-top:8px">
            <tr><td>${t.pkg.name} package — ${destById(state.dest).name} ${state.type} visa</td><td style="text-align:right">${bdt(t.pkg.price)}</td></tr>
            ${t.add ? `<tr><td>Add-ons (${state.addons.length})</td><td style="text-align:right">${bdt(t.add)}</td></tr>` : ""}
            ${t.discount ? `<tr><td>Promo discount</td><td style="text-align:right;color:var(--good)">− ${bdt(t.discount)}</td></tr>` : ""}
            <tr><td><strong>Total</strong></td><td style="text-align:right"><strong>${bdt(t.total)}</strong></td></tr>
            <tr><td>Due now (${state.payPlan === "full" ? "full payment" : "30% deposit"}) via ${state.method}</td>
                <td style="text-align:right" class="price">${bdt(t.dueNow)}</td></tr>
            ${t.dueLater ? `<tr><td class="muted">Balance before submission</td><td style="text-align:right" class="muted">${bdt(t.dueLater)}</td></tr>` : ""}
          </table>
          <p class="muted small" style="margin-top:10px">Government visa fees are not included and are paid at actual cost. You will receive payment instructions for ${state.method} with your booking reference — never pay anyone outside our official channels.</p>
        </div>
        ${nav("Confirm booking ✓")}`;
      $$("[data-addon]", body).forEach(cb => cb.onchange = () => {
        state.addons = cb.checked ? [...state.addons, cb.dataset.addon] : state.addons.filter(x => x !== cb.dataset.addon);
        render();
      });
      $$("[data-plan]", body).forEach(el => el.onclick = () => { state.payPlan = el.dataset.plan; render(); });
      $$("[data-method]", body).forEach(el => el.onclick = () => { state.method = el.dataset.method; render(); });
      $("#promoBtn").onclick = () => {
        const code = $("#aPromo").value.trim().toUpperCase();
        state.promo = code;
        if (PROMOS[code]) { state.promoApplied = PROMOS[code]; toast("Promo applied: " + PROMOS[code].label); }
        else { state.promoApplied = null; toast("That promo code is not valid.", true); }
        render();
      };
      wireNav(() => {
        const t2 = totals();
        state.ref = "VB-" + new Date().getFullYear() + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
        const booking = { ref: state.ref, at: new Date().toISOString(), email: state.email, name: state.name,
          phone: state.phone, dest: state.dest, type: state.type, pkg: state.pkg, consultant: state.consultant,
          date: state.date, slot: state.slot, addons: [...state.addons], promo: state.promoApplied ? state.promo : "",
          total: t2.total, dueNow: t2.dueNow, dueLater: t2.dueLater, method: state.method,
          payPlan: state.payPlan, status: "Consultation booked", notes: state.notes };
        const all = LS.get("bookings", []); all.unshift(booking); LS.set("bookings", all);
        if (u) {
          notify(u.email, "Booking confirmed " + state.ref,
            `${destById(state.dest).name} ${state.type} visa with ${consById(state.consultant).name} on ${state.date} at ${state.slot}.`);
          addPoints(u.email, 200, "booked a consultation (" + state.ref + ")");
        }
        return true;
      });
    } else {
      const t = totals(), d = destById(state.dest), c = consById(state.consultant);
      body.innerHTML = `<div style="text-align:center">
        <div style="font-size:3rem">🎉</div>
        <h2>Booking confirmed, ${esc(state.name.split(" ")[0])}!</h2>
        <p class="muted">A confirmation has been prepared for <strong>${esc(state.email)}</strong>. Show this reference at our Banani office or on your video call.</p></div>
        <div class="ticket" style="margin-top:26px">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px">
            <div><p class="muted small">Booking reference</p><h2 style="color:var(--teal)">${state.ref}</h2></div>
            <span class="badge ok">Consultation booked</span></div>
          <table style="margin-top:14px">
            <tr><td class="muted">Applicant</td><td style="text-align:right"><strong>${esc(state.name)}</strong> · ${esc(state.phone)}</td></tr>
            <tr><td class="muted">Destination &amp; visa</td><td style="text-align:right">${d.name} — ${state.type} visa</td></tr>
            <tr><td class="muted">Package</td><td style="text-align:right">${t.pkg.name} (${bdt(t.total)} total)</td></tr>
            <tr><td class="muted">Consultant</td><td style="text-align:right">${c.name}</td></tr>
            <tr><td class="muted">Appointment</td><td style="text-align:right">${state.date} at ${state.slot}</td></tr>
            <tr><td class="muted">Due now via ${state.method}</td><td style="text-align:right" class="price">${bdt(t.dueNow)}</td></tr>
            ${t.dueLater ? `<tr><td class="muted">Balance before submission</td><td style="text-align:right">${bdt(t.dueLater)}</td></tr>` : ""}
          </table>
          <p class="muted small" style="margin-top:14px">📍 Level 7, House 42, Road 11, Banani, Dhaka 1213 · Bring your passport, national ID and academic certificates. Final visa decisions rest with the ${d.name} authorities.</p>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
          <button class="btn" id="printTicket">🖨️ Print confirmation</button>
          <a class="btn ghost" href="checklist.html?dest=${state.dest}">Prepare my documents</a>
          <a class="btn ghost" href="${u ? "dashboard.html" : "signup.html"}">${u ? "Go to my dashboard" : "Create account to track this"}</a>
        </div>`;
      $("#printTicket").onclick = () => window.print();
      toast("Booking " + state.ref + " confirmed.");
    }
  }
  render();
};

Pages.consultants = () => {
  $("#app").innerHTML = `<section><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Our consultants</span>
    <h1 style="font-size:2.2rem">Specialists who know your route</h1>
    <p class="muted">Every consultant specialises in specific countries, speaks Bangla and English, and is measured on honest advice — not sales targets.</p></div>
    <div class="grid g3">${CONSULTANTS.map(consultantCard).join("")}</div>
    <div class="card" style="overflow:hidden;display:grid;grid-template-columns:1fr 1fr;margin-top:36px" id="teamCard">
      <img src="images/team.jpg" alt="VisaBridge team at work" style="height:100%;min-height:240px;width:100%;object-fit:cover">
      <div style="padding:34px"><h2>One team, one file, no hand-offs</h2>
      <p class="muted" style="margin:10px 0 20px">Your consultant stays with your case from the first assessment to the pre-departure briefing, with a second senior reviewer checking every file before submission.</p>
      <a class="btn amber" href="apply.html">Book a consultation</a></div>
    </div>
  </div></section>`;
  if (window.innerWidth < 760) $("#teamCard").style.gridTemplateColumns = "1fr";
};

Pages.pricing = () => {
  const rows = [
    ["Eligibility assessment", true, true, true],
    ["Document checklist & review", true, true, true],
    ["Application form filling", true, true, true],
    ["Appointment booking", true, true, true],
    ["Dedicated consultant", false, true, true],
    ["Statement of purpose drafting", false, true, true],
    ["Financial file structuring", false, true, true],
    ["Mock interview session", false, "1 session", "2 sessions"],
    ["University / employer applications", false, false, true],
    ["Scholarship & loan guidance", false, false, true],
    ["Family member file included", false, false, true],
    ["Support channel", "Email", "Priority WhatsApp", "Relationship manager"]
  ];
  $("#app").innerHTML = `<section><div class="wrap">
    <div class="sec-head" style="margin-inline:auto;text-align:center"><span class="eyebrow">Packages &amp; pricing</span>
    <h1 style="font-size:2.2rem">Clear prices, no surprises</h1>
    <p class="muted">Consultancy packages for every route. Government fees, biometrics and medicals are always at actual cost with receipts. Pay a 30% deposit to start, or in full — bKash, Nagad or card.</p></div>
    <div class="grid g3">${PACKAGES.map(p => `<div class="card" style="padding:30px;${p.popular ? "border:2px solid var(--teal);transform:scale(1.02)" : ""}">
      ${p.popular ? `<span class="badge wait">Most popular</span>` : `<span class="badge info">${p.tag}</span>`}
      <h2 style="margin-top:12px">${p.name}</h2>
      <p class="price" style="font-size:2.1rem">${bdt(p.price)}</p>
      <p class="muted small">or ${bdt(Math.round(p.price * 0.3))} deposit to start</p>
      <ul class="tick" style="margin:18px 0">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
      <a class="btn ${p.popular ? "amber" : ""}" href="apply.html?package=${p.id}" style="width:100%;justify-content:center">Choose ${p.name}</a>
    </div>`).join("")}</div>

    <h2 style="margin:48px 0 18px">Compare packages</h2>
    <div class="card" style="padding:10px 22px;overflow:auto"><table>
      <tr><th>What's included</th>${PACKAGES.map(p=>`<th>${p.name}<br><span class="price">${bdt(p.price)}</span></th>`).join("")}</tr>
      ${rows.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v =>
        `<td>${v === true ? '<span style="color:var(--teal);font-weight:800">✓</span>' : v === false ? '<span class="muted">—</span>' : esc(v)}</td>`).join("")}</tr>`).join("")}
    </table></div>

    <h2 style="margin:48px 0 18px">Optional add-ons</h2>
    <div class="grid g3">${ADDONS.map(a => `<div class="card" style="padding:22px;display:flex;justify-content:space-between;gap:14px">
      <span>${a.name}</span><strong class="price">${bdt(a.price)}</strong></div>`).join("")}</div>

    <div class="note" style="margin-top:36px">🎟️ <strong>Current offers:</strong> use <strong>BRIDGE10</strong> for 10% off any package, or <strong>WELCOME1000</strong> for ৳1,000 off your first booking. Apply the code on the booking page.
    <br><br>⚖️ Package prices cover our consultancy work only. They do not buy a visa decision — embassies and immigration authorities decide every application on its merits.</div>
  </div></section>`;
};

Pages.success = () => {
  $("#app").innerHTML = `<section><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Success stories</span>
    <h1 style="font-size:2.2rem">Real clients, real journeys</h1>
    <p class="muted">Students, workers, families and travellers from across Bangladesh who crossed the bridge with us.</p></div>
    <div class="toolbar card" style="padding:18px">
      <div class="field"><label for="sDest">Destination</label><select id="sDest"><option value="">All destinations</option>
        ${[...new Set(STORIES.map(s=>s.dest))].map(d=>`<option>${d}</option>`).join("")}</select></div>
      <div class="field"><label for="sType">Visa type</label><select id="sType"><option value="">All types</option>
        ${[...new Set(STORIES.map(s=>s.type))].map(t=>`<option>${t}</option>`).join("")}</select></div>
      <div class="field"><label for="sSort">Sort by</label><select id="sSort">
        <option value="new">Newest first</option><option value="rating">Highest rated</option></select></div>
    </div>
    <div class="grid g3" id="storyGrid"></div>
    <div class="card" style="padding:34px;margin-top:40px;text-align:center">
      <h2>Your story could be next</h2>
      <p class="muted" style="margin:8px auto 20px;max-width:540px">Start with a free eligibility assessment. If your profile is not ready yet, we will tell you exactly what to build — honestly, before you spend on government fees.</p>
      <a class="btn amber" href="eligibility.html">Check my eligibility — free</a>
    </div>
  </div></section>`;
  const render = () => {
    let list = STORIES.filter(s =>
      (!$("#sDest").value || s.dest === $("#sDest").value) &&
      (!$("#sType").value || s.type === $("#sType").value));
    list.sort((a,b) => $("#sSort").value === "rating" ? b.rating - a.rating : b.year - a.year);
    $("#storyGrid").innerHTML = list.length ? list.map(storyCard).join("") :
      `<div class="empty" style="grid-column:1/-1"><span class="ic">📖</span><h3>No stories match that filter yet</h3><p>Try another destination or visa type.</p></div>`;
  };
  ["sDest","sType","sSort"].forEach(id => $("#"+id).onchange = render);
  render();
};

Pages.about = () => {
  $("#app").innerHTML = `
  <section style="padding-bottom:20px"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">About VisaBridge</span>
    <h1 style="font-size:2.3rem">Built in Dhaka, trusted across Bangladesh</h1>
    <p class="muted">VisaBridge Consultancy began in 2016 with a simple frustration: families were paying agencies that promised guaranteed visas and delivered refusals. We built the opposite — honest assessments, complete files and prices in writing.</p></div>
    <img src="images/consult.jpg" alt="Consultants advising clients" style="width:100%;height:380px;object-fit:cover;border-radius:20px">
    <div class="stats" style="margin-top:30px">
      <div class="stat" style="background:var(--navy)"><b>12,400+</b><span>visas approved</span></div>
      <div class="stat" style="background:var(--navy)"><b>9 years</b><span>serving Bangladeshi families</span></div>
      <div class="stat" style="background:var(--navy)"><b>26</b><span>consultants &amp; file officers</span></div>
      <div class="stat" style="background:var(--navy)"><b>93%</b><span>average recent success rate</span></div>
    </div>
  </div></section>
  <section><div class="wrap"><div class="grid g2" style="align-items:center">
    <div><span class="eyebrow">How we work</span><h2>Honesty is the whole business model</h2>
      <ul class="tick" style="margin-top:14px">
        <li>Free scored assessment before you pay anything</li>
        <li>Written quotation: consultancy fee, government fee, everything</li>
        <li>One named consultant plus a senior file reviewer</li>
        <li>Refusal letters reviewed free, with a straight reapply-or-not answer</li>
        <li>No forged documents, no inflated bank statements, ever</li>
      </ul>
      <p class="muted" style="margin-top:14px">That last point protects you: a single false document can mean a 5–10 year ban from Canada, the UK, Australia and the Schengen area. We would rather lose a sale than risk your future.</p>
    </div>
    <img src="images/office.jpg" alt="Handshake at the VisaBridge office" style="border-radius:20px;height:100%;min-height:300px;width:100%;object-fit:cover">
  </div></div></section>
  <section style="background:var(--surface2)"><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Our values</span><h2>What every client can expect</h2></div>
    <div class="grid g3">
      ${[["🧭","Straight answers","If your profile is not ready, we say so and show you what to build — language, funds or experience — instead of taking your money."],
         ["🧾","Receipted pricing","Every taka is quoted in writing and receipted. Government fees are paid at actual cost, never marked up in secret."],
         ["🤝","Respect for families","Parents are welcome at every meeting. We explain in Bangla, patiently, until every step is clear."]]
        .map(v=>`<div class="card" style="padding:26px"><div style="font-size:2rem">${v[0]}</div><h3 style="margin:10px 0 6px">${v[1]}</h3><p class="muted">${v[2]}</p></div>`).join("")}
    </div>
    <div style="text-align:center;margin-top:34px"><a class="btn amber" href="consultants.html">Meet the team</a>
    <a class="btn ghost" href="contact.html" style="margin-left:8px">Visit our office</a></div>
  </div></section>`;
};

Pages.contact = () => {
  const u = currentUser();
  $("#app").innerHTML = `<section><div class="wrap">
    <div class="sec-head"><span class="eyebrow">Contact</span>
    <h1 style="font-size:2.2rem">Talk to a consultant</h1>
    <p class="muted">Send a message and we reply within one working day, or reach us directly below.</p></div>
    <div class="detail-grid">
      <form class="card" style="padding:30px" id="contactForm" novalidate>
        <div class="row">
          <div class="field"><label for="ctName">Your name</label><input id="ctName" value="${u ? esc(u.name) : ""}" placeholder="Full name"><div class="err"></div></div>
          <div class="field"><label for="ctPhone">Mobile number</label><input id="ctPhone" value="${u ? esc(u.phone || "") : ""}" placeholder="01XXXXXXXXX"><div class="err"></div></div>
        </div>
        <div class="field"><label for="ctEmail">Email address</label><input id="ctEmail" type="email" value="${u ? esc(u.email) : ""}" placeholder="you@example.com"><div class="err"></div></div>
        <div class="field"><label for="ctTopic">Topic</label>
          <select id="ctTopic"><option>Student visa</option><option>Work visa</option><option>Visit visa</option>
          <option>Family visa</option><option>Business visa</option><option>Refusal review</option><option>Other question</option></select></div>
        <div class="field"><label for="ctMsg">Your message</label>
          <textarea id="ctMsg" rows="5" placeholder="Tell us your destination, timeline and any previous refusals…"></textarea><div class="err"></div></div>
        <button class="btn" style="margin-top:20px">Send message</button>
        <div id="contactDone"></div>
      </form>
      <aside>
        <div class="card" style="padding:26px;margin-bottom:20px">
          <h3>🏢 Banani office</h3>
          <p class="muted" style="margin-top:8px">Level 7, House 42, Road 11<br>Banani, Dhaka 1213</p>
          <p style="margin-top:12px">📞 <a href="tel:+8809612345678" style="color:var(--teal);font-weight:700">+880 9612-345678</a><br>
          📱 <a href="tel:+8801712345678" style="color:var(--teal);font-weight:700">+880 1712-345678</a> (WhatsApp)<br>
          ✉️ <a href="mailto:hello@visabridge.example" style="color:var(--teal);font-weight:700">hello@visabridge.example</a></p>
          <p class="muted" style="margin-top:12px">🕙 Saturday–Thursday, 10am–8pm<br>Friday: closed</p>
        </div>
        <img src="images/documents.jpg" alt="Reviewing documents together" style="border-radius:16px;height:220px;width:100%;object-fit:cover">
        <div class="note" style="margin-top:20px">⚠️ VisaBridge never asks for payment to personal bKash/Nagad numbers. Always confirm payment instructions against your booking reference.</div>
      </aside>
    </div>
  </div></section>`;
  $("#contactForm").onsubmit = e => {
    e.preventDefault();
    const name = $("#ctName").value.trim(), phone = $("#ctPhone").value.trim(),
      email = $("#ctEmail").value.trim(), msg = $("#ctMsg").value.trim();
    if (name.length < 3) return fieldError($("#ctName"), "Please enter your name.");
    if (!validPhone(phone)) return fieldError($("#ctPhone"), "Enter a valid Bangladeshi mobile number.");
    if (!validEmail(email)) return fieldError($("#ctEmail"), "Enter a valid email address.");
    if (msg.length < 10) return fieldError($("#ctMsg"), "Please write a little more so we can help (at least 10 characters).");
    const all = LS.get("messages", []);
    all.unshift({ id: uid("MSG"), at: new Date().toISOString(), name, phone, email,
      topic: $("#ctTopic").value, msg });
    LS.set("messages", all);
    if (u) notify(u.email, "Message received", "We will reply to your " + $("#ctTopic").value.toLowerCase() + " enquiry within one working day.");
    $("#contactDone").innerHTML = `<div class="note" style="margin-top:18px">✅ Thank you, ${esc(name.split(" ")[0])}. Your message is saved and our team will reply to <strong>${esc(email)}</strong> within one working day (Saturday–Thursday).</div>`;
    e.target.querySelectorAll("textarea").forEach(t => t.value = "");
    toast("Message sent to VisaBridge.");
  };
};

Pages.faq = () => {
  $("#app").innerHTML = `<section><div class="wrap" style="max-width:860px">
    <div class="sec-head"><span class="eyebrow">Frequently asked questions</span>
    <h1 style="font-size:2.2rem">Everything clients ask us</h1></div>
    <div class="field" style="margin-bottom:24px"><label for="faqSearch">Search questions</label>
      <input id="faqSearch" type="search" placeholder="e.g. guarantee, IELTS, instalments…"></div>
    <div id="faqList"></div>
    <div class="card" style="padding:28px;text-align:center;margin-top:30px">
      <h3>Still unsure about your case?</h3>
      <p class="muted" style="margin:8px 0 18px">Every profile is different. A free assessment gives you an answer for yours.</p>
      <a class="btn amber" href="eligibility.html">Free eligibility check</a>
      <a class="btn ghost" href="contact.html" style="margin-left:8px">Ask us directly</a>
    </div>
  </div></section>`;
  const render = () => {
    const q = $("#faqSearch").value.trim().toLowerCase();
    const list = FAQS.filter(f => !q || (f.q + " " + f.a).toLowerCase().includes(q));
    $("#faqList").innerHTML = list.length ? list.map(faqItem).join("") :
      `<div class="empty"><span class="ic">🔍</span><h3>No question matches “${esc(q)}”</h3><p>Try a shorter word, or ask us on the contact page.</p></div>`;
    bindAccordions($("#faqList"));
  };
  $("#faqSearch").addEventListener("input", render);
  render();
};

Pages.search = () => {
  const index = [
    ...DESTINATIONS.map(d => ({ title: d.name + " visas", sub: d.city + " · " + d.types.join(", ") + " · from " + bdt(d.fee),
      href: "destination.html?id=" + d.id, icon: "🌍", text: (d.name + " " + d.city + " " + d.tagline + " " + d.types.join(" ")).toLowerCase() })),
    ...CONSULTANTS.map(c => ({ title: c.name, sub: c.role + " · " + c.spec.join(", "), href: "consultants.html", icon: "🧑‍💼",
      text: (c.name + " " + c.role + " " + c.spec.join(" ")).toLowerCase() })),
    ...PACKAGES.map(p => ({ title: p.name + " package — " + bdt(p.price), sub: p.tag, href: "pricing.html", icon: "📦",
      text: (p.name + " package pricing " + p.features.join(" ")).toLowerCase() })),
    ...FAQS.map(f => ({ title: f.q, sub: "Frequently asked questions", href: "faq.html", icon: "❓",
      text: (f.q + " " + f.a).toLowerCase() })),
    { title: "Free eligibility assessment", sub: "Score your profile in five steps", href: "eligibility.html", icon: "🧭", text: "eligibility assessment score chances ielts funds" },
    { title: "Document checklist builder", sub: "Personal checklist by country and visa type", href: "checklist.html", icon: "🗂️", text: "documents checklist bank statement passport" },
    { title: "Book a consultation", sub: "Choose package, consultant and time", href: "apply.html", icon: "📅", text: "apply book consultation appointment package promo" },
    { title: "Success stories", sub: "Clients who crossed the bridge", href: "success.html", icon: "⭐", text: "success stories reviews clients approved" }
  ];
  $("#app").innerHTML = `<section><div class="wrap" style="max-width:820px">
    <div class="sec-head"><span class="eyebrow">Site search</span>
    <h1 style="font-size:2.2rem">Find anything on VisaBridge</h1></div>
    <div class="field"><label for="siteSearch">Search destinations, consultants, packages and answers</label>
      <input id="siteSearch" type="search" placeholder="e.g. Canada, IELTS, Farhana, Schengen…"></div>
    <div id="searchResults" style="margin-top:24px"></div>
  </div></section>`;
  const render = () => {
    const q = $("#siteSearch").value.trim().toLowerCase();
    const list = q ? index.filter(i => q.split(/\s+/).every(w => i.text.includes(w))) : index.slice(0, 8);
    $("#searchResults").innerHTML =
      `<p class="muted" style="margin-bottom:14px">${q ? list.length + " result" + (list.length === 1 ? "" : "s") + " for “" + esc(q) + "”" : "Popular right now"}</p>` +
      (list.length ? list.map(i => `<a class="card" href="${i.href}" style="display:flex;gap:16px;align-items:center;padding:18px 22px;margin-bottom:12px">
        <span style="font-size:1.6rem">${i.icon}</span><span><strong>${esc(i.title)}</strong><br>
        <span class="muted small">${esc(i.sub)}</span></span><span style="margin-left:auto;color:var(--teal);font-weight:800">→</span></a>`).join("")
      : `<div class="empty"><span class="ic">🔍</span><h3>Nothing found for “${esc(q)}”</h3>
         <p>Try a country name, a visa type, or <a href="contact.html" style="color:var(--teal);font-weight:700">ask us directly</a>.</p></div>`);
  };
  $("#siteSearch").addEventListener("input", render);
  const q = new URLSearchParams(location.search).get("q");
  if (q) $("#siteSearch").value = q;
  render();
};

/* ---------------- auth pages ---------------- */
function authShell(title, sub, inner) {
  $("#app").innerHTML = `<section><div class="wrap" style="max-width:520px">
    <div class="card" style="padding:36px">
      <div style="text-align:center;margin-bottom:8px"><span class="mark" style="display:inline-grid;place-items:center;width:56px;height:56px;border-radius:16px;background:linear-gradient(135deg,var(--teal),var(--cyan));font-size:1.6rem">🌉</span></div>
      <h1 style="font-size:1.8rem;text-align:center">${title}</h1>
      <p class="muted" style="text-align:center;margin:8px 0 10px">${sub}</p>
      ${inner}
    </div></div></section>`;
}
Pages.signup = () => {
  if (currentUser()) { location.href = "dashboard.html"; return; }
  authShell("Create your account", "Track applications, appointments, checklists and BridgePoints in one dashboard.", `
    <form id="signupForm" novalidate>
      <div class="field"><label for="suName">Full name</label><input id="suName" placeholder="As in your passport"><div class="err"></div></div>
      <div class="field"><label for="suEmail">Email address</label><input id="suEmail" type="email" placeholder="you@example.com"><div class="err"></div></div>
      <div class="field"><label for="suPhone">Mobile number</label><input id="suPhone" placeholder="01XXXXXXXXX"><div class="err"></div></div>
      <div class="field"><label for="suPass">Password</label><input id="suPass" type="password" placeholder="At least 8 characters"><div class="err"></div></div>
      <div class="field"><label for="suPass2">Confirm password</label><input id="suPass2" type="password" placeholder="Type it again"><div class="err"></div></div>
      <label class="check" style="margin-top:16px"><input type="checkbox" id="suAgree">
        <span>I understand VisaBridge prepares applications and cannot guarantee visa approval — embassies decide every case.</span></label>
      <button class="btn" style="width:100%;justify-content:center;margin-top:20px">Create account</button>
      <p class="muted small" style="text-align:center;margin-top:16px">Already have an account? <a href="login.html" style="color:var(--teal);font-weight:700">Log in</a></p>
    </form>`);
  $("#signupForm").onsubmit = e => {
    e.preventDefault();
    const name = $("#suName").value.trim(), email = $("#suEmail").value.trim().toLowerCase(),
      phone = $("#suPhone").value.trim(), pass = $("#suPass").value, pass2 = $("#suPass2").value;
    if (name.length < 3) return fieldError($("#suName"), "Please enter your full name.");
    if (!validEmail(email)) return fieldError($("#suEmail"), "Enter a valid email address.");
    if (users().some(u => u.email === email)) return fieldError($("#suEmail"), "An account with this email already exists — log in instead.");
    if (!validPhone(phone)) return fieldError($("#suPhone"), "Enter a valid Bangladeshi mobile number.");
    if (pass.length < 8) return fieldError($("#suPass"), "Password must be at least 8 characters.");
    if (pass !== pass2) return fieldError($("#suPass2"), "Passwords do not match.");
    if (!$("#suAgree").checked) { toast("Please tick the acknowledgement to continue.", true); return; }
    const salt = Math.random().toString(36).slice(2, 12);
    saveUser({ name, email, phone, salt, passHash: hashPw(pass, salt), points: 100,
      joined: new Date().toISOString(), resetCode: "" });
    LS.set("session", email);
    notify(email, "Welcome to VisaBridge 🌉", "Your account is ready. You received 100 welcome BridgePoints.");
    toast("Welcome to VisaBridge, " + name.split(" ")[0] + "!");
    location.href = "dashboard.html";
  };
};
Pages.login = () => {
  if (currentUser()) { location.href = "dashboard.html"; return; }
  authShell("Welcome back", "Log in to your VisaBridge dashboard.", `
    <form id="loginForm" novalidate>
      <div class="field"><label for="liEmail">Email address</label><input id="liEmail" type="email" placeholder="you@example.com"><div class="err"></div></div>
      <div class="field"><label for="liPass">Password</label><input id="liPass" type="password" placeholder="Your password"><div class="err"></div></div>
      <div style="text-align:right;margin-top:8px"><a href="forgot.html" class="small" style="color:var(--teal);font-weight:700">Forgot password?</a></div>
      <button class="btn" style="width:100%;justify-content:center;margin-top:16px">Log in</button>
      <p class="muted small" style="text-align:center;margin-top:16px">New to VisaBridge? <a href="signup.html" style="color:var(--teal);font-weight:700">Create a free account</a></p>
    </form>`);
  $("#loginForm").onsubmit = e => {
    e.preventDefault();
    const email = $("#liEmail").value.trim().toLowerCase(), pass = $("#liPass").value;
    if (!validEmail(email)) return fieldError($("#liEmail"), "Enter a valid email address.");
    const u = users().find(x => x.email === email);
    if (!u) return fieldError($("#liEmail"), "No account found with this email — create one free.");
    if (u.passHash !== hashPw(pass, u.salt)) return fieldError($("#liPass"), "Incorrect password. Try again or reset it.");
    LS.set("session", email);
    toast("Welcome back, " + u.name.split(" ")[0] + "!");
    location.href = "dashboard.html";
  };
};
Pages.forgot = () => {
  authShell("Reset your password", "Enter your account email to receive a 6-digit reset code, then set a new password.", `
    <form id="forgotForm" novalidate>
      <div class="field"><label for="fgEmail">Email address</label><input id="fgEmail" type="email" placeholder="you@example.com"><div class="err"></div></div>
      <button class="btn ghost" type="button" id="sendCode" style="width:100%;justify-content:center;margin-top:14px">Send reset code</button>
      <div id="codeArea" style="display:none">
        <div class="note" id="codeNote" style="margin-top:16px"></div>
        <div class="field"><label for="fgCode">6-digit code</label><input id="fgCode" inputmode="numeric" placeholder="123456"><div class="err"></div></div>
        <div class="field"><label for="fgPass">New password</label><input id="fgPass" type="password" placeholder="At least 8 characters"><div class="err"></div></div>
        <button class="btn" style="width:100%;justify-content:center;margin-top:18px">Set new password</button>
      </div>
      <p class="muted small" style="text-align:center;margin-top:16px">Remembered it? <a href="login.html" style="color:var(--teal);font-weight:700">Back to log in</a></p>
    </form>`);
  $("#sendCode").onclick = () => {
    const email = $("#fgEmail").value.trim().toLowerCase();
    if (!validEmail(email)) return fieldError($("#fgEmail"), "Enter a valid email address.");
    const u = users().find(x => x.email === email);
    if (!u) return fieldError($("#fgEmail"), "No account found with this email.");
    u.resetCode = String(Math.floor(100000 + Math.random() * 900000));
    saveUser(u);
    $("#codeArea").style.display = "block";
    $("#codeNote").innerHTML = "📩 A reset code was sent to <strong>" + esc(email) + "</strong>. " +
      "On this device your code is <strong style='font-size:1.15rem;letter-spacing:2px'>" + u.resetCode + "</strong> — enter it below within this session.";
    toast("Reset code sent to " + email);
  };
  $("#forgotForm").onsubmit = e => {
    e.preventDefault();
    const email = $("#fgEmail").value.trim().toLowerCase();
    const u = users().find(x => x.email === email);
    if (!u || !u.resetCode) { toast("Request a reset code first.", true); return; }
    if ($("#fgCode").value.trim() !== u.resetCode) return fieldError($("#fgCode"), "That code does not match — check and try again.");
    const pass = $("#fgPass").value;
    if (pass.length < 8) return fieldError($("#fgPass"), "Password must be at least 8 characters.");
    u.salt = Math.random().toString(36).slice(2, 12);
    u.passHash = hashPw(pass, u.salt); u.resetCode = "";
    saveUser(u);
    notify(email, "Password changed", "Your VisaBridge password was reset successfully.");
    toast("Password updated — please log in.");
    location.href = "login.html";
  };
};

/* ---------------- dashboard ---------------- */
Pages.dashboard = () => {
  const u = currentUser();
  if (!u) {
    $("#app").innerHTML = `<section><div class="wrap" style="max-width:560px"><div class="card empty">
      <span class="ic">🔐</span><h2>Log in to see your dashboard</h2>
      <p>Your applications, appointments, eligibility results, checklist progress and BridgePoints live here.</p>
      <p style="margin-top:20px"><a class="btn" href="login.html">Log in</a>
      <a class="btn ghost" href="signup.html" style="margin-left:8px">Create free account</a></p>
    </div></div></section>`;
    return;
  }
  const bookings = LS.get("bookings", []).filter(b => b.email === u.email);
  const elig = LS.get("eligibility", []).filter(x => x.email === u.email);
  const notes = LS.get("notifications", []).filter(n => n.email === u.email);
  const wish = wishlist().map(destById).filter(Boolean);
  const cl = LS.get("checklist", {});
  const clDone = Object.entries(cl.checked || {}).filter(([k, v]) => v &&
    k.startsWith((cl.dest || "") + "|" + (cl.type || "") + "|" + (cl.profile || ""))).length;
  const points = u.points || 0;
  const tab = new URLSearchParams(location.search).get("tab") || "overview";
  const tabs = [["overview","🏠 Overview"],["applications","🗂️ Applications & appointments"],
    ["eligibility","🧭 Eligibility results"],["wishlist","♥ Wishlist"],["profile","👤 Profile & points"],
    ["notifications","🔔 Notifications" + (notes.some(n => !n.read) ? " (" + notes.filter(n => !n.read).length + " new)" : "")]];
  let main = "";
  if (tab === "overview") {
    main = `<div class="grid g2">
      <div class="card" style="padding:24px"><h3>⭐ BridgePoints</h3>
        <p style="font-size:2.2rem;font-weight:800;color:var(--teal)">${points.toLocaleString()}</p>
        <p class="muted">${levelOf(points)} · earn points by completing assessments, checklists and bookings. 1,000 points = ৳500 off a package at the office.</p></div>
      <div class="card" style="padding:24px"><h3>📅 Next appointment</h3>
        ${bookings.length ? `<p style="margin-top:8px"><strong>${destById(bookings[0].dest).name} ${bookings[0].type} visa</strong><br>
          ${bookings[0].date} at ${bookings[0].slot} with ${consById(bookings[0].consultant).name}<br>
          <span class="badge ok">${bookings[0].status}</span> <span class="muted small">${bookings[0].ref}</span></p>`
        : `<p class="muted" style="margin-top:8px">No appointments yet.</p>
           <a class="btn small" href="apply.html" style="margin-top:12px">Book a consultation</a>`}</div>
      <div class="card" style="padding:24px"><h3>🧭 Latest eligibility score</h3>
        ${elig.length ? `<p style="font-size:2.2rem;font-weight:800;color:var(--teal)">${elig[0].score}<span class="muted" style="font-size:1rem">/100</span></p>
          <p class="muted">${elig[0].band} for ${destById(elig[0].dest).name} (${elig[0].purpose})</p>`
        : `<p class="muted" style="margin-top:8px">You have not taken the assessment yet.</p>
           <a class="btn small" href="eligibility.html" style="margin-top:12px">Take the free assessment</a>`}</div>
      <div class="card" style="padding:24px"><h3>🗂️ Document checklist</h3>
        ${cl.dest ? `<p style="margin-top:8px"><strong>${destById(cl.dest).name} · ${cl.type} visa</strong><br>
          <span class="muted">${clDone} document${clDone === 1 ? "" : "s"} ticked off so far.</span></p>
          <a class="btn small ghost" href="checklist.html" style="margin-top:12px">Continue checklist</a>`
        : `<p class="muted" style="margin-top:8px">No checklist started yet.</p>
           <a class="btn small" href="checklist.html" style="margin-top:12px">Build my checklist</a>`}</div>
    </div>`;
  } else if (tab === "applications") {
    main = bookings.length ? bookings.map(b => `<div class="card" style="padding:24px;margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <h3>${destById(b.dest).name} — ${b.type} visa</h3><span class="badge ok">${b.status}</span></div>
      <table style="margin-top:10px">
        <tr><td class="muted">Reference</td><td style="text-align:right"><strong>${b.ref}</strong></td></tr>
        <tr><td class="muted">Package</td><td style="text-align:right">${PACKAGES.find(p=>p.id===b.pkg).name} · ${bdt(b.total)} total</td></tr>
        <tr><td class="muted">Consultant</td><td style="text-align:right">${consById(b.consultant).name}</td></tr>
        <tr><td class="muted">Appointment</td><td style="text-align:right">${b.date} at ${b.slot}</td></tr>
        <tr><td class="muted">Paid / due now (${b.method})</td><td style="text-align:right">${bdt(b.dueNow)}</td></tr>
        ${b.dueLater ? `<tr><td class="muted">Balance before submission</td><td style="text-align:right">${bdt(b.dueLater)}</td></tr>` : ""}
      </table></div>`).join("") +
      `<a class="btn" href="apply.html">Start another application</a>`
    : `<div class="card empty"><span class="ic">🗂️</span><h3>No applications yet</h3>
       <p>Book a consultation and your application will be tracked here.</p>
       <p style="margin-top:16px"><a class="btn" href="apply.html">Book a consultation</a></p></div>`;
  } else if (tab === "eligibility") {
    main = elig.length ? elig.map(x => `<div class="card" style="padding:22px;margin-bottom:14px;display:flex;gap:20px;align-items:center;flex-wrap:wrap">
      <div class="score-ring" style="--p:${x.score};width:92px;height:92px"><div style="width:70px;height:70px"><b style="font-size:1.3rem">${x.score}</b></div></div>
      <div style="flex:1"><h3>${destById(x.dest).name} — ${x.purpose}</h3>
      <p class="muted">${x.band} · assessed ${new Date(x.at).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</p></div>
      <a class="btn small ghost" href="apply.html?dest=${x.dest}">Discuss this result</a></div>`).join("") +
      `<a class="btn" href="eligibility.html">Retake assessment</a>`
    : `<div class="card empty"><span class="ic">🧭</span><h3>No eligibility results yet</h3>
       <p>The free assessment takes five minutes and scores your whole profile.</p>
       <p style="margin-top:16px"><a class="btn" href="eligibility.html">Start assessment</a></p></div>`;
  } else if (tab === "wishlist") {
    main = wish.length ? `<div class="grid g2" id="wishGrid">${wish.map(destCard).join("")}</div>`
      : `<div class="card empty"><span class="ic">♡</span><h3>Your wishlist is empty</h3>
         <p>Tap the heart on any destination to save it here.</p>
         <p style="margin-top:16px"><a class="btn" href="destinations.html">Browse destinations</a></p></div>`;
  } else if (tab === "profile") {
    main = `<div class="card" style="padding:28px">
      <h3>Profile</h3>
      <form id="profileForm" novalidate>
        <div class="field"><label for="pfName">Full name</label><input id="pfName" value="${esc(u.name)}"><div class="err"></div></div>
        <div class="field"><label for="pfPhone">Mobile number</label><input id="pfPhone" value="${esc(u.phone || "")}"><div class="err"></div></div>
        <div class="field"><label>Email (cannot be changed)</label><input value="${esc(u.email)}" disabled></div>
        <button class="btn" style="margin-top:18px">Save changes</button>
      </form>
      <hr style="border:0;border-top:1px solid var(--border);margin:28px 0">
      <h3>⭐ BridgePoints: ${points.toLocaleString()} · ${levelOf(points)}</h3>
      <div class="progress" style="margin:14px 0"><i style="width:${Math.min(100, points / 15)}%"></i></div>
      <ul class="tick small">
        <li>100 points — welcome bonus (done)</li>
        <li>50 points — each eligibility assessment</li>
        <li>5 points — each document ticked off your checklist</li>
        <li>200 points — each consultation booked</li>
        <li>1,000 points = ৳500 off any package at the office</li>
      </ul>
      <hr style="border:0;border-top:1px solid var(--border);margin:28px 0">
      <button class="btn ghost" id="logoutBtn">Log out</button>
    </div>`;
  } else if (tab === "notifications") {
    main = notes.length ? notes.map(n => `<div class="card" style="padding:20px;margin-bottom:12px;${n.read ? "opacity:.75" : "border-left:5px solid var(--teal)"}">
      <strong>${esc(n.title)}</strong> ${n.read ? "" : '<span class="badge info">New</span>'}
      <p class="muted" style="margin-top:4px">${esc(n.body)}</p>
      <p class="muted small">${new Date(n.at).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}</p></div>`).join("") +
      `<button class="btn ghost" id="markRead">Mark all as read</button>`
    : `<div class="card empty"><span class="ic">🔔</span><h3>No notifications yet</h3>
       <p>Booking confirmations and points updates will appear here.</p></div>`;
  }
  $("#app").innerHTML = `<section style="padding-top:36px"><div class="wrap">
    <div class="dash-grid">
      <aside class="card side">
        <div style="text-align:center;padding:8px 0 16px">
          <div class="avatar" style="margin:0 auto 12px">${esc(u.name.split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase())}</div>
          <h3>${esc(u.name)}</h3><p class="muted small">${esc(u.email)}</p>
          <p style="margin-top:8px"><span class="badge wait">⭐ ${points.toLocaleString()} pts · ${levelOf(points)}</span></p>
        </div>
        ${tabs.map(([k, t]) => `<a href="dashboard.html?tab=${k}" class="${tab === k ? "on" : ""}">${t}</a>`).join("")}
        <a href="#" id="sideLogout">🚪 Log out</a>
      </aside>
      <div><h1 style="font-size:1.9rem;margin-bottom:20px">${tabs.find(t => t[0] === tab)[1].replace(/^\S+\s/, "")}</h1>${main}</div>
    </div>
  </div></section>`;
  const logout = e => { e.preventDefault(); LS.set("session", null); toast("You have been logged out."); location.href = "index.html"; };
  $("#sideLogout").onclick = logout;
  const lb = $("#logoutBtn"); if (lb) lb.onclick = logout;
  if (tab === "wishlist") bindCards($("#wishGrid"));
  const pf = $("#profileForm");
  if (pf) pf.onsubmit = e => {
    e.preventDefault();
    const name = $("#pfName").value.trim(), phone = $("#pfPhone").value.trim();
    if (name.length < 3) return fieldError($("#pfName"), "Please enter your full name.");
    if (!validPhone(phone)) return fieldError($("#pfPhone"), "Enter a valid Bangladeshi mobile number.");
    const me = currentUser(); me.name = name; me.phone = phone; saveUser(me);
    toast("Profile updated."); setTimeout(() => location.reload(), 600);
  };
  const mr = $("#markRead");
  if (mr) mr.onclick = () => {
    const all = LS.get("notifications", []);
    all.forEach(n => { if (n.email === u.email) n.read = true; });
    LS.set("notifications", all); location.reload();
  };
};

/* ---------------- boot ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "home";
  const file = { home:"index.html", destinations:"destinations.html", destination:"destinations.html",
    eligibility:"eligibility.html", checklist:"checklist.html", apply:"", consultants:"consultants.html",
    pricing:"pricing.html", success:"success.html", about:"about.html", contact:"contact.html",
    faq:"faq.html", search:"", login:"", signup:"", forgot:"", dashboard:"" }[page] || "";
  chrome(file);
  (Pages[page] || Pages.home)();
  renderCompareBar();
});
