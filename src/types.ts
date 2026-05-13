export type View = 'sos' | 'support' | 'map' | 'contacts' | 'profile';

export interface Guardian {
  id: string;
  name: string;
  status: 'Watching' | 'Notified' | 'Standby';
  avatar?: string;
  initials?: string;
}

export interface MedicalInfo {
  bloodType: string;
  allergies: string;
  medications: string;
}

export interface UserProfile {
  name: string;
  emergencyTier: string;
  avatar: string;
  medicalInfo: MedicalInfo;
  language: string;
  accessibility: {
    voiceEnabled: boolean;
    highContrast: boolean;
  };
}
