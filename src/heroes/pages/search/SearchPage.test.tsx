import { FavoriteHeroProvider } from "@/heroes/context/FavoriteHeroContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, test, vi } from "vitest";
import SearchPage from "./SearchPage";
import { searchHeroesAction } from "@/heroes/actions/search-heroes.action";
import type { Hero } from "@/heroes/interfaces/hero.interface";

vi.mock("@/heroes/actions/search-heroes.action");
const mockSearchHeroesAction = vi.mocked(searchHeroesAction);

vi.mock("@/components/custom/CustomJumbotron", () => ({
    CustomJumbotron: () => <div data-testid='custom-j'></div>
}));

vi.mock("@/heroes/componets/HeroGrid", () => ({
    HeroGrid: ({ heroes }: { heroes: Hero[] }) => <div data-testid='hero-grid'>
        {
            heroes.map(h => (<div key={h.id}>{h.name}</div>))
        }
    </div>
}))


const queryClient = new QueryClient()

const renderSearchPage = (initialEntries: string[] = ['/']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <FavoriteHeroProvider>
                <QueryClientProvider client={queryClient}>
                    <SearchPage />
                </QueryClientProvider>
            </FavoriteHeroProvider>
        </MemoryRouter>
    )
};

describe('SearchPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    })

    test('should render SearchPage with default valeus', () => {
        const { container } = renderSearchPage();

        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: undefined,
            strength: "0"
        });
        expect(container).toMatchSnapshot();
    });

    test('should call searh action with name paramaeter', () => {
        const { container } = renderSearchPage(['/search?name=superman']);

        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: "superman",
            strength: "0"
        });
        expect(container).toMatchSnapshot();

    });

    test('should call searh action with strengthpa ramaeter', () => {
        const { container } = renderSearchPage(['/search?strength=5']);

        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: undefined,
            strength: "5"
        });
        expect(container).toMatchSnapshot();

    });

    test('should call searh action with strength and name paramaeter', () => {
        const { container } = renderSearchPage(['/search?name=superman&strength=5']);

        expect(mockSearchHeroesAction).toHaveBeenCalledWith({
            name: "superman",
            strength: "5"
        });
        expect(container).toMatchSnapshot();

    });


    test('should call searh action with strength and name paramaeter', async () => {
        const mockHeores = [
            { id: '1', name: 'Clark Kent' } as unknown as Hero,
            { id: '2', name: 'Bruce Wayne' } as unknown as Hero,
        ];

        mockSearchHeroesAction.mockResolvedValue(mockHeores);

        renderSearchPage();

        await waitFor(() => {
            expect(screen.getByText('Clark Kent')).toBeDefined();
            expect(screen.getByText('Bruce Wayne')).toBeDefined();
        });

    });
});