import type { Locale } from "@/src/types/alfa";

export interface Dictionary {
  nav: {
    programmes: string;
    schools: string;
    admissions: string;
    about: string;
    campusSdg: string;
    news: string;
    contact: string;
    applyNow: string;
    search: string;
    searchPlaceholder: string;
    malaysianStudents: string;
    internationalStudents: string;
    financialAid: string;
    paymentMethods: string;
    leadership: string;
    partners: string;
    lifelong: string;
    career: string;
    lifeAtAlfa: string;
    pilc: string;
    sdg: string;
    enquire: string;
    menu: string;
    close: string;
    admissionsQuick: string;
    malaysianHint: string;
    intlHint: string;
    exploreSection: string;
    schoolsAccordion: string;
    allSchoolsLink: string;
    campusGroup: string;
    governanceGroup: string;
    contactCampus: string;
    searchQuickPlaceholder: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    searchPlaceholder: string;
    allLevels: string;
    findProgramme: string;
    campusLabel: string;
    campusCaption: string;
    theRecognised: string;
    trackLocalTab: string;
    trackLocalDesc: string;
    trackLocalCta: string;
    trackIntlTab: string;
    trackIntlDesc: string;
    trackIntlCta: string;
    intakeBadge: string;
  };
  stats: {
    established: string;
    establishedVal: string;
    programmes: string;
    programmesVal: string;
    schools: string;
    schoolsVal: string;
    intakes: string;
    intakesVal: string;
  };
  sections: {
    schoolsTitle: string;
    schoolsSubtitle: string;
    viewAllSchools: string;
    exploreSchool: string;
    coursesCount: string;
    pathwaysTitle: string;
    pathwaysSubtitle: string;
    viewAllProgrammes: string;
    whyAlfaTitle: string;
    whyAlfaSubtitle: string;
    whyBullets: string[];
    localCardDesc: string;
    localCardCta: string;
    intlCardDesc: string;
    intlCardCta: string;
    campusShowcaseTitle: string;
    campusShowcaseSub: string;
    exploreCampus: string;
    partnersTitle: string;
    partnersSubtitle: string;
    viewAllPartners: string;
    sdgTitle: string;
    sdgSubtitle: string;
    newsTitle: string;
    newsSubtitle: string;
    viewAllNews: string;
    readyToApply: string;
    readyToApplySub: string;
  };
  programmes: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    mobileSearchPlaceholder: string;
    allLevels: string;
    allSchools: string;
    allModes: string;
    filters: string;
    applyFilters: string;
    resetFilters: string;
    showingCount: string;
    noResults: string;
    mqaAccredited: string;
    kptCode: string;
    duration: string;
    studyMode: string;
    intakes: string;
    overview: string;
    structure: string;
    researchLabel: string;
    requirements: string;
    careers: string;
    localReq: string;
    intlReq: string;
    tuitionNotice: string;
    applyCourse: string;
    askCounselor: string;
    backToAll: string;
    relatedTitle: string;
    researchSteps: string[];
    generalReqFallback: string;
  };
  pages: {
    aboutSubtitle: string;
    establishedBadge: string;
    leadershipSubtitle: string;
    welcomePrefix: string;
    boardTitle: string;
    lifelongBadge: string;
    visitApel: string;
    careerSubtitle: string;
    lifeSubtitle: string;
    bookTour: string;
    pilcBadge: string;
    sdgBadge: string;
    readImpact: string;
    relatedSdg: string;
    allUpdates: string;
    loadMore: string;
    remaining: string;
    aboutSchool: string;
    academicProfile: string;
  };
  admissions: {
    localBadge: string;
    intlBadge: string;
    malaysianTitle: string;
    internationalTitle: string;
    financialTitle: string;
    financialSubtitle: string;
    paymentTitle: string;
    paymentSubtitle: string;
    englishGuideTitle: string;
    tabSteps: string;
    tabEmgs: string;
    tabEnglish: string;
    copyAccount: string;
    copySwift: string;
    copied: string;
    bankHeading: string;
    beneficiary: string;
    bankBranch: string;
    accountNo: string;
    swiftCode: string;
    billplzComingSoon: string;
    billplzSub: string;
    billplzBadge: string;
    consultAdvisor: string;
    paymentNoticeTitle: string;
    paymentNoticeBody: string;
    localSteps: { step: string; title: string; desc: string }[];
    intlSteps: string[];
    emgsChecklist: string[];
    schemes: { key: "ptptn" | "bankRakyat" | "epf"; title: string; points: string[] }[];
  };
  forms: {
    applyBadge: string;
    applyTitle: string;
    applySubtitle: string;
    contactTitle: string;
    contactSubtitle: string;
    step1: string;
    step2: string;
    step3: string;
    fullName: string;
    email: string;
    phone: string;
    nationality: string;
    citizenLocal: string;
    citizenIntl: string;
    programmeInterest: string;
    intakeChoice: string;
    notes: string;
    contactMessage: string;
    pdpaConsent: string;
    pdpaLinkText: string;
    submitApplication: string;
    submitEnquiry: string;
    submitting: string;
    nextStep: string;
    prevStep: string;
    successTitle: string;
    successBody: string;
    callCampus: string;
    openMaps: string;
    campusHq: string;
    telephone: string;
    officialEmails: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    admissionsLinks: string;
    portals: string;
    legal: string;
    pdpaNotice: string;
    rightsReserved: string;
  };
}

