import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// Garantindo que a exportação seja segura mesmo se o JSON estiver vazio ou malformado
export const PlaceHolderImages: ImagePlaceholder[] = data?.placeholderImages || [];
