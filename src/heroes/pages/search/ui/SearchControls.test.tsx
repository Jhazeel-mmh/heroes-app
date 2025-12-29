import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { SearchControls } from "./SearchControls";
import { MemoryRouter } from "react-router";

vi.mock("./ui/SearchControls", () => ({
    SearchControls: () => <div data-tesid='search-controls'></div>
}));

if (typeof window.ResizeObserver === "undefined") {
    class ResizeObserver {
        observe() { }
        unobserve() { }
        disconnect() { }
    }
    window.ResizeObserver = ResizeObserver;
}

const renderWithRouter = (initialEntries: string[] = ['/']) => {

    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <SearchControls />
        </MemoryRouter>
    )
}


describe('SearchControls', () => {
    test('should render SearchControls with default values', () => {
        const { container } = renderWithRouter();

        expect(container).toMatchSnapshot();
    })

    test('should set input value when search param is set', () => {
        renderWithRouter(['/?name=Superman']);

        const inpt = screen.getByPlaceholderText("Search heroes, villains, powers, teams...");
        expect(inpt.getAttribute('value')).toBe('Superman');
    })

    test('should change paramas when input change and enter is pressed', () => {
        renderWithRouter(['/?name=Superman']);

        const inpt = screen.getByPlaceholderText("Search heroes, villains, powers, teams...");
        expect(inpt.getAttribute('value')).toBe('Superman');

        fireEvent.change(inpt, { target: { value: 'Batman' } })
        fireEvent.keyDown(inpt, { key: 'Enter' })

        expect(inpt.getAttribute('value')).toBe('Batman');
    })
    test('should change params strength when slider changes', () => {
        renderWithRouter(['/?name=Superman&active-accordion=advanced-filters']);

        const slider = screen.getByRole('slider');
        expect(slider.getAttribute('aria-valuenow')).toBe('0');

        fireEvent.keyDown(slider, { key: 'ArrowRight' });

        expect(slider.getAttribute('aria-valuenow')).toBe('1');
    })


    test('should accordion be open when active accordion param is set', () => {
        renderWithRouter(['/?name=Superman']);

        const accordion = screen.getByTestId('accordion');
        const accordionItem = accordion.querySelector('div');


        expect(accordionItem?.getAttribute('data-state')).toBe('closed')
    })

});

