import rawContent from "../../content.json";

export interface NavItem {
  label: string;
  href: string;
}

export interface ActionLink {
  label: string;
  href: string;
}

export interface HeroBadge {
  label: string;
  count: string;
}

export interface AboutHighlight {
  title: string;
  description?: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  image?: string;
  imageAlt?: string;
  description: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  crop: string;
  variety: string;
  category: string;
  image: string;
  imageAlt?: string;
  brochurePage?: number;
  specifications: ProductSpec[];
  remarks?: string;
}

export interface ProductCategoryMeta {
  id: "hybridVegetables" | "opVegetables" | "fieldCrops";
  label: string;
  shortLabel: string;
  brochurePages: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt?: string;
  caption?: string;
}

export interface SiteContent {
  site: {
    name: string;
    shortName: string;
    brandName: string;
    tagline: string;
    promotedBy: string;
    logo: string;
    logoAlt: string;
    favicon: string;
    seo: {
      title: string;
      description: string;
      keywords: string[];
      openGraph: {
        title: string;
        description: string;
        type: string;
      };
    };
  };
  navigation: NavItem[];
  navbar: {
    logoHref: string;
    ctaButton: ActionLink;
    mobileCtaButton: ActionLink;
  };
  home: {
    hero: {
      badge: string;
      brandLabel: string;
      title: string;
      tagline: string;
      description: string;
      primaryButton: ActionLink;
      secondaryButton: ActionLink;
      highlightCard: {
        title: string;
        subtitle: string;
        badges: HeroBadge[];
      };
      images: {
        main: string;
        mainAlt: string;
        floatingLogo: string;
        floatingLogoAlt: string;
      };
      scrollTarget: string;
    };
    about: {
      eyebrow: string;
      title: string;
      subtitle: string;
      promotedByLabel: string;
      promotedByValue: string;
      headquartersLabel: string;
      headquartersAddress: string;
      paragraphs: string[];
      highlights: AboutHighlight[];
      companyHistory: string;
      establishedYear: string;
      missionStatement: string;
      visionStatement: string;
      founderDetails: string;
      certifications: string[];
      achievements: string[];
      image: string;
      imageAlt: string;
      buildingImage: string;
      buildingImageAlt: string;
      button: ActionLink;
    };
    team: {
      eyebrow: string;
      title: string;
      description: string;
      emptyStateNotice: string;
      placeholderCount: number;
      cardActionLabel: string;
      showMoreButton: ActionLink;
      placeholderLabels: {
        name: string;
        designation: string;
        description: string;
        photo: string;
      };
    };
    products: {
      eyebrow: string;
      title: string;
      description: string;
      overviewDescription: string;
      overviewButton: ActionLink;
      overviewCategoryButtonLabel: string;
      searchPlaceholder: string;
      allCategoriesLabel: string;
      allCropsLabel: string;
      viewDetailsLabel: string;
      closeModalLabel: string;
      remarksLabel: string;
      specificationsHeading: string;
      noResultsMessage: string;
    };
    gallery: {
      eyebrow: string;
      title: string;
      description: string;
      previewCount: number;
      viewAllButton: ActionLink;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      form: {
        fullNameLabel: string;
        fullNamePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        phoneLabel: string;
        phonePlaceholder: string;
        subjectLabel: string;
        subjectPlaceholder: string;
        messageLabel: string;
        messagePlaceholder: string;
        submitButtonLabel: string;
        staticNotice: string;
      };
      infoLabels: {
        company: string;
        promotedBy: string;
        address: string;
        phone: string;
        email: string;
        website: string;
      };
      map: {
        title: string;
        subtitle: string;
        embedUrl: string;
        image: string;
      };
    };
  };
  aboutPage: {
    hero: {
      badge: string;
      title: string;
      description: string;
    };
    detailsHeading: string;
    emptyFieldLabel: string;
  };
  teamPage: {
    hero: {
      badge: string;
      title: string;
      description: string;
    };
    detailsHeading: string;
  };
  productsPage: {
    hero: {
      badge: string;
      title: string;
      description: string;
    };
  };
  galleryPage: {
    hero: {
      badge: string;
      title: string;
      description: string;
    };
    emptyStateMessage: string;
  };
  gallery: {
    items: GalleryItem[];
  };
  team: {
    placeholderImage: string;
    members: TeamMember[];
  };
  products: {
    categories: ProductCategoryMeta[];
    hybridVegetables: ProductItem[];
    opVegetables: ProductItem[];
    fieldCrops: ProductItem[];
  };
  contact: {
    company: string;
    promotedBy: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    websiteUrl: string;
    hours: string;
    socials: SocialLink[];
  };
  footer: {
    logo: string;
    logoAlt: string;
    quickLinksTitle: string;
    categoriesTitle: string;
    contactTitle: string;
    socialsTitle: string;
    copyrightText: string;
  };
}

export const content: SiteContent = rawContent as SiteContent;

export function resolveNavHref(href: string, isHome: boolean): string {
  if (!href) return "/";
  if (!isHome && href.startsWith("#")) {
    return `/${href}`;
  }
  return href;
}
