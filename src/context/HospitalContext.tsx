import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_HOSPITAL_CONFIG,
  HospitalConfig,
  HospitalPhotoSlot,
  MedicalServiceItem,
  TeamMemberItem,
} from '../config/hospitalConfig';

const STORAGE_KEY = 'mainframe_hospital_preview_config_v2';

interface HospitalContextValue {
  config: HospitalConfig;
  reviewDrawerOpen: boolean;
  setReviewDrawerOpen: (open: boolean) => void;
  updateOperatingHours: (hours: string, confirmed: boolean) => void;
  updateWhatsappSettings: (enabled: boolean, number: string) => void;
  updateAboutSection: (patch: Partial<HospitalConfig['about']>) => void;
  addService: (service: Omit<MedicalServiceItem, 'id'>) => void;
  updateService: (id: string, patch: Partial<MedicalServiceItem>) => void;
  removeService: (id: string) => void;
  addTeamMember: (member: Omit<TeamMemberItem, 'id'>) => void;
  updateTeamMember: (id: string, patch: Partial<TeamMemberItem>) => void;
  removeTeamMember: (id: string) => void;
  replacePhoto: (key: HospitalPhotoSlot['key'], src: string, isIllustrative?: boolean) => void;
  resetPhoto: (key: HospitalPhotoSlot['key']) => void;
  resetAllPreviewEdits: () => void;
}

const HospitalContext = createContext<HospitalContextValue | null>(null);

function loadStoredConfig(): HospitalConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_HOSPITAL_CONFIG;
    const parsed = JSON.parse(raw) as Partial<HospitalConfig>;
    return {
      ...DEFAULT_HOSPITAL_CONFIG,
      ...parsed,
      about: {
        ...DEFAULT_HOSPITAL_CONFIG.about,
        ...(parsed.about ?? {}),
      },
      photos: {
        ...DEFAULT_HOSPITAL_CONFIG.photos,
        ...(parsed.photos ?? {}),
      },
      services: Array.isArray(parsed.services) ? parsed.services : [],
      team: Array.isArray(parsed.team) ? parsed.team : [],
    };
  } catch {
    return DEFAULT_HOSPITAL_CONFIG;
  }
}

export function HospitalProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<HospitalConfig>(loadStoredConfig);
  const [reviewDrawerOpen, setReviewDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota issues for large inline preview images
    }
  }, [config]);

  const updateOperatingHours = (operatingHours: string, hoursConfirmed: boolean) => {
    setConfig((prev) => ({
      ...prev,
      operatingHours,
      hoursConfirmed,
    }));
  };

  const updateWhatsappSettings = (whatsappEnabled: boolean, whatsappNumber: string) => {
    setConfig((prev) => ({
      ...prev,
      whatsappEnabled,
      whatsappNumber: whatsappNumber.replace(/[^\d]/g, '') || prev.whatsappNumber,
    }));
  };

  const updateAboutSection = (patch: Partial<HospitalConfig['about']>) => {
    setConfig((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        ...patch,
      },
    }));
  };

  const addService = (service: Omit<MedicalServiceItem, 'id'>) => {
    const id = `svc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setConfig((prev) => ({
      ...prev,
      services: [...prev.services, { ...service, id }],
    }));
  };

  const updateService = (id: string, patch: Partial<MedicalServiceItem>) => {
    setConfig((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const removeService = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
  };

  const addTeamMember = (member: Omit<TeamMemberItem, 'id'>) => {
    const id = `team-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setConfig((prev) => ({
      ...prev,
      team: [...prev.team, { ...member, id }],
    }));
  };

  const updateTeamMember = (id: string, patch: Partial<TeamMemberItem>) => {
    setConfig((prev) => ({
      ...prev,
      team: prev.team.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const removeTeamMember = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      team: prev.team.filter((m) => m.id !== id),
    }));
  };

  const replacePhoto = (
    key: HospitalPhotoSlot['key'],
    src: string,
    isIllustrative = false
  ) => {
    setConfig((prev) => ({
      ...prev,
      photos: {
        ...prev.photos,
        [key]: {
          ...prev.photos[key],
          src,
          isIllustrative,
          caption: undefined,
        },
      },
    }));
  };

  const resetPhoto = (key: HospitalPhotoSlot['key']) => {
    setConfig((prev) => ({
      ...prev,
      photos: {
        ...prev.photos,
        [key]: DEFAULT_HOSPITAL_CONFIG.photos[key],
      },
    }));
  };

  const resetAllPreviewEdits = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setConfig(DEFAULT_HOSPITAL_CONFIG);
  };

  return (
    <HospitalContext.Provider
      value={{
        config,
        reviewDrawerOpen,
        setReviewDrawerOpen,
        updateOperatingHours,
        updateWhatsappSettings,
        updateAboutSection,
        addService,
        updateService,
        removeService,
        addTeamMember,
        updateTeamMember,
        removeTeamMember,
        replacePhoto,
        resetPhoto,
        resetAllPreviewEdits,
      }}
    >
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospitalConfig() {
  const ctx = useContext(HospitalContext);
  if (!ctx) {
    throw new Error('useHospitalConfig must be used inside HospitalProvider');
  }
  return ctx;
}
