export type PreviewType = 'placeholder' | 'video' | 'gif';

export interface RecipeSummary {
  id: string;
  number: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  description: string;
}

export interface Recipe extends RecipeSummary {
  slug: string;
  expression: string;
  language: string;
  preview: { type: PreviewType; src?: string };
  parameters: Array<{ parameter: string; description: string; defaultValue: string; recommendedRange: string }>;
  steps: string[];
  tips: Array<{ title: string; body: string }>;
  relatedRecipeIds: string[];
  previousRecipeId?: string;
  nextRecipeId?: string;
}
