export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  parentId?: string | null;
  parentName?: string | null;
  displayOrder?: number;
}
