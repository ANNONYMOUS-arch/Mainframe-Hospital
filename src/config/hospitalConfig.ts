export interface MedicalServiceItem {
  id: string;
  title: string;
  description: string;
  availabilityNote: string;
  confirmedByManagement: boolean;
}

export interface TeamMemberItem {
  id: string;
  fullName: string;
  roleTitle: string;
  qualifications: string;
  registrationNote: string;
  confirmedByManagement: boolean;
}

export interface HospitalPhotoSlot {
  key: 'heroReception' | 'corridor' | 'consultation' | 'exterior' | 'team';
  label: string;
  src: string;
  alt: string;
  isIllustrative: boolean;
  caption?: string;
}

export interface HospitalConfig {
  name: string;
  addressLine: string;
  cityPostalCountry: string;
  fullAddress: string;
  telephoneDisplay: string;
  telephoneHref: string;
  googleRating: string;
  googleReviewCount: number;
  operatingHours: string;
  hoursConfirmed: boolean;
  whatsappEnabled: boolean;
  whatsappNumber: string;
  about: {
    carePhilosophy: string;
    carePhilosophyConfirmed: boolean;
    missionStatement: string;
    missionConfirmed: boolean;
    visionStatement: string;
    visionConfirmed: boolean;
    facilitiesNote: string;
    facilitiesConfirmed: boolean;
  };
  services: MedicalServiceItem[];
  team: TeamMemberItem[];
  photos: Record<HospitalPhotoSlot['key'], HospitalPhotoSlot>;
}

export const DEFAULT_HOSPITAL_CONFIG: HospitalConfig = {
  name: 'Mainframe Hospital',
  addressLine: '5/7 Oribanwa Phase 1 Road, off Eputu Town',
  cityPostalCountry: 'Lagos 105101, Nigeria',
  fullAddress: '5/7 Oribanwa Phase 1 Road, off Eputu Town, Lagos 105101, Nigeria',
  telephoneDisplay: '0816 932 3307',
  telephoneHref: 'tel:+2348169323307',
  googleRating: '5.0',
  googleReviewCount: 3,
  operatingHours: 'Open 24 hours',
  hoursConfirmed: false,
  whatsappEnabled: false,
  whatsappNumber: '2348169323307',
  about: {
    carePhilosophy:
      'Management draft placeholder: Mainframe Hospital is committed to accessible, attentive patient care and clear communication for individuals and families in Oribanwa and surrounding Lagos communities. Please replace or confirm this statement with official hospital wording prior to publication.',
    carePhilosophyConfirmed: false,
    missionStatement:
      'Management draft placeholder: Replace with Mainframe Hospital’s official mission statement once approved by leadership.',
    missionConfirmed: false,
    visionStatement:
      'Management draft placeholder: Replace with Mainframe Hospital’s official vision statement once approved by leadership.',
    visionConfirmed: false,
    facilitiesNote:
      'Detailed facility specifications, inpatient capacity, and clinical equipment inventories are awaiting formal management confirmation. Visitors are encouraged to call 0816 932 3307 for current facility enquiries.',
    facilitiesConfirmed: false,
  },
  // Strictly empty by default: no invented medical services, departments, or specialties.
  services: [],
  // Strictly empty by default: no invented clinician names, credentials, or registrations.
  team: [],
  photos: {
    heroReception: {
      key: 'heroReception',
      label: 'Hospital Reception & Lounge',
      src: '/src/assets/images/hero_hospital_reception_1797195832149.jpg',
      alt: 'Illustrative modern hospital reception desk and calm patient waiting lounge',
      isIllustrative: true,
    },
    corridor: {
      key: 'corridor',
      label: 'Clinical Corridor',
      src: '/src/assets/images/hospital_corridor_care_1797195833000.jpg',
      alt: 'Illustrative bright modern hospital corridor with clean architectural finishes',
      isIllustrative: true,
    },
    consultation: {
      key: 'consultation',
      label: 'Patient Consultation Room',
      src: '/src/assets/images/patient_consultation_room_1797195835164.jpg',
      alt: 'Illustrative sunlit patient consultation room with seating and desk',
      isIllustrative: true,
    },
    exterior: {
      key: 'exterior',
      label: 'Hospital Building Exterior',
      src: '/assets/aistudio/Screenshot_2026-12-13_215715_49fabfd0.png',
      alt: 'Mainframe Hospital building exterior at 5/7 Oribanwa Phase 1 Road, off Eputu Town, Lagos',
      isIllustrative: false,
      caption: 'Mainframe Hospital facility exterior — 5/7 Oribanwa Phase 1 Road, off Eputu Town, Lagos.',
    },
    team: {
      key: 'team',
      label: 'Healthcare Personnel',
      src: '/src/assets/images/healthcare_team_portrait_1797195833669.jpg',
      alt: 'Illustrative healthcare professionals walking through a bright clinic corridor',
      isIllustrative: true,
    },
  },
};

export const GOOGLE_MAPS_EXTERNAL_URL =
  'https://www.google.com/maps/search/?api=1&query=Mainframe+Hospital+5%2F7+Oribanwa+Phase+1+Road+off+Eputu+Town+Lagos+105101+Nigeria';
