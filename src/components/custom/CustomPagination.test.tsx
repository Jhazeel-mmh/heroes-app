import { describe, expect, test, vi } from "vitest";
import { CustomPagination } from "./CustomPagination";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import type React from "react";
import { type PropsWithChildren } from "react";

const renderWithRouter = (component: React.ReactElement, initialEntries?: string[]) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            {
                component
            }
        </MemoryRouter>
    )
};

vi.mock("../ui/button", () => ({
    Button: ({ children, ...props }: PropsWithChildren) => (
        <button {...props}>{children}</button>
    ),
}));


describe('CustomPagination', () => {
    test('should render component with default values', () => {
        renderWithRouter(<CustomPagination totalPages={5} />);
        expect(screen.getByText("Anteriores")).toBeDefined();
        expect(screen.getByText("Siguientes")).toBeDefined();
        expect(screen.getByText("1")).toBeDefined();
        expect(screen.getByText("2")).toBeDefined();
        expect(screen.getByText("3")).toBeDefined();
        expect(screen.getByText("4")).toBeDefined();
        expect(screen.getByText("5")).toBeDefined();
    })

    test('should disable prev btn when page is 1', () => {
        renderWithRouter(<CustomPagination totalPages={5} />);
        const prevBtn = screen.getByText('Anteriores');

        expect(prevBtn.getAttributeNames()).toContain('disabled');
    });

    test('should disable next btn when were in the last page', () => {
        renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=5']);
        const nextBtn = screen.getByText('Siguientes');
        expect(nextBtn.getAttributeNames()).toContain('disabled');
    });

    test('should disable btn 3 when we are in page 3', () => {
        renderWithRouter(<CustomPagination totalPages={10} />, ['/?page=3']);
        const btn2 = screen.getByText('2');
        const btn3 = screen.getByText('3');
        expect(btn2.getAttribute('variant')).toBe('outline');
        expect(btn3.getAttribute('variant')).toBe('default');
    });

    test('should change page when click on number btn', () => {
        renderWithRouter(<CustomPagination totalPages={10} />, ['/?page=3']);
        const btn2 = screen.getByText('2');
        const btn3 = screen.getByText('3');
        expect(btn2.getAttribute('variant')).toBe('outline');
        expect(btn3.getAttribute('variant')).toBe('default');


        fireEvent.click(btn2);
        expect(btn2.getAttribute('variant')).toBe('default');
        expect(btn3.getAttribute('variant')).toBe('outline');

    });
});