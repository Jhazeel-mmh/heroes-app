import { describe, expect, test, vi } from "vitest";
import { appRouter } from "./app.router";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider, useParams } from "react-router";

vi.mock("@/heroes/pages/home/HomePage", () => ({
    HomePage: () => <div data-testid="home-page"></div>
}));

vi.mock("@/heroes/layouts/HeroesLayout", () => ({
    HeroesLayout: () => <div data-testid="heroes-layout">
        <Outlet />
    </div>
}));

vi.mock("@/heroes/pages/hero/HeroPage", () => ({
    HeroPage: () => {
        const { idSlug = '' } = useParams();

        return (
            <div data-testid="hero-page">HeroPage - {idSlug}</div>
        )
    }
}));

vi.mock("@/heroes/pages/search/SearchPage", () => ({
    default: () => <div data-testid="search-page"></div>
}));

describe('appRouter', () => {
    test('should be configured as expected', () => {
        expect(appRouter.routes).toMatchSnapshot();
    });

    test('should be render homepage as root base', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/']
        });

        render(<RouterProvider router={router} />)
        expect(appRouter.routes).toMatchSnapshot();
        screen.debug();
        expect(screen.getByTestId('heroes-layout')).toBeDefined();
        expect(screen.getByTestId('home-page')).toBeDefined();
    });

    test('should be render heroPage at /heroes/:idSlug path', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/heroes/superman']
        });

        render(<RouterProvider router={router} />);
        expect(appRouter.routes).toMatchSnapshot();
        screen.debug();
        expect(screen.getByTestId('hero-page').innerHTML).toContain('superman');
    });

    test('should render search page at /search path', async () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/search']
        });

        render(<RouterProvider router={router} />);

        expect(await screen.findByTestId("search-page")).toBeDefined();
    });

    test('should redirect to home page for unknown pages', () => {
        const router = createMemoryRouter(appRouter.routes, {
            initialEntries: ['/asd']
        });

        render(<RouterProvider router={router} />);
        expect(screen.getByTestId('home-page')).toBeDefined();
    });
});