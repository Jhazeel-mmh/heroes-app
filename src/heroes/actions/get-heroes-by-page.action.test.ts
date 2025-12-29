import { beforeEach, describe, expect, test } from "vitest";
import { getHeroesByPageAction } from "./get-heroes-by-page.action";
import AxiosMockAdapter from 'axios-mock-adapter';
import { heroApi } from "../api/hero.api";

const BASE_URL = import.meta.env.VITE_API_URL;

describe('getHeroesByPage', () => {
    const heroesApiMock = new AxiosMockAdapter(heroApi);

    beforeEach(() => {
        heroesApiMock.reset();
    });

    test('should return default heroes', async () => {
        heroesApiMock.onGet('api/heroes/').reply(200, {
            total: 10,
            pages: 2,
            heroes: [
                {
                    image: `${BASE_URL}/images/1.jpg`
                },
                {
                    image: `${BASE_URL}/images/2.jpg`
                }
            ],
        });

        const response = await getHeroesByPageAction(1);
        expect(response).toStrictEqual(
            {
                "heroes": [
                    {
                        "image": "http://localhost:3001//images/http://localhost:3001//images/1.jpg",
                    },
                    {
                        "image": "http://localhost:3001//images/http://localhost:3001//images/2.jpg",
                    },
                ],
                "pages": 2,
                "total": 10,
            }
        )
    });

    test('should retun the correct heroes when page is not a number', async () => {
        const responseObject = {
            total: 10, pages: 10, heroes: []
        }

        heroesApiMock.onGet('api/heroes/').reply(200, responseObject);
        heroesApiMock.resetHistory();
        await getHeroesByPageAction('abc' as unknown as number);

        const params = heroesApiMock.history.get[0].params;
        expect(params).toStrictEqual({ limit: 6, offset: 0, category: 'all' });
    });

    test('should call the API with correct params', async () => {
        const responseObject = {
            total: 10, pages: 10, heroes: []
        }

        heroesApiMock.onGet('api/heroes/').reply(200, responseObject);
        heroesApiMock.resetHistory();
        await getHeroesByPageAction(2, 10, 'heroes');

        const params = heroesApiMock.history.get[0].params;
        expect(params).toStrictEqual({ limit: 10, offset: 10, category: 'heroes' });
    });
});