const en: Dictionary = {
  nav: {
    programmes: "Programmes",
    schools: "Schools",
    admissions: "Admissions",
    about: "About",
    campusSdg: "Campus & SDG",
    news: "News",
    contact: "Contact",
    applyNow: "Apply Now",
    search: "Search",
    searchPlaceholder: "Search programmes, MQA codes, schools",
    malaysianStudents: "Malaysian Students",
    internationalStudents: "International Students",
    financialAid: "Financial Assistance",
    paymentMethods: "Payment Methods",
    leadership: "Leadership & Governance",
    partners: "University Partners",
    lifelong: "Lifelong Learning Policy",
    career: "Careers",
    lifeAtAlfa: "Life at ALFA",
    pilc: "PILC Language Center",
    sdg: "Sustainable Development Goals",
    enquire: "Enquire",
    menu: "Menu",
    close: "Close",
    admissionsQuick: "Admissions & Funding",
    malaysianHint: "SPM, APEL & PTPTN",
    intlHint: "EMGS Visa & PILC",
    exploreSection: "Academics & Campus Directory",
    schoolsAccordion: "Specialised Schools & Faculties",
    allSchoolsLink: "Browse All 8 Schools",
    campusGroup: "Campus Life, PILC & SDG",
    governanceGroup: "Governance, About & Policies",
    contactCampus: "Contact & Map",
    searchQuickPlaceholder: "Search 64 programmes or MQA codes",
  },
  hero: {
    badge: "MQA · ISO 9001 · DKU047(B) · Est. 1999",
    title: "Trusted Malaysian Higher Education Since 1999",
    subtitle:
      "64 MQA & KPT accredited programmes across 8 specialised schools in Subang Jaya — clear academic progression from Foundation to PhD for local and global scholars.",
    ctaPrimary: "Apply Now",
    ctaSecondary: "Explore Programmes",
    searchPlaceholder: "Search programmes",
    allLevels: "All Levels",
    findProgramme: "Find Programme",
    campusLabel: "USJ 1, Subang Jaya Campus",
    campusCaption: "ALFA University College main entrance and courtyard, USJ 1, Subang Jaya",
    theRecognised: "Times Higher Education Impact",
    trackLocalTab: "Malaysian · SPM / APEL",
    trackLocalDesc: "PTPTN, Bank Rakyat & EPF Account 2 pathways across Jan, May & Sep intakes.",
    trackLocalCta: "Local Admissions Guide",
    trackIntlTab: "International · EMGS",
    trackIntlDesc: "Official EMGS Student Pass sponsorship & PILC English preparation for 40+ countries.",
    trackIntlCta: "International & EMGS Guide",
    intakeBadge: "Intakes Open: Jan · May · Sep",
  },
  stats: {
    established: "Established in Subang Jaya",
    establishedVal: "1999",
    programmes: "Accredited Programmes",
    programmesVal: "64",
    schools: "Specialised Schools & Faculties",
    schoolsVal: "8",
    intakes: "Annual Intakes (Jan, May, Sep)",
    intakesVal: "3",
  },
  sections: {
    schoolsTitle: "Eight Specialised Schools",
    schoolsSubtitle:
      "From ALFA's heritage in Visual Communication to Artificial Intelligence, Architecture, Healthcare, and Postgraduate Research.",
    viewAllSchools: "All 8 Schools",
    exploreSchool: "Explore School",
    coursesCount: "Programmes",
    pathwaysTitle: "Pathways Across Qualification Levels",
    pathwaysSubtitle:
      "Preview accredited programmes directly by level or open the full interactive catalogue.",
    viewAllProgrammes: "Browse All 64 Programmes",
    whyAlfaTitle: "Quality Assurance & Global Access",
    whyAlfaSubtitle:
      "Combining MQA-governed academic standards, APEL lifelong learning pathways, and international articulation partners.",
    whyBullets: [
      "MQA & KPT registered diplomas, honours degrees, and postgraduate research",
      "Dedicated PILC Language Center & end-to-end EMGS international support",
      "APEL lifelong learning pathways & articulation to Australia, UK & NZ",
    ],
    localCardDesc:
      "SPM, STPM, UEC & APEL entry pathways, PTPTN loans, Bank Rakyat financing, and EPF Account 2 guidance.",
    localCardCta: "Malaysian Admissions",
    intlCardDesc:
      "EMGS Student Pass process, English requirements (IELTS/MUET/TOEFL), PILC preparation, and arrival support.",
    intlCardCta: "International Guide",
    campusShowcaseTitle: "Subang Jaya Campus & Studios",
    campusShowcaseSub:
      "Purpose-built design ateliers, cybersecurity labs, library hub, and collaborative student lounges.",
    exploreCampus: "Explore Campus Life",
    partnersTitle: "Global & Local University Partners",
    partnersSubtitle:
      "Articulation pathways and academic collaborations across Malaysia, Australia, the United Kingdom, and New Zealand.",
    viewAllPartners: "All University Partners",
    sdgTitle: "UN Sustainable Development Goals",
    sdgSubtitle:
      "Measurable institutional impact across No Poverty, Quality Education, Gender Equality, and Global Partnerships.",
    newsTitle: "Campus News & Events",
    newsSubtitle: "Latest academic milestones, international delegations, and student achievements.",
    viewAllNews: "All News & Highlights",
    readyToApply: "Ready to Begin at ALFA?",
    readyToApplySub:
      "Submit your preliminary application online or speak directly with our Subang Jaya admissions advisors.",
  },
  programmes: {
    title: "Academic Programmes",
    subtitle:
      "Filter all 64 MQA & JPK-accredited programmes by qualification level, school, study mode, or keyword.",
    searchPlaceholder: "Search by programme, KPT or MQA code",
    mobileSearchPlaceholder: "Search programme or MQA",
    allLevels: "All Levels",
    allSchools: "All Schools",
    allModes: "All Modes",
    filters: "Filters",
    applyFilters: "Show",
    resetFilters: "Reset",
    showingCount: "programmes found",
    noResults: "No programmes match your current filters. Try resetting one filter.",
    mqaAccredited: "MQA / JPK Code",
    kptCode: "KPT Approval",
    duration: "Duration",
    studyMode: "Study Mode",
    intakes: "Intakes",
    overview: "Overview",
    structure: "Curriculum",
    researchLabel: "Research Track",
    requirements: "Entry",
    careers: "Careers",
    localReq: "Malaysian Students",
    intlReq: "International Students",
    tuitionNotice: "Official 2026/2027 tuition fee schedule is shared upon admissions consultation.",
    applyCourse: "Apply for This Programme",
    askCounselor: "Ask Admissions",
    backToAll: "All Programmes",
    relatedTitle: "More Programmes in This School",
    researchSteps: [
      "Research Proposal & Literature Review with assigned Faculty Supervisor",
      "Proposal Defense & Ethical Clearance (Research Management Centre)",
      "Independent Empirical / Creative Research & Scholarly Publication",
      "Thesis / Dissertation Submission & Viva Voce Examination",
    ],
    generalReqFallback:
      "Standard KPT / MQA entry requirements apply for this qualification level. Submit your transcripts for an official eligibility evaluation.",
  },
  pages: {
    aboutSubtitle:
      "Founded on June 3, 1999 in Subang Jaya, ALFA University College bridges creative industry practice with rigorous academic governance.",
    establishedBadge: "Established 1999 · Subang Jaya",
    leadershipSubtitle:
      "Executive leadership messages and Board of Governors guiding academic integrity, MQA quality assurance, and institutional growth.",
    welcomePrefix: "Welcome Message",
    boardTitle: "Board of Governors",
    lifelongBadge: "APEL & Inclusive Access",
    visitApel: "Visit ALFA APEL Center",
    careerSubtitle:
      "Join our academic faculty and professional administrative teams at ALFA University College, Subang Jaya.",
    lifeSubtitle:
      "Purpose-built studios, cybersecurity labs, library hub, culinary kitchens, and student collaboration zones.",
    bookTour: "Book a Campus Tour",
    pilcBadge: "English & Language Preparatory Hub",
    sdgBadge: "United Nations Sustainable Development Goals",
    readImpact: "Read Impact Report",
    relatedSdg: "Related Initiatives",
    allUpdates: "All Updates",
    loadMore: "Load More",
    remaining: "remaining",
    aboutSchool: "About School",
    academicProfile: "Academic Overview",
  },
  admissions: {
    localBadge: "Local Admissions Pathway",
    intlBadge: "Global Scholars · EMGS Visa Pathway",
    malaysianTitle: "Admissions for Malaysian Students",
    internationalTitle: "Admissions for International Students",
    financialTitle: "Financial Assistance & Loans",
    financialSubtitle:
      "Education loans, KWSP Account 2 withdrawals, and financial guidance for Malaysian students.",
    paymentTitle: "Tuition & Fee Payment Methods",
    paymentSubtitle:
      "Official Hong Leong Bank transfer details and upcoming Billplz FPX/Card online checkout.",
    englishGuideTitle: "English Competency Requirements (MUET / IELTS / TOEFL)",
    tabSteps: "1. Application Steps",
    tabEmgs: "2. EMGS Visa & Arrival",
    tabEnglish: "3. English Guide",
    copyAccount: "Copy Account No.",
    copySwift: "Copy SWIFT Code",
    copied: "Copied",
    bankHeading: "Official University Bank Account",
    beneficiary: "Beneficiary Name",
    bankBranch: "Bank & Branch",
    accountNo: "Account Number",
    swiftCode: "SWIFT Code",
    billplzComingSoon: "Billplz Online FPX & Card Gateway for Portal Phase 2",
    billplzSub:
      "Direct Malaysian online banking (FPX) and card payments via Billplz are engineered into the upcoming Student & Agent Portal.",
    billplzBadge: "Billplz Confirmed",
    consultAdvisor: "Consult Financial Aid Advisor",
    paymentNoticeTitle: "Payment Verification Notice",
    paymentNoticeBody:
      "After completing a bank transfer or JomPAY/IBG remittance, keep your transaction receipt and quote your Full Name and Student / Application ID when emailing",
    localSteps: [
      {
        step: "Step 1",
        title: "Choose Your Programme",
        desc: "Browse 64+ MQA-accredited Foundation, TVET (SKM/DKM), Diploma, Bachelor, Master, or PhD programmes.",
      },
      {
        step: "Step 2",
        title: "Prepare Academic Documents",
        desc: "Prepare MyKad copy (front & back), SPM / STPM / UEC / Diploma transcripts, and completion certificates.",
      },
      {
        step: "Step 3",
        title: "Submit Online Application",
        desc: "Complete the native 3-step application form online or request an eligibility check from our advisors.",
      },
      {
        step: "Step 4",
        title: "Offer Letter & PTPTN Setup",
        desc: "Receive your official Offer Letter, arrange PTPTN / EPF financial aid if required, and complete registration.",
      },
    ],
    intlSteps: [
      "Submit passport copy (minimum 18 months validity), certified academic transcripts, and white-background photo.",
      "Receive Conditional or Official Offer Letter from ALFA International Admissions.",
      "Complete EMGS processing & Visa Approval Letter (VAL) fee settlement.",
      "Obtain Single Entry Visa (SEV) in your home country and coordinate Kuala Lumpur airport arrival.",
    ],
    emgsChecklist: [
      "Passport valid for at least 18 months from intake date.",
      "Certified true copies of academic certificates & transcripts (with certified English translation where applicable).",
      "EMGS Medical Examination form & health screening clearance.",
      "VAL (Visa Approval Letter) approved via EMGS before booking travel.",
      "Students without an English test score may join the PILC English Preparatory Programme.",
    ],
    schemes: [
      {
        key: "ptptn",
        title: "PTPTN Education Loan",
        points: [
          "Malaysian citizens offered a place at IPTS meeting MOHE & MQA entry requirements.",
          "Applicant must not exceed 45 years of age on the date of application.",
          "Programme pursued holds valid MQA accreditation.",
          "Remaining study duration must be at least 1 year at application.",
        ],
      },
      {
        key: "bankRakyat",
        title: "Bank Rakyat Education Financing-i",
        points: [
          "Shariah-compliant education financing covering Diploma, Bachelor, Master, and Doctoral studies.",
          "Flexible repayment tenure supporting full-time students and working adults.",
          "Requires official ALFA University College Offer Letter.",
        ],
      },
      {
        key: "epf",
        title: "EPF / KWSP Account 2 Withdrawal",
        points: [
          "Available for eligible KWSP members funding their own or their children's/spouse's tuition.",
          "Covers MQA-approved Diploma, Bachelor, and Postgraduate programmes.",
          "ALFA Registry issues official confirmation letters for KWSP submission.",
        ],
      },
    ],
  },
  forms: {
    applyBadge: "Native Secure Admissions Form · PDPA 2010",
    applyTitle: "Online Application & Enquiry",
    applySubtitle:
      "Complete this native 3-step admission request. An advisor will guide your document submission and offer letter process.",
    contactTitle: "Contact ALFA University College",
    contactSubtitle:
      "Reach our Subang Jaya campus admissions, general enquiries, or APEL assessment team.",
    step1: "Personal",
    step2: "Programme",
    step3: "Consent",
    fullName: "Full Name (as per IC / Passport)",
    email: "Email Address",
    phone: "Mobile / WhatsApp Number",
    nationality: "Applicant Category",
    citizenLocal: "Malaysian Citizen",
    citizenIntl: "International Student",
    programmeInterest: "Preferred Programme",
    intakeChoice: "Preferred Intake",
    notes: "Academic Background / Questions (Optional)",
    contactMessage: "Your Message / Enquiry",
    pdpaConsent:
      "I consent to ALFA University College processing my personal data for admissions purposes in accordance with the",
    pdpaLinkText: "PDPA 2010 Privacy Notice",
    submitApplication: "Submit Application Request",
    submitEnquiry: "Send Enquiry",
    submitting: "Submitting application",
    nextStep: "Continue",
    prevStep: "Back",
    successTitle: "Request Received Securely",
    successBody:
      "Thank you. Your reference number has been generated and our Subang Jaya admissions team will contact you shortly.",
    callCampus: "Call Campus",
    openMaps: "Open Maps",
    campusHq: "Campus Headquarters",
    telephone: "Telephone",
    officialEmails: "Official Emails",
  },
  footer: {
    tagline: "Inspire. Innovate. Impact — Subang Jaya, Selangor, Malaysia.",
    quickLinks: "Academics",
    admissionsLinks: "Admissions",
    portals: "Ecosystem & Portals",
    legal: "Governance & PDPA",
    pdpaNotice: "PDPA 2010 Privacy Notice",
    rightsReserved: "ALFA University College. All rights reserved.",
  },
};

