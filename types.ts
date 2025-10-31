export enum MealType {
  Snídaně = 'Snídaně',
  Oběd = 'Oběd',
  Večeře = 'Večeře',
  Dezert = 'Dezert',
  Svačina = 'Svačina',
  Předkrm = 'Předkrm'
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: number; // in minutes
  mealType: MealType;
  ingredients: string[];
  instructions: string[];
  imageUrl: string;
}
