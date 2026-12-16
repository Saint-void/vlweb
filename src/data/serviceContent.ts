import { SERVICE_CATEGORIES, type ServiceCategoryId } from './services';

export interface ServiceImage {
  id: string;
  src: string;
  alt: string;
}

export interface GallerySection {
  id: string;
  title: string;
  subtitle: string;
  images: ServiceImage[];
}

export interface ServiceDetail {
  name: string;
  slug: string;
  categoryId: ServiceCategoryId;
  categoryName: string;
  description: string;
  images: ServiceImage[];
}

export interface ServiceCategoryDetail {
  id: ServiceCategoryId;
  name: string;
  description: string;
  images: ServiceImage[];
  services: ServiceDetail[];
}

const IMAGE_URLS = {
  facial: new URL('../../assets/image/facial.jpeg', import.meta.url).href,
  facialMachine: new URL('../../assets/image/facial_machine.jpeg', import.meta.url).href,
  facialSteam: new URL('../../assets/image/facial_steam.jpeg', import.meta.url).href,
  facialPeel: new URL('../../assets/image/facial_peal.jpeg', import.meta.url).href,
  laserHairRemoval: new URL('../../assets/image/laser_hair_removal.jpeg', import.meta.url).href,
  laserHairRemoval1: new URL('../../assets/image/laser_hair_removal1.jpeg', import.meta.url).href,
  laserHairRemoval2: new URL('../../assets/image/laser_hair_removal2.jpeg', import.meta.url).href,
  hairLaserRemoval: new URL('../../assets/image/hair_laser_removal.jpeg', import.meta.url).href,
  hairLaserRemoval2: new URL('../../assets/image/hair_laser_removal2.jpeg', import.meta.url).href,
  tattooRemoval: new URL('../../assets/image/tattoo_removal.jpeg', import.meta.url).href,
  tattooRemoval1: new URL('../../assets/image/tattoo_removal1.jpeg', import.meta.url).href,
  tattooRemoval3: new URL('../../assets/image/tattoo_removal3.jpeg', import.meta.url).href,
  pedicure: new URL('../../assets/image/pedicure.jpeg', import.meta.url).href,
  pedicure1: new URL('../../assets/image/pedicure1.jpeg', import.meta.url).href,
  pedicure2: new URL('../../assets/image/pedicure2.jpeg', import.meta.url).href,
  pedicureChair: new URL('../../assets/image/pedicure_chair.jpeg', import.meta.url).href,
  teethWhitening: new URL('../../assets/image/teeth_withening.jpeg', import.meta.url).href,
  teethWhitening1: new URL('../../assets/image/teeth_withening1.jpeg', import.meta.url).href,
  teethWhitening2: new URL('../../assets/image/teeth_withening2.jpeg', import.meta.url).href,
  teethWhitening3: new URL('../../assets/image/teeth_withening3.jpeg', import.meta.url).href,
  fatFreezer: new URL('../../assets/image/fat-freezer.jpeg', import.meta.url).href,
  bodyFreezer: new URL('../../assets/image/belly_freezer.jpeg', import.meta.url).href,
  bodyReducer: new URL('../../assets/image/belly_reducer.jpeg', import.meta.url).href,
  bodyInjectable: new URL('../../assets/image/optimized/belly_injectable.jpeg', import.meta.url).href,
  bodyMassage: new URL('../../assets/image/body_massage.jpeg', import.meta.url).href,
  bodyMassage1: new URL('../../assets/image/body_massage1.jpeg', import.meta.url).href,
  bodyMassage2: new URL('../../assets/image/body_massage2.jpeg', import.meta.url).href,
  massageChair: new URL('../../assets/image/massage_chair.jpeg', import.meta.url).href,
  sauna: new URL('../../assets/image/sauna_bath.jpeg', import.meta.url).href,
  sauna1: new URL('../../assets/image/sauna_bath1.jpeg', import.meta.url).href,
  sauna2: new URL('../../assets/image/sauna_bath2.jpeg', import.meta.url).href,
  bodyRitual: new URL('../../assets/image/bodyritual.jpeg', import.meta.url).href,
  consultationRoom: new URL('../../assets/image/medic_room.jpeg', import.meta.url).href,
  medicalRoom: new URL('../../assets/image/medical.jpeg', import.meta.url).href,
  aiScanner: new URL('../../assets/image/ai_scanner.jpeg', import.meta.url).href,
  aiAnalyser: new URL('../../assets/image/ai_analyser.jpeg', import.meta.url).href,
  aiMachine: new URL('../../assets/image/ai_machine.jpeg', import.meta.url).href,
  reception: new URL('../../assets/image/reception_front.jpeg', import.meta.url).href,
  clinicInterior: new URL('../../assets/image/spa_design.jpeg', import.meta.url).href,
  clinicSign: new URL('../../assets/image/front-banner.jpeg', import.meta.url).href,
  homeSanctuary: new URL('../../assets/image/semi_recep.jpeg', import.meta.url).href,
  homeHero: new URL('../../assets/image/optimized/recep.jpg', import.meta.url).href,
  homeHeroMobile: new URL('../../assets/image/optimized/recep-mobile.jpg', import.meta.url).href,
  logo: new URL('../../assets/image/vllogo-removebg-preview.png', import.meta.url).href,
};

