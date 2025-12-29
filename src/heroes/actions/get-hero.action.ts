import { heroApi } from "../api/hero.api";
import type { Hero } from "../interfaces/hero.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

export const getHeroAction = async (idSlug: string) => {

    const { data } = await heroApi.get<Hero>(`api/heroes/${idSlug}`);

    return {
        ...data,
        image: `${BASE_URL}/images/${data.image}`,
    }
}