const ms: Dictionary = {
  nav: {
    programmes: "Program",
    schools: "Fakulti",
    admissions: "Kemasukan",
    about: "Tentang",
    campusSdg: "Kampus & SDG",
    news: "Berita",
    contact: "Hubungi",
    applyNow: "Mohon Kini",
    search: "Cari",
    searchPlaceholder: "Cari program, kod MQA, fakulti",
    malaysianStudents: "Pelajar Malaysia",
    internationalStudents: "Pelajar Antarabangsa",
    financialAid: "Bantuan Kewangan",
    paymentMethods: "Kaedah Pembayaran",
    leadership: "Kepimpinan & Tadbir Urus",
    partners: "Rakan Universiti",
    lifelong: "Dasar Pembelajaran Sepanjang Hayat",
    career: "Kerjaya",
    lifeAtAlfa: "Kehidupan di ALFA",
    pilc: "Pusat Bahasa PILC",
    sdg: "Matlamat Pembangunan Mampan (SDG)",
    enquire: "Pertanyaan",
    menu: "Menu",
    close: "Tutup",
    admissionsQuick: "Kemasukan & Pembiayaan",
    malaysianHint: "SPM, APEL & PTPTN",
    intlHint: "Visa EMGS & PILC",
    exploreSection: "Direktori Akademik & Kampus",
    schoolsAccordion: "Sekolah & Fakulti Khusus",
    allSchoolsLink: "Lihat Semua 8 Sekolah",
    campusGroup: "Kampus, PILC & SDG",
    governanceGroup: "Tadbir Urus, Info & Dasar",
    contactCampus: "Hubungi & Peta",
    searchQuickPlaceholder: "Cari 64 program atau kod MQA",
  },
  hero: {
    badge: "MQA · ISO 9001 · DKU047(B) · Sejak 1999",
    title: "Pendidikan Tinggi Berakreditasi Sejak 1999",
    subtitle:
      "64 program diiktiraf MQA & KPT merentas 8 fakulti khusus di Subang Jaya — laluan akademik jelas dari Asasi hingga PhD untuk pelajar tempatan dan antarabangsa.",
    ctaPrimary: "Mohon Kini",
    ctaSecondary: "Teroka Program",
    searchPlaceholder: "Cari program",
    allLevels: "Semua Tahap",
    findProgramme: "Cari Program",
    campusLabel: "Kampus USJ 1, Subang Jaya",
    campusCaption: "Pintu masuk utama Kampus ALFA University College, USJ 1, Subang Jaya",
    theRecognised: "Impak Times Higher Education",
    trackLocalTab: "Malaysia · SPM / APEL",
    trackLocalDesc: "Pembiayaan PTPTN, Bank Rakyat & KWSP Akaun 2 bagi ambilan Jan, Mei & Sep.",
    trackLocalCta: "Panduan Pelajar Malaysia",
    trackIntlTab: "Antarabangsa · EMGS",
    trackIntlDesc: "Tajaan Pas Pelajar EMGS rasmi & kursus Bahasa Inggeris PILC untuk 40+ negara.",
    trackIntlCta: "Panduan Antarabangsa & EMGS",
    intakeBadge: "Ambilan Dibuka: Jan · Mei · Sep",
  },
  stats: {
    established: "Ditubuhkan di Subang Jaya",
    establishedVal: "1999",
    programmes: "Program Berakreditasi",
    programmesVal: "64",
    schools: "Sekolah & Fakulti Khusus",
    schoolsVal: "8",
    intakes: "Pengambilan Tahunan (Jan, Mei, Sep)",
    intakesVal: "3",
  },
  sections: {
    schoolsTitle: "Lapan Sekolah Khusus",
    schoolsSubtitle:
      "Daripada warisan kukuh Komunikasi Visual kepada Kecerdasan Buatan, Seni Bina, Sains Kesihatan dan Pengajian Siswazah.",
    viewAllSchools: "Semua 8 Sekolah",
    exploreSchool: "Lihat Sekolah",
    coursesCount: "Program",
    pathwaysTitle: "Laluan Peringkat Kelayakan",
    pathwaysSubtitle:
      "Pratonton program mengikut peringkat atau buka katalog interaktif penuh.",
    viewAllProgrammes: "Lihat Semua 64 Program",
    whyAlfaTitle: "Jaminan Kualiti & Akses Global",
    whyAlfaSubtitle:
      "Menggabungkan piawaian akademik MQA, laluan pembelajaran sepanjang hayat APEL dan rakan universiti antarabangsa.",
    whyBullets: [
      "Diploma, ijazah sarjana muda dan pascasiswazah berdaftar KPT & diakreditasi MQA",
      "Pusat Bahasa PILC khusus & sokongan visa pelajar antarabangsa EMGS",
      "Laluan APEL & artikulasi ke universiti di Australia, UK dan New Zealand",
    ],
    localCardDesc:
      "Laluan SPM, STPM, UEC & APEL, pinjaman PTPTN, pembiayaan Bank Rakyat dan panduan KWSP Akaun 2.",
    localCardCta: "Kemasukan Tempatan",
    intlCardDesc:
      "Proses Pas Pelajar EMGS, syarat Bahasa Inggeris (IELTS/MUET/TOEFL), persediaan PILC dan ketibaan.",
    intlCardCta: "Panduan Antarabangsa",
    campusShowcaseTitle: "Kampus Subang Jaya & Studio Pelajar",
    campusShowcaseSub:
      "Studio reka bentuk, makmal keselamatan siber, perpustakaan moden dan ruang kolaborasi pelajar.",
    exploreCampus: "Teroka Kehidupan Kampus",
    partnersTitle: "Rakan Universiti Tempatan & Antarabangsa",
    partnersSubtitle:
      "Laluan artikulasi dan kerjasama akademik di Malaysia, Australia, United Kingdom dan New Zealand.",
    viewAllPartners: "Semua Rakan Universiti",
    sdgTitle: "Matlamat Pembangunan Mampan PBB",
    sdgSubtitle:
      "Impak institusi dalam pembasmian kemiskinan, pendidikan berkualiti, kesaksamaan gender dan kerjasama global.",
    newsTitle: "Berita & Acara Kampus",
    newsSubtitle: "Pencapaian akademik terkini, delegasi antarabangsa dan kejayaan pelajar.",
    viewAllNews: "Semua Berita & Sorotan",
    readyToApply: "Bersedia Memulakan Pengajian di ALFA?",
    readyToApplySub:
      "Hantar permohonan awal anda secara dalam talian atau berhubung terus dengan penasihat kemasukan Subang Jaya.",
  },
  programmes: {
    title: "Program Akademik",
    subtitle:
      "Tapis kesemua 64 program berakreditasi MQA & JPK mengikut peringkat kelayakan, sekolah, mod pengajian atau kata kunci.",
    searchPlaceholder: "Cari nama program, kod KPT atau MQA",
    mobileSearchPlaceholder: "Cari program atau MQA",
    allLevels: "Semua Peringkat",
    allSchools: "Semua Sekolah",
    allModes: "Semua Mod",
    filters: "Penapis",
    applyFilters: "Papar",
    resetFilters: "Set Semula",
    showingCount: "program ditemui",
    noResults: "Tiada program sepadan dengan penapis anda. Cuba kosongkan satu penapis.",
    mqaAccredited: "Kod MQA / JPK",
    kptCode: "Kelulusan KPT",
    duration: "Tempoh",
    studyMode: "Mod Pengajian",
    intakes: "Pengambilan",
    overview: "Ringkasan",
    structure: "Kurikulum",
    researchLabel: "Penyelidikan",
    requirements: "Syarat",
    careers: "Kerjaya",
    localReq: "Pelajar Malaysia",
    intlReq: "Pelajar Antarabangsa",
    tuitionNotice: "Jadual yuran rasmi 2026/2027 akan disahkan semasa sesi khidmat nasihat kemasukan.",
    applyCourse: "Mohon Program Ini",
    askCounselor: "Tanya Kemasukan",
    backToAll: "Semua Program",
    relatedTitle: "Program Lain di Sekolah Ini",
    researchSteps: [
      "Cadangan Penyelidikan & Sorotan Literatur bersama Penyelia Fakulti",
      "Pembentangan Cadangan & Kelulusan Etika (Pusat Pengurusan Penyelidikan)",
      "Penyelidikan Empirik / Kreatif Bebas & Penerbitan Ilmiah",
      "Penyerahan Tesis / Disertasi & Peperiksaan Lisan (Viva Voce)",
    ],
    generalReqFallback:
      "Syarat kemasukan standard KPT / MQA terpakai untuk peringkat kelayakan ini. Hantar transkrip anda untuk semakan kelayakan rasmi.",
  },
  pages: {
    aboutSubtitle:
      "Ditubuhkan pada 3 Jun 1999 di Subang Jaya, Kolej Universiti ALFA menggabungkan amalan industri kreatif dengan tadbir urus akademik yang kukuh.",
    establishedBadge: "Ditubuhkan 1999 · Subang Jaya",
    leadershipSubtitle:
      "Perutusan kepimpinan eksekutif dan Lembaga Gabenor yang menerajui integriti akademik, jaminan kualiti MQA dan pertumbuhan institusi.",
    welcomePrefix: "Perutusan",
    boardTitle: "Lembaga Gabenor",
    lifelongBadge: "APEL & Akses Inklusif",
    visitApel: "Lawati Pusat APEL ALFA",
    careerSubtitle:
      "Sertai pasukan akademik dan pentadbiran profesional kami di Kolej Universiti ALFA, Subang Jaya.",
    lifeSubtitle:
      "Studio reka bentuk, makmal keselamatan siber, hab perpustakaan, dapur kulinari dan ruang pelajar.",
    bookTour: "Tempah Lawatan Kampus",
    pilcBadge: "Hab Persediaan Bahasa Inggeris",
    sdgBadge: "Matlamat Pembangunan Mampan PBB",
    readImpact: "Baca Laporan Impak",
    relatedSdg: "Inisiatif Berkaitan",
    allUpdates: "Semua Kemas kini",
    loadMore: "Muat Lagi",
    remaining: "berbaki",
    aboutSchool: "Tentang Sekolah",
    academicProfile: "Profil Akademik",
  },
  admissions: {
    localBadge: "Laluan Kemasukan Tempatan",
    intlBadge: "Pelajar Global · Laluan Visa EMGS",
    malaysianTitle: "Kemasukan Pelajar Malaysia",
    internationalTitle: "Kemasukan Pelajar Antarabangsa",
    financialTitle: "Bantuan Kewangan & Pinjaman",
    financialSubtitle:
      "Pinjaman pendidikan, pengeluaran Akaun 2 KWSP dan panduan pembiayaan untuk pelajar Malaysia.",
    paymentTitle: "Kaedah Pembayaran Yuran",
    paymentSubtitle:
      "Maklumat pindahan bank Hong Leong Bank rasmi dan integrasi gerbang dalam talian Billplz yang akan datang.",
    englishGuideTitle: "Syarat Kecekapan Bahasa Inggeris (MUET / IELTS / TOEFL)",
    tabSteps: "1. Langkah Permohonan",
    tabEmgs: "2. Visa EMGS & Ketibaan",
    tabEnglish: "3. Panduan Inggeris",
    copyAccount: "Salin No. Akaun",
    copySwift: "Salin Kod SWIFT",
    copied: "Disalin",
    bankHeading: "Akaun Bank Rasmi Universiti",
    beneficiary: "Nama Penerima",
    bankBranch: "Bank & Cawangan",
    accountNo: "Nombor Akaun",
    swiftCode: "Kod SWIFT",
    billplzComingSoon: "Gerbang Pembayaran Billplz (FPX & Kad) bagi Portal Fasa 2",
    billplzSub:
      "Pembayaran perbankan dalam talian Malaysia (FPX) dan kad melalui Billplz disediakan dalam Portal Pelajar & Ejen akan datang.",
    billplzBadge: "Billplz Disahkan",
    consultAdvisor: "Hubungi Penasihat Bantuan Kewangan",
    paymentNoticeTitle: "Notis Pengesahan Pembayaran",
    paymentNoticeBody:
      "Selepas membuat pindahan bank atau IBG/JomPAY, simpan resit transaksi anda dan nyatakan Nama Penuh serta ID Pelajar / Permohonan apabila menghantar e-mel ke",
    localSteps: [
      {
        step: "Langkah 1",
        title: "Pilih Program Anda",
        desc: "Teroka 64+ program Asasi, TVET (SKM/DKM), Diploma, Ijazah Sarjana Muda, Sarjana dan PhD berakreditasi MQA.",
      },
      {
        step: "Langkah 2",
        title: "Sediakan Dokumen Akademik",
        desc: "Sediakan salinan MyKad (depan & belakang), transkrip SPM / STPM / UEC / Diploma dan sijil tamat pengajian.",
      },
      {
        step: "Langkah 3",
        title: "Hantar Permohonan Dalam Talian",
        desc: "Lengkapkan borang permohonan 3 langkah secara dalam talian atau minta semakan kelayakan daripada penasihat kami.",
      },
      {
        step: "Langkah 4",
        title: "Surat Tawaran & Urusan PTPTN",
        desc: "Terima Surat Tawaran rasmi, uruskan pinjaman PTPTN / KWSP jika perlu, dan lengkapkan pendaftaran.",
      },
    ],
    intlSteps: [
      "Hantar salinan pasport (sah minimum 18 bulan), transkrip akademik yang disahkan dan gambar berlatar putih.",
      "Terima Surat Tawaran Bersyarat atau Rasmi daripada Pejabat Kemasukan Antarabangsa ALFA.",
      "Selesaikan bayaran pemprosesan EMGS dan Surat Kelulusan Visa (VAL).",
      "Dapatkan Visa Kemasukan Tunggal (SEV) di negara asal dan selaraskan ketibaan di Kuala Lumpur.",
    ],
    emgsChecklist: [
      "Pasport sah sekurang-kurangnya 18 bulan dari tarikh pengambilan.",
      "Salinan sijil & transkrip akademik yang disahkan benar (bersama terjemahan Bahasa Inggeris rasmi jika perlu).",
      "Borang Pemeriksaan Perubatan EMGS & kelulusan saringan kesihatan.",
      "VAL (Visa Approval Letter) diluluskan melalui EMGS sebelum menempah tiket penerbangan.",
      "Pelajar tanpa skor Bahasa Inggeris boleh menyertai Program Persediaan Bahasa Inggeris PILC.",
    ],
    schemes: [
      {
        key: "ptptn",
        title: "Pinjaman Pendidikan PTPTN",
        points: [
          "Warganegara Malaysia yang menerima tawaran di IPTS serta memenuhi syarat kelayakan KPT & MQA.",
          "Pemohon tidak melebihi umur 45 tahun pada tarikh permohonan.",
          "Program pengajian mempunyai akreditasi MQA yang sah.",
          "Baki tempoh pengajian sekurang-kurangnya 1 tahun semasa memohon.",
        ],
      },
      {
        key: "bankRakyat",
        title: "Pembiayaan Pendidikan-i Bank Rakyat",
        points: [
          "Pembiayaan patuh Syariah untuk peringkat Diploma, Sarjana Muda, Sarjana dan Doktor Falsafah.",
          "Tempoh bayaran balik fleksibel untuk pelajar sepenuh masa dan dewasa bekerja.",
          "Memerlukan Surat Tawaran rasmi Kolej Universiti ALFA.",
        ],
      },
      {
        key: "epf",
        title: "Pengeluaran Akaun 2 KWSP / EPF",
        points: [
          "Terbuka kepada ahli KWSP yang layak bagi membiayai pengajian sendiri, anak atau pasangan.",
          "Merangkumi program Diploma, Ijazah dan Pascasiswazah yang diluluskan MQA.",
          "Pendaftar ALFA mengeluarkan surat pengesahan rasmi untuk permohonan KWSP.",
        ],
      },
    ],
  },
  forms: {
    applyBadge: "Borang Kemasukan Selamat · PDPA 2010",
    applyTitle: "Permohonan & Pertanyaan Dalam Talian",
    applySubtitle:
      "Lengkapkan permohonan 3 langkah ini. Penasihat kami akan membantu proses dokumen dan surat tawaran anda.",
    contactTitle: "Hubungi Kolej Universiti ALFA",
    contactSubtitle:
      "Hubungi pejabat kemasukan kampus Subang Jaya, pertanyaan am atau pasukan penilaian APEL.",
    step1: "Peribadi",
    step2: "Program",
    step3: "Persetujuan",
    fullName: "Nama Penuh (seperti dalam KP / Pasport)",
    email: "Alamat E-mel",
    phone: "Nombor Telefon / WhatsApp",
    nationality: "Kategori Pemohon",
    citizenLocal: "Warganegara Malaysia",
    citizenIntl: "Pelajar Antarabangsa",
    programmeInterest: "Program Pilihan",
    intakeChoice: "Pengambilan Pilihan",
    notes: "Latar Belakang Akademik / Soalan (Pilihan)",
    contactMessage: "Mesej / Pertanyaan Anda",
    pdpaConsent:
      "Saya bersetuju Kolej Universiti ALFA memproses data peribadi saya bagi tujuan kemasukan selaras dengan",
    pdpaLinkText: "Notis Privasi PDPA 2010",
    submitApplication: "Hantar Permohonan",
    submitEnquiry: "Hantar Pertanyaan",
    submitting: "Sedang menghantar permohonan",
    nextStep: "Seterusnya",
    prevStep: "Kembali",
    successTitle: "Permohonan Diterima Dengan Selamat",
    successBody:
      "Terima kasih. Nombor rujukan anda telah dijana dan pasukan kemasukan Subang Jaya akan menghubungi anda tidak lama lagi.",
    callCampus: "Hubungi Kampus",
    openMaps: "Buka Peta",
    campusHq: "Ibu Pejabat Kampus",
    telephone: "Telefon",
    officialEmails: "E-mel Rasmi",
  },
  footer: {
    tagline: "Inspire. Innovate. Impact — Subang Jaya, Selangor, Malaysia.",
    quickLinks: "Akademik",
    admissionsLinks: "Kemasukan",
    portals: "Ekosistem & Portal",
    legal: "Tadbir Urus & PDPA",
    pdpaNotice: "Notis Privasi PDPA 2010",
    rightsReserved: "Kolej Universiti ALFA. Hak cipta terpelihara.",
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return locale === "ms" ? ms : en;
}

const LEVEL_LABELS_MS: Record<string, string> = {
  Foundation: "Asasi",
  Diploma: "Diploma",
  Bachelor: "Sarjana Muda",
  Masters: "Sarjana",
  PhD: "PhD",
  SKM: "SKM",
  DKM: "DKM",
};

export function localizeLevel(level: string, locale: Locale): string {
  if (locale === "ms") return LEVEL_LABELS_MS[level] || level;
  return level;
}

const SDG_TITLES_MS: Record<string, string> = {
  "goal-1-no-poverty": "Matlamat 1: Tiada Kemiskinan",
  "goal-4-quality-education": "Matlamat 4: Pendidikan Berkualiti",
  "goal-5-gender-equality": "Matlamat 5: Kesaksamaan Gender",
  "goal-17-partnerships-for-the-goals": "Matlamat 17: Kerjasama Untuk Matlamat",
};

export function localizeSdgTitle(slug: string, fallback: string, locale: Locale): string {
  if (locale === "ms") return SDG_TITLES_MS[slug] || fallback;
  return fallback;
}
