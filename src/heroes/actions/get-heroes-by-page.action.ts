import { heroApi } from "../api/hero.api";
import type { HeroResponse } from "../interfaces/get-heroes.response";


const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroesByPageAction = async (
    page: number,
    limit: number = 6,
    category: string = 'all',
): Promise<HeroResponse> => {

    if (isNaN(page)) {
        page = 1;
    }

    if (isNaN(limit)) {
        limit = 6;
    }

    console.log({ page })
    const { data } = await heroApi.get<HeroResponse>('api/heroes/', {
        params: {
            limit: limit,
            offset: (page - 1) * limit,
            category: category,
        }
    });

    const heroes = data.heroes.map(hero => ({
        ...hero,
        image: `${BASE_URL}/images/${hero.image}`,
    })
    )

    return {
        ...data,
        heroes: heroes,
    };
};