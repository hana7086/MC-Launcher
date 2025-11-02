// types/minecraft.ts
export interface MinecraftVersion {
  id: string;
  name: string;
  type: 'release' | 'snapshot' | 'old_beta' | 'old_alpha';
  releaseTime: string;
}

export interface MinecraftProfile {
  id: string;
  name: string;
  version: string;
  lastPlayed: string;
  gameDirectory: string;
}

export interface LaunchProgress {
  stage: string;
  progress: number;
  message: string;
}