const serviceImage = (id: string, src: string, alt: string): ServiceImage => ({
  id,
  src,
  alt,
});

export const SERVICE_CATEGORY_IMAGES: Record<ServiceCategoryId, ServiceImage[]> = {
  skin: [
    serviceImage('facial', IMAGE_URLS.facial, 'A client receiving a facial treatment'),
    serviceImage('facial-machine', IMAGE_URLS.facialMachine, 'Facial treatment equipment in use'),
    serviceImage('facial-steam', IMAGE_URLS.facialSteam, 'Steam used during a facial appointment'),
    serviceImage('facial-peel', IMAGE_URLS.facialPeel, 'A client receiving a skin treatment'),
  ],
  beauty: [
    serviceImage('laser-hair-removal', IMAGE_URLS.laserHairRemoval, 'Laser hair removal appointment'),
    serviceImage('laser-hair-removal-1', IMAGE_URLS.laserHairRemoval1, 'Laser hair removal equipment'),
    serviceImage('laser-hair-removal-2', IMAGE_URLS.laserHairRemoval2, 'Laser hair removal appointment'),
    serviceImage('hair-laser-removal', IMAGE_URLS.hairLaserRemoval, 'Laser hair removal equipment'),
    serviceImage('hair-laser-removal-2', IMAGE_URLS.hairLaserRemoval2, 'Laser hair removal appointment'),
    serviceImage('pedicure', IMAGE_URLS.pedicure, 'Pedicure appointment in progress'),
    serviceImage('pedicure-1', IMAGE_URLS.pedicure1, 'Pedicure appointment in progress'),
    serviceImage('pedicure-2', IMAGE_URLS.pedicure2, 'Pedicure treatment in progress'),
    serviceImage('pedicure-chair', IMAGE_URLS.pedicureChair, 'Pedicure treatment chair'),
    serviceImage('teeth-whitening', IMAGE_URLS.teethWhitening, 'Client during a teeth whitening appointment'),
    serviceImage('teeth-whitening-1', IMAGE_URLS.teethWhitening1, 'Teeth whitening appointment'),
    serviceImage('teeth-whitening-2', IMAGE_URLS.teethWhitening2, 'Teeth whitening appointment'),
    serviceImage('teeth-whitening-3', IMAGE_URLS.teethWhitening3, 'Teeth whitening appointment'),
    serviceImage('tattoo-removal', IMAGE_URLS.tattooRemoval, 'Tattoo removal equipment'),
    serviceImage('tattoo-removal-1', IMAGE_URLS.tattooRemoval1, 'Tattoo removal equipment'),
    serviceImage('tattoo-removal-3', IMAGE_URLS.tattooRemoval3, 'Tattoo removal appointment'),
  ],
  body: [
    serviceImage('fat-freezer', IMAGE_URLS.fatFreezer, 'Body contouring equipment'),
    serviceImage('body-freezer', IMAGE_URLS.bodyFreezer, 'Body contouring equipment'),
    serviceImage('body-reducer', IMAGE_URLS.bodyReducer, 'Body treatment in progress'),
  ],
  wellness: [
    serviceImage('body-massage', IMAGE_URLS.bodyMassage, 'Massage appointment in progress'),
    serviceImage('body-massage-1', IMAGE_URLS.bodyMassage1, 'A client receiving a body massage'),
    serviceImage('body-massage-2', IMAGE_URLS.bodyMassage2, 'Massage treatment room'),
    serviceImage('sauna', IMAGE_URLS.sauna, 'Infrared sauna at VL Medspa'),
    serviceImage('sauna-1', IMAGE_URLS.sauna1, 'Sauna interior'),
    serviceImage('sauna-2', IMAGE_URLS.sauna2, 'Sauna interior'),
    serviceImage('body-ritual', IMAGE_URLS.bodyRitual, 'Body wellness treatment'),
  ],
  intimate: [
    serviceImage('consultation-room', IMAGE_URLS.consultationRoom, 'Private treatment room'),
    serviceImage('medical-room', IMAGE_URLS.medicalRoom, 'Clinical treatment room'),
  ],
  training: [
    serviceImage('ai-scanner', IMAGE_URLS.aiScanner, 'AI facial scanner used to analyze facial skin'),
    serviceImage('ai-analyser', IMAGE_URLS.aiAnalyser, 'AI system analyzing facial skin'),
    serviceImage('ai-machine', IMAGE_URLS.aiMachine, 'AI facial analysis machine'),
  ],
};

const SERVICE_IMAGES_BY_NAME: Record<string, ServiceImage[]> = {
  Facials: SERVICE_CATEGORY_IMAGES.skin,
  'Laser hair removal': SERVICE_CATEGORY_IMAGES.beauty.filter((image) => image.id.startsWith('laser-')),
  'Tattoo removal': SERVICE_CATEGORY_IMAGES.beauty.filter((image) => image.id.startsWith('tattoo-removal')),
  Pedicure: SERVICE_CATEGORY_IMAGES.beauty.filter((image) => image.id.startsWith('pedicure')),
  'Teeth whitening': SERVICE_CATEGORY_IMAGES.beauty.filter((image) => image.id.startsWith('teeth-whitening')),
  'Fat freezing': SERVICE_CATEGORY_IMAGES.body.filter((image) => image.id.includes('freezer') || image.id === 'body-reducer'),
  'Fat dissolving injection': [
    serviceImage('fat-dissolving-injection', IMAGE_URLS.bodyInjectable, 'Fat dissolving injection appointment'),
    ...SERVICE_CATEGORY_IMAGES.body.filter((image) => image.id === 'body-reducer'),
  ],
  Massage: SERVICE_CATEGORY_IMAGES.wellness.filter((image) => image.id.startsWith('body-massage')),
  'Sauna bath': SERVICE_CATEGORY_IMAGES.wellness.filter((image) => image.id.startsWith('sauna')),
};

