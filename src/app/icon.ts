export interface Icon {
  id: string;
  name: string;
  iconClass: string;
  category: string;
  style: string;
  license: string;
  downloads: number;
  addedDate: string;
  description: string;
  color: string;
  relatedIcons?: Icon[];
}
