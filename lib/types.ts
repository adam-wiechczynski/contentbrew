export type PlatformContent = {
  post: string;
  brief: string;
};

export type GenerateResponse = {
  strategia?: string;
  instagram: PlatformContent;
  facebook: PlatformContent;
  linkedin: PlatformContent;
};
