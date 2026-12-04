export type Locale = "en" | "ms";

export type QualificationLevel =
  | "SKM"
  | "DKM"
  | "Foundation"
  | "Diploma"
  | "Bachelor"
  | "Masters"
  | "PhD";

export interface Programme {
  id: number;
  slug: string;
  legacySlug: string;
  title: string;
  level: QualificationLevel;
  deliveryType: "Coursework" | "Research" | "TVET";
  schoolSlug: string;
  schoolName: string;
  courseCode: string;
  kptCode: string;
  mqaCode: string;
  studyMode: string;
  duration: string;
  intakes: string;
  overview: string[];
  modules: string[];
  entryRequirementsLocal: string[];
  entryRequirementsInternational: string[];
  careerProspects: string[];
  tuitionStatus: string;
}

export interface School {
  slug: string;
  name: string;
  shortName: string;
  overview: string[];
  image: string | null;
  programmeCount: number;
}

export interface NewsPost {
  id: number;
  slug: string;
  title: string;
  date: string;
  categories: string[];
  categorySlugs: string[];
  excerpt: string;
  paragraphs: string[];
  image: string | null;
}

export interface LeadershipExecutive {
  id: string;
  name: string;
  role: string;
  image: string | null;
  message: string[];
}

export interface BoardMember {
  name: string;
  role: string;
  image: string | null;
}

export interface PartnerItem {
  name: string;
  logo: string;
}

export interface SdgGoal {
  slug: string;
  code: string;
  color: string;
  title: string;
  paragraphs: string[];
}

export interface SiteContent {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    kptCode: string;
    primaryColor: string;
    primaryDark: string;
    established: string;
    logos: {
      dark: string;
      light: string;
      mark: string;
      theImpact?: string;
      edupreme?: string;
    };
  };
  hero: {
    campusImage: string | null;
    buildingImage: string | null;
    subangCampus?: string | null;
    bachelorStudent?: string | null;
    pilcImage: string | null;
    graduatingImage?: string | null;
    libraryImage?: string | null;
  };
  about: {
    title: string;
    paragraphs: string[];
    buildingImage: string | null;
    subangCampus?: string | null;
  };
  leadership: {
    executives: LeadershipExecutive[];
    board: BoardMember[];
  };
  partners: PartnerItem[];
  lifeAtAlfa: {
    facilities: { name: string; category: string }[];
    gallery: string[];
  };
  pilc: {
    title: string;
    image: string | null;
    paragraphs: string[];
  };
  admissions: {
    malaysian: string[];
    international: string[];
    financial: string[];
    financialImages: {
      ptptn: string | null;
      bankRakyat: string | null;
      epf: string | null;
    };
    payment: {
      beneficiary: string;
      accountNumber: string;
      bankName: string;
      branch: string;
      swiftCode: string;
      billplzNote: string;
    };
  };
  lifelongLearning: string[];
  career: string[];
  sdg: {
    overview: string[];
    goals: SdgGoal[];
  };
  contact: {
    address: string;
    phone: string;
    emails: {
      general: string;
      admissions: string;
      apel: string;
    };
    socials: {
      facebook: string;
      instagram: string;
      tiktok: string;
      youtube: string;
    };
  };
}

export interface RedirectRule {
  source: string;
  destination: string;
}
