export interface CD {
  id: number;
  title: string;
  artist: string;
  description: string;
  place_achieved: string;
  year_achieved: number;
  assets: {
    id: number;
    type: 'FRONT' | 'BACK' | 'SPINE';
    url: string;
  }[];
}