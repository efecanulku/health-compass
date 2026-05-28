export interface Food {
  id: string;
  name: string;
  emoji: string;
  shortDescription: string;
  benefits: string[];
  nutrients: string[];
  relatedOrganIds: string[];
  warning?: string;
}
