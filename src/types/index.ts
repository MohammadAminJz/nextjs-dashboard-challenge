export type Option = {
    id: number;
    name: string;
    group?: string;
};

export interface Genre {
    id: number;
    name: string;
    slug: string;
}

export interface Game {
    id: number;
    name: string;
    background_image: string | null;
    released: string | null;
    rating: number;
    genres: Genre[];
}