const SERVICE_DESCRIPTIONS: Record<string, string> = {
  Facials: 'A skincare appointment focused on the face. Ask the clinic about the facial options available for your needs.',
  'Body exfoliation': 'A body skincare service focused on exfoliation. The clinic can explain the areas, products, and aftercare involved.',
  'Stretchmark removal': 'A service to discuss options for the appearance of stretch marks. Suitability and results vary by person.',
  'Fine lines & wrinkles reduction': 'Aesthetic options for concerns about fine lines and wrinkles. Ask about the approach, suitability, risks, and expected results.',
  'Hyperhidrosis treatment': 'A service for people seeking care for excessive sweating. A clinician can assess your needs and discuss available options.',
  'Skin tag removal': 'A service for removing skin tags, with an assessment to confirm the area is suitable for treatment.',
  'Keloid removal': 'A service to discuss treatment options for keloids. A clinician should assess the area and explain risks and expectations.',
  'Back facials': 'A skincare appointment focused on the back. Ask the clinic about available options and aftercare.',
  'Skin tightening': 'Aesthetic options for concerns about skin firmness. The approach depends on an individual assessment.',
  'PDO threads': 'A PDO thread treatment. A qualified provider can discuss suitability, potential risks, and expected outcomes.',
  Botox: 'A botulinum toxin injectable service. A qualified provider can discuss treatment areas, suitability, risks, and expected results.',
  Waxing: 'A hair-removal service using wax. Ask about suitable areas, skin sensitivities, and aftercare.',
  'Laser hair removal': 'A laser-based hair-removal service. Suitability and the treatment plan depend on individual skin and hair characteristics.',
  'Tattoo removal': 'A service for people considering removal or fading of a tattoo. The clinic can explain available methods and factors that affect results.',
  Manicure: 'A nail-care appointment focused on the hands and fingernails. Ask the clinic what is included when booking.',
  Pedicure: 'A nail-care appointment focused on the feet and toenails. Ask the clinic what is included when booking.',
  'Teeth whitening': 'A cosmetic teeth-whitening service. Confirm dental suitability and the process with a qualified provider before treatment.',
  'Body cavitation': 'A body-sculpting service. Ask the clinic about the equipment and method used, suitability, and potential risks.',
  'Fat freezing': 'A body-contouring service involving controlled cooling. A qualified provider can discuss suitability, limitations, and potential risks.',
  'Fat dissolving injection': 'An injection-based aesthetic service. A qualified provider should explain the product, suitability, risks, and expected results.',
  'Vacuum butt, breast & hips enlargement': 'A vacuum-based body-enhancement service. Ask a qualified provider about the method, evidence, limitations, and risks before deciding.',
  'Dermal fillers for butt & hips enlargement': 'A filler-based body-enhancement service. Discuss the products used, suitability, risks, and expected results with a qualified provider.',
  'PRP butt & hips enlargement': 'A platelet-rich plasma (PRP) body-enhancement service. Ask a qualified provider about the method, evidence, suitability, and risks.',
  Massage: 'A hands-on body-wellness service. Ask about the type of massage, areas covered, and any health considerations.',
  'Sauna bath': 'A heat-based sauna session. Confirm session details and any health considerations with the clinic.',
  'Infusions (whitening, glowing, etc.)': 'An infusion service listed by the clinic. Ask a qualified clinician about the ingredients, evidence, suitability, and risks before treatment.',
  'Vitamin B12 shot': 'A vitamin B12 injection service. A qualified clinician can assess whether it is appropriate and explain potential risks.',
  Vagacials: 'An intimate-area skincare service. Ask the clinic what the appointment includes and discuss suitability and potential irritation.',
  'Inner thigh facials': 'A skincare service focused on the inner thighs. Ask about the method, suitability, and aftercare.',
  'Vagina tightening': 'An intimate service. Ask a qualified clinician to explain the specific method, evidence, expected outcomes, and risks.',
  'Orgasm shot': 'An intimate injection service. Discuss the evidence, suitability, and risks with a qualified clinician; outcomes are not guaranteed.',
  'P-shot (erectile dysfunction treatment)': 'A PRP-based intimate injection service. Ask a qualified clinician about evidence, alternatives, suitability, and potential risks.',
  'AI facial skin scan': 'An AI facial scanner captures and analyzes facial skin to provide the nurse with information about visible skin concerns. The results support the nurse’s assessment and treatment discussion; they do not replace a professional evaluation or provide a diagnosis.',
};

export const FEATURED_SERVICES = [
  'Facials',
  'Laser hair removal',
  'Fat freezing',
  'Massage',
  'Sauna bath',
  'Pedicure',
  'Teeth whitening',
].map((name) => {
  const category = SERVICE_CATEGORIES.find((item) => item.services.includes(name));
  if (!category) {
    throw new Error(`Featured service "${name}" is missing from the service catalog.`);
  }

  const images = SERVICE_IMAGES_BY_NAME[name] ?? SERVICE_CATEGORY_IMAGES[category.id];
  return {
    id: `${category.id}-${nameToServiceSlug(name)}`,
    title: name,
    slug: nameToServiceSlug(name),
    categoryId: category.id,
    image: images[0].src,
  };
});

export const GALLERY_SECTIONS: GallerySection[] = [
  {
    id: 'skin',
    title: 'Facials & Skin Treatments',
    subtitle: 'A look at our facial and skin treatment services.',
    images: SERVICE_CATEGORY_IMAGES.skin,
  },
  {
    id: 'beauty',
    title: 'Hair, Nails & Beauty',
    subtitle: 'Explore images from our beauty and personal care services.',
    images: SERVICE_CATEGORY_IMAGES.beauty,
  },
  {
    id: 'body',
    title: 'Body Treatments',
    subtitle: 'See the spaces and equipment used for our body services.',
    images: SERVICE_CATEGORY_IMAGES.body,
  },
  {
    id: 'wellness',
    title: 'Massage & Wellness',
    subtitle: 'A glimpse of our massage and wellness facilities.',
    images: SERVICE_CATEGORY_IMAGES.wellness,
  },
  {
    id: 'clinic',
    title: 'Our Clinic',
    subtitle: 'Take a look around the VL Medspa environment.',
    images: [
      serviceImage('reception', IMAGE_URLS.reception, 'VL Medspa reception area'),
      serviceImage('clinic-interior', IMAGE_URLS.clinicInterior, 'VL Medspa interior'),
      serviceImage('clinic-sign', IMAGE_URLS.clinicSign, 'VL Medspa exterior sign'),
    ],
  },
];

export const GALLERY_HERO_IMAGE = SERVICE_CATEGORY_IMAGES.skin[0];

export function nameToServiceSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getServiceDetails(slug: string): ServiceDetail | undefined {
  for (const category of SERVICE_CATEGORIES) {
    const name = category.services.find((service) => nameToServiceSlug(service) === slug);
    if (name) {
      return {
        name,
        slug,
        categoryId: category.id,
        categoryName: category.name,
        description: SERVICE_DESCRIPTIONS[name] ?? `Ask our team about ${name.toLowerCase()}, what an appointment involves, and any preparation or aftercare to consider.`,
        images: SERVICE_IMAGES_BY_NAME[name] ?? SERVICE_CATEGORY_IMAGES[category.id],
      };
    }
  }
}

export function getServiceCategoryDetails(id: string): ServiceCategoryDetail | undefined {
  const category = SERVICE_CATEGORIES.find((item) => item.id === id);
  if (!category) return undefined;

  const services = category.services.map((name) => {
    const service = getServiceDetails(nameToServiceSlug(name));
    if (!service) {
      throw new Error(`Service "${name}" is missing from its category.`);
    }
    return service;
  });

  return {
    id: category.id,
    name: category.name,
    description: `Explore the services available in ${category.name.toLowerCase()}. These are general descriptions; confirm the exact approach, suitability, risks, and aftercare directly with the clinic.`,
    images: SERVICE_CATEGORY_IMAGES[category.id],
    services,
  };
}

export const HOME_IMAGE_URLS = {
  hero: IMAGE_URLS.homeHero,
  heroMobile: IMAGE_URLS.homeHeroMobile,
  sanctuary: IMAGE_URLS.homeSanctuary,
  logo: IMAGE_URLS.logo,
};
