import { NextRequest, NextResponse } from 'next/server';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST!;

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const makeId = searchParams.get('makeId');

    if (!makeId) {
        return NextResponse.json({ error: 'Make ID is required' }, { status: 400 });
    }

    // Ensure makeId is safe to use in URL path, though basic validation is fine.
    // URL: https://auto-parts-catalog.p.rapidapi.com/models/list/type-id/1/manufacturer-id/{id}/lang-id/4/country-filter-id/63
    const url = `https://auto-parts-catalog.p.rapidapi.com/models/list/type-id/1/manufacturer-id/${makeId}/lang-id/4/country-filter-id/63`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST,
            },
        });

        if (!response.ok) {
            throw new Error(`RapidAPI error: ${response.statusText}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching models:', error);
        return NextResponse.json({ error: 'Failed to fetch models' }, { status: 500 });
    }
}
