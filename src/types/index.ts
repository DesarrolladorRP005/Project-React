export interface Product {
  name: string;
  price: string;
  image: string;
  thumbs: string[];
  versions: Version[];
}

export interface Version {
  name: string;
  active: boolean;
}

export interface SimilarGame {
  image: string;
  name: string;
  date: string;
  price: string;
  sale?: boolean;
  discount?: string;
}

export interface PlayMode {
  icon: string;
  name: string;
}
