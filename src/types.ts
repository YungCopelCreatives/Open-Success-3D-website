export type SceneMode = 'monolith' | 'portal' | 'network' | 'cyberSphere';
export type VisualTheme = 'hologram' | 'obsidianGold' | 'neonCyan' | 'matrix';
export type CameraPreset = 'front' | 'isometric' | 'top' | 'closeUp';

export interface SceneConfig {
  mode: SceneMode;
  theme: VisualTheme;
  rotationSpeed: number;
  particlesCount: number;
  glowIntensity: number;
  wireframe: boolean;
  autoRotate: boolean;
  audioFeedback: boolean;
}

export interface PillarItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  stats: string;
  accentColor: string;
  targetMode: SceneMode;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: '3D Web' | 'Spatial UI' | 'Creative Tech' | 'Digital Product';
  stats: { label: string; value: string }[];
  tags: string[];
  gradient: string;
  highlights: string[];
}

export interface InquiryFormState {
  name: string;
  email: string;
  serviceType: string;
  budget: string;
  message: string;
}
