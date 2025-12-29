import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { FavoriteHeroContext, FavoriteHeroProvider } from "./FavoriteHeroContext";
import { use } from "react";
import type { Hero } from "../interfaces/hero.interface";

const mockHero = {
    id: '2',
    alias: 'Batman'
} as Hero;

const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    clear: vi.fn(),
}

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,

});


const TestComponent = () => {
    const { favoriteCount, favorites, isFavorite, toggleFavorite } = use(FavoriteHeroContext)

    return (
        <div>
            <div data-testid='favorite-count'>
                {favoriteCount}
            </div>
            <div data-testid='favorite-list'>
                {
                    favorites.map(hero => (
                        <div key={hero.id} data-testid={`hero-${hero.id}`}>
                            {hero.alias}
                        </div>
                    ))
                }
            </div>
            <button data-testid="toggle-favorite"
                onClick={() => toggleFavorite(mockHero)}
            >
                Toggle Favorite
            </button>
            <div
                data-testid='is-favorite'
            >
                {isFavorite(mockHero).toString()}
            </div>

        </div>
    )
};

const renderContextTest = () => {

    return render(
        <FavoriteHeroProvider >
            <TestComponent />
        </FavoriteHeroProvider>
    )
};


describe('FavoriteHeroContext', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    test('should initialize with default values', () => {
        renderContextTest();

        expect(screen.getByTestId('favorite-count').textContent).toBe('0')
        expect(screen.getByTestId('favorite-list').children.length).toBe(0)

    });

    test('should add hero to favorites when toggleFavorite is called with new hero', () => {
        renderContextTest();

        const btn = screen.getByTestId('toggle-favorite');

        expect(screen.getByTestId('favorite-count').textContent).toBe('0');
        expect(screen.getByTestId('is-favorite').textContent).toBe('false');
        fireEvent.click(btn);
        expect(screen.getByTestId('favorite-count').textContent).toBe('1');
        expect(screen.getByTestId('is-favorite').textContent).toBe('true');
        expect(screen.getByTestId('hero-2').textContent).toBe('Batman');
        expect(localStorageMock.setItem).toHaveBeenCalled();
        expect(localStorageMock.setItem).toHaveBeenCalledWith('favorites', "[{\"id\":\"2\",\"alias\":\"Batman\"}]");
    });

    test('should remove hero from favorites when toggleFavorite is called', () => {


        localStorageMock.getItem.mockReturnValue(JSON.stringify([mockHero]));



        renderContextTest();
        const btn = screen.getByTestId('toggle-favorite');

        expect(screen.getByTestId('favorite-count').textContent).toBe('1');
        expect(screen.getByTestId('is-favorite').textContent).toBe('true');
        expect(screen.getByTestId('hero-2').textContent).toBe('Batman');

        fireEvent.click(btn);

        expect(screen.getByTestId('favorite-count').textContent).toBe('0');
        expect(screen.getByTestId('is-favorite').textContent).toBe('false');
        expect(screen.queryByTestId('hero-2')).toBeNull();
        expect(localStorage.setItem).toHaveBeenCalled();
        expect(localStorage.setItem).toHaveBeenCalledWith('favorites', '[]');
    });
}); 