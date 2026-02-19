import { NextRequest, NextResponse } from 'next/server';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST!;

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const vin = searchParams.get('vin');

    if (!vin) {
        return NextResponse.json({ error: 'VIN is required' }, { status: 400 });
    }

    // Validate VIN format roughly (17 chars) although API might handle it.
    if (vin.length !== 17) {
        // Optional: could return 400, but let's pass it to API or just warn.
    }

    // URL: https://auto-parts-catalog.p.rapidapi.com/vin/tecdoc-vin-check/{vin_number}
    const url = `https://auto-parts-catalog.p.rapidapi.com/vin/tecdoc-vin-check/${vin}`;

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST,
            },
        });

        if (!response.ok) {
            // RapidAPI might return 404 for invalid VIN or other errors.
            throw new Error(`RapidAPI error: ${response.statusText}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error decoding VIN:', error);
        return NextResponse.json({ error: 'Failed to decode VIN' }, { status: 500 });
    }
}
