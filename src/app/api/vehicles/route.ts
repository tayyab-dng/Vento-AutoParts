import { NextRequest, NextResponse } from 'next/server';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST!;

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const modelId = searchParams.get('modelId');

    if (!modelId) {
        return NextResponse.json({ error: 'Model ID is required' }, { status: 400 });
    }

    // URL: https://auto-parts-catalog.p.rapidapi.com/types/type-id/1/list-vehicles-id/{modelId}/lang-id/4/country-filter-id/63
    const url = `https://auto-parts-catalog.p.rapidapi.com/types/type-id/1/list-vehicles-id/${modelId}/lang-id/4/country-filter-id/63`;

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
        console.error('Error fetching vehicles:', error);
        return NextResponse.json({ error: 'Failed to fetch vehicles' }, { status: 500 });
    }
}
