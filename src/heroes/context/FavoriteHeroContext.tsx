import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import * as z from 'zod'
import type { Hero } from "../interfaces/hero.interface";

interface FavoriteHeroContext {
    // state
    favorites: Hero[];
    favoriteCount: number;

    // methods
    toggleFavorite: (hero: Hero) => void;
    isFavorite: (hero: Hero) => boolean;
}


const HeroSchema = z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    alias: z.string(),
    powers: z.array(z.string()),
    description: z.string(),
    strength: z.number(),
    intelligence: z.number(),
    speed: z.number(),
    durability: z.number(),
    team: z.string(),
    image: z.string(),
    firstAppearance: z.string(),
    status: z.string(),
    category: z.string(),
    universe: z.string(),
});

const FavoritesSchema = z.object({
    favorites: z.array(HeroSchema),
});

// eslint-disable-next-line react-refresh/only-export-components
export const FavoriteHeroContext = createContext<FavoriteHeroContext>({} as FavoriteHeroContext);


const getFavortiesFromLocalStorage = (): Hero[] => {
    const favorite = localStorage.getItem('favorites');
    if (!favorite) return [];
    const favParse = JSON.parse(favorite);

    const isSafe = FavoritesSchema.safeParse(favParse);
    if (isSafe) return favParse;
    return [];
};

export const FavoriteHeroProvider = ({ children }: PropsWithChildren) => {
    const [favorites, setFavorites] = useState<Hero[]>(getFavortiesFromLocalStorage());

    const toggleFavorite = (hero: Hero) => {
        const heroExists = favorites.find(h => h.id === hero.id);
        if (heroExists) {
            setFavorites(favorites.filter(h => h.id !== hero.id));
            return;
        }

        setFavorites([...favorites, hero]);
    }

    const isFavorite = (hero: Hero): boolean => {
        const isInFavorites = favorites.find(h => h.id === hero.id);
        if (isInFavorites) return true;
        return false
    };

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    return (
        <FavoriteHeroContext
            value={{
                favoriteCount: favorites.length,
                favorites: favorites,
                isFavorite: isFavorite,
                toggleFavorite: toggleFavorite,
            }}

        >
            {children}
        </FavoriteHeroContext>
    )
}
