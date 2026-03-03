import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ShoppingCart, PackageX } from 'lucide-react';
import { Article } from '@/types';

interface PageProps {
    params: Promise<{ vehicleId: string; categoryId: string }>;
}

async function getProducts(vehicleId: string, categoryId: string): Promise<Article[]> {
    const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
    const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST!;

    // Internal API Route
    // In server components, we can call the external API directly to avoid full URL requirement of fetch in server components if we don't have absolute URL
    // But let's use the internal API convention if possible, or just duplicate the fetch logic safely.
    // Actually, calling our own API route from a Server Component requires an absolute URL.
    // It is often better to just call the external API directly here in the Server Component 
    // to avoid the "absolute URL" issue and extra hop. 
    // Let's use the direct external API call pattern like in CatalogPage.

    const url = `https://auto-parts-catalog.p.rapidapi.com/articles/list/type-id/1/vehicle-id/${vehicleId}/category-id/${categoryId}/lang-id/4`;

    try {
        const res = await fetch(url, {
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST,
            },
            next: { revalidate: 3600 }
        });

        if (!res.ok) {
            console.error(`API returned status: ${res.status}`);
            return [];
        }

        const data = await res.json();
        return data.articles || [];
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

export default async function ProductsPage({ params }: PageProps) {
    const { vehicleId, categoryId } = await params;
    const products = await getProducts(vehicleId, categoryId);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href={`/catalog/${vehicleId}`} className="flex items-center text-slate-500 hover:text-blue-600 transition-colors font-medium">
                        <ArrowLeft size={20} className="mr-2" />
                        Back to Categories
                    </Link>
                    <div className="text-sm text-slate-400">
                        Vehicle ID: <span className="font-mono text-slate-600">{vehicleId}</span>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Products</h1>
                    <p className="text-slate-500 mt-1">Found {products.length} parts for this category.</p>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
                        <PackageX className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-slate-900">No products found</h3>
                        <p className="text-slate-500 max-w-sm mx-auto mt-2">
                            We couldn't find any parts in this category for your vehicle. Please try checking another category or contact support.
                        </p>
                        <Link
                            href={`/catalog/${vehicleId}`}
                            className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Categories
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <Link
                                key={product.articleId}
                                href={`/catalog/${vehicleId}/${categoryId}/${product.articleNo}`}
                                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col group cursor-pointer"
                            >
                                {/* Image Area */}
                                <div className="aspect-[4/3] bg-white p-6 relative flex items-center justify-center border-b border-slate-100">
                                    {product.s3image ? (
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={product.s3image}
                                                alt={product.articleProductName}
                                                fill
                                                className="object-contain group-hover:scale-105 transition-transform duration-300"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />
                                        </div>
                                    ) : (
                                        <div className="text-slate-300 flex flex-col items-center">
                                            <ShoppingCart size={48} strokeWidth={1} />
                                            <span className="text-xs mt-2">No Image</span>
                                        </div>
                                    )}

                                    {/* Brand Badge */}
                                    <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                                        {product.supplierName}
                                    </div>
                                </div>

                                {/* Content Area */}
                                <div className="p-5 flex-1 flex flex-col">
                                    <div className="text-sm text-slate-500 font-mono mb-1">{product.articleNo}</div>
                                    <h3 className="font-semibold text-slate-800 text-lg leading-tight mb-2 line-clamp-2" title={product.articleProductName}>
                                        {product.articleProductName}
                                    </h3>

                                    <div className="mt-auto pt-4 flex items-center justify-between">
                                        <span className="text-xs text-slate-400">ID: {product.articleId}</span>
                                        <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors">
                                            <ShoppingCart size={18} />
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
