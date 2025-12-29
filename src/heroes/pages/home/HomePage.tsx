import { use, useMemo } from "react"
import { useSearchParams } from "react-router"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroStats } from "@/heroes/componets/HeroStats"
import { HeroGrid } from "@/heroes/componets/HeroGrid"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary"
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero"
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext"


export const HomePage = () => {

    const [searchParams, setSearchParams] = useSearchParams();
    const { favorites, favoriteCount } = use(FavoriteHeroContext);

    const activeTab = searchParams.get('tab') ?? 'all';
    const page = searchParams.get('page') ?? '1';
    const limit = searchParams.get('limit') ?? 6;
    const categpry = searchParams.get('category') ?? 'all';

    console.log(searchParams);

    const validateTabs = useMemo(() => {
        const validTabs = ['all', 'favorites', 'heroes', 'villains'];
        return validTabs.includes(activeTab) ? activeTab : 'all';
    }, [activeTab]);

    // const [activeTab, setActiveTab] = useState<
    //     'all' | 'favorites' | 'heroes' | 'villains'
    // >('all');


    const { data: heroesResponse } = usePaginatedHero(+page, +limit, categpry);


    const { data: summary } = useHeroSummary();


    return (
        <>
            <>
                {/* Header */}
                <CustomJumbotron title="Universo de SuperHeroes" description="Descubre, explora y administra superheroes" />
                {/* Stats Dashboard */}
                <HeroStats />




                {/* Tabs */}
                <Tabs value={validateTabs} className="mb-8">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="all"
                            onClick={() => setSearchParams((prev) => {
                                prev.set('tab', 'all');
                                prev.set('category', 'all');
                                prev.set('page', '1');
                                return prev;
                            })}
                        >
                            All Characters ({summary?.totalHeroes})
                        </TabsTrigger>
                        <TabsTrigger
                            onClick={() => setSearchParams((prev) => {
                                prev.set('tab', 'favorites');
                                return prev;
                            })}
                            value="favorites" className="flex items-center gap-2"
                        >
                            Favorites ({favoriteCount})
                        </TabsTrigger>
                        <TabsTrigger
                            value="heroes"
                            onClick={() => setSearchParams((prev) => {
                                prev.set('tab', 'heroes');
                                prev.set('category', 'hero');
                                prev.set('page', '1');
                                return prev;
                            })}
                        >
                            Heroes ({summary?.heroCount})
                        </TabsTrigger>
                        <TabsTrigger
                            value="villains"
                            onClick={() => setSearchParams((prev) => {
                                prev.set('tab', 'villains');
                                prev.set('category', 'villain');
                                prev.set('page', '1');
                                return prev;
                            })}
                        >
                            Villains ({summary?.villainCount})
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="all">
                        {/* mostrar todos los personajes */}
                        <h1>Todos los personajes</h1>
                        <HeroGrid heroes={heroesResponse?.heroes ?? []} />
                    </TabsContent>
                    <TabsContent value="favorites">
                        {/* mostrar todos los personajes favoritos*/}
                        <HeroGrid heroes={favorites} />
                        <h1>Favoritos</h1>
                    </TabsContent>
                    <TabsContent value="heroes">
                        {/* mostrar todos los heroes */}
                        <h1>Heroes</h1>
                        <HeroGrid heroes={heroesResponse?.heroes ?? []} />

                    </TabsContent>
                    <TabsContent value="villains">
                        {/* mostrar todos los villanos */}
                        <h1>Villanos</h1>
                        <HeroGrid heroes={heroesResponse?.heroes ?? []} />
                    </TabsContent>
                </Tabs>


                {/* Character Grid */}

                {/* Pagination */}
                {
                    validateTabs !== 'favorites' && <CustomPagination totalPages={heroesResponse?.pages ?? 1} />
                }

            </>
        </>
    )
}