import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/componets/HeroStats";
import { SearchControls } from "./ui/SearchControls";
import { useQuery } from "@tanstack/react-query";
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action";
import { useSearchParams } from "react-router";
import { HeroGrid } from "@/heroes/componets/HeroGrid";

export const SearchPage = () => {

    const [searchParams] = useSearchParams();
    const name = searchParams.get('name') ?? undefined;
    const strength = searchParams.get('strength') ?? '0';
    const { data: heroes = [] } = useQuery({
        queryKey: ['hero-name', { name, strength }],
        queryFn: () => searchHeroesAction({ name, strength }),
        staleTime: 1000 * 60 * 5,
        retry: false,
    });





    return (
        <>
            <CustomJumbotron title="Busqueda de SuperHeroes" description="Descubre, explora y administra superheroes" />
            <HeroStats />
            {/* Flter and search */}
            <SearchControls />
            <HeroGrid heroes={heroes} />


        </>
    )
}


export default SearchPage;
