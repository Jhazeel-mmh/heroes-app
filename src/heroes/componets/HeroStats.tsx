import { Badge } from "@/components/ui/badge"
import { Heart, Trophy, Users, Zap } from "lucide-react"
import { HeroStatsCard } from "./HeroStatsCard"
import { useHeroSummary } from "../hooks/useHeroSummary"
import { use } from "react"
import { FavoriteHeroContext } from "../context/FavoriteHeroContext"

export const HeroStats = () => {
    const { data: summary } = useHeroSummary();

    const { favoriteCount } = use(FavoriteHeroContext);

    if (!summary) return <h1> Loading...</h1>

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">


            <HeroStatsCard
                title="Total de Personajes"
                icon={<Users className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-2xl font-bold">{summary?.totalHeroes}</div>
                <div className="flex gap-1 mt-2">
                    <Badge variant="secondary" className="text-xs">
                        {summary?.heroCount} Heroes
                    </Badge>
                    <Badge variant="destructive" className="text-xs">
                        {summary?.villainCount} Villains
                    </Badge>
                </div>
            </HeroStatsCard>

            <HeroStatsCard
                title="Favoritos"
                icon={<Heart className="h-4 w-4 text-muted-foreground" />}
            >
                {/* TODO */}
                <div className="text-2xl font-bold text-red-600" data-testid='favorites-count'>{favoriteCount}</div>
                <p className="text-xs text-muted-foreground" data-testid='favorites-percentages'>{((favoriteCount / summary.totalHeroes) * 100).toFixed(2)}% of total</p>
            </HeroStatsCard>

            <HeroStatsCard
                title="Fuerte"
                icon={<Zap className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-lg font-bold">{summary?.strongestHero.alias}</div>
                <p className="text-xs text-muted-foreground">Strength: {summary?.strongestHero.strength}</p>
            </HeroStatsCard>

            <HeroStatsCard
                title="Inteligente"
                icon={<Trophy className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-lg font-bold">{summary?.smartestHero.alias}</div>
                <p className="text-xs text-muted-foreground">Intelligence: {summary?.smartestHero.intelligence}</p>
            </HeroStatsCard>
        </div>
    )
}
