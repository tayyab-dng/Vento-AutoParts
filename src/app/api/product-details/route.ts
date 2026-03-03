import { NextRequest, NextResponse } from 'next/server';

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST!;

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const articleNo = searchParams.get('articleNo'); // Expecting the string (e.g., WBX600)

    if (!articleNo) {
        return NextResponse.json({ error: 'Article Number is required' }, { status: 400 });
    }

    // URL provided by user:
    // https://auto-parts-catalog.p.rapidapi.com/articles/article-number-details/type-id/1/lang-id/4/country-filter-id/63/article-no/{articleId}
    const url = `https://auto-parts-catalog.p.rapidapi.com/articles/article-number-details/type-id/1/lang-id/4/country-filter-id/63/article-no/${articleNo}`;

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
        const articles = data.articles || [];

        // Return the first matching article or null
        const article = articles.length > 0 ? articles[0] : null;

        return NextResponse.json({ article });

    } catch (error) {
        console.error('Error fetching product details:', error);
        return NextResponse.json({ error: 'Failed to fetch product details' }, { status: 500 });
    }
}
