import { NextRequest, NextResponse } from 'next/server';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST!;

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const vehicleId = searchParams.get('vehicleId');
    const categoryId = searchParams.get('categoryId');

    if (!vehicleId || !categoryId) {
        return NextResponse.json({ error: 'Vehicle ID and Category ID are required' }, { status: 400 });
    }

    // URL: https://auto-parts-catalog.p.rapidapi.com/articles/list/type-id/1/vehicle-id/{vehicleId}/category-id/{categoryId}/lang-id/4
    const url = `https://auto-parts-catalog.p.rapidapi.com/articles/list/type-id/1/vehicle-id/${vehicleId}/category-id/${categoryId}/lang-id/4`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST,
            },
        });

        if (!response.ok) {
            if (response.status === 404) {
                return NextResponse.json({ articles: [] });
            }
            throw new Error(`RapidAPI error: ${response.statusText}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}
