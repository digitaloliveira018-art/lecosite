import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// Garantindo que a exportação seja sempre um array, mesmo em caso de falha no carregamento do JSON
export const PlaceHolderImages: ImagePlaceholder[] = (data as any)?.placeholderImages || [];
