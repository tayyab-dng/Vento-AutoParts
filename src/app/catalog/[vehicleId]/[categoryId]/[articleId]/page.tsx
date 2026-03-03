import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ShoppingCart, Info, Truck, ShieldCheck, CheckCircle, Package } from 'lucide-react';
import { Article } from '@/types';
import FitmentList from '@/components/FitmentList';
import AddToCartButton from '@/components/AddToCartButton';

interface PageProps {
    params: Promise<{ vehicleId: string; categoryId: string; articleId: string }>;
}

async function getProductDetails(articleNo: string): Promise<Article | null> {
    const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
    const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST!;

    const url = `https://auto-parts-catalog.p.rapidapi.com/articles/article-number-details/type-id/1/lang-id/4/country-filter-id/63/article-no/${articleNo}`;

    try {
        const res = await fetch(url, {
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST,
            },
            next: { revalidate: 3600 }
        });

        if (!res.ok) throw new Error('Failed to fetch details');

        const data = await res.json();
        const articles = data.articles || [];
        return articles.length > 0 ? articles[0] : null;
    } catch (error) {
        console.error(error);
        return null;
    }
}

// Generate a deterministic pseudo-random price based on articleId
function getPrice(id: number): string {
    const min = 20;
    const max = 150;
    const seed = id % 1000;
    const price = min + (seed / 1000) * (max - min);
    return price.toFixed(2);
}
// Generate dynamic metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { articleId } = await params;
    const product = await getProductDetails(articleId);

    if (!product) {
        return {
            title: 'Product Not Found',
            description: 'The requested auto part could not be found.',
        };
    }

    return {
        title: `${product.articleProductName} - ${product.supplierName} (${product.articleNo})`,
        description: `Buy ${product.supplierName} ${product.articleProductName} (${product.articleNo}). High-quality auto part with fast shipping and warranty. Check compatibility now.`,
    };
}

export default async function ProductDetailsPage({ params }: PageProps) {
    const { vehicleId, categoryId, articleId } = await params;
    const product = await getProductDetails(articleId);

    if (!product) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-800">Product Not Found</h2>
                    <p className="text-slate-500 my-2">Could not load details for SKU: {articleId}</p>
                    <Link href={`/catalog/${vehicleId}/${categoryId}`} className="text-blue-600 hover:underline">
                        Back to Products
                    </Link>
                </div>
            </div>
        );
    }

    const price = getPrice(product.articleId);

    return (
        <div className="min-h-screen bg-slate-50 font-sans">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href={`/catalog/${vehicleId}/${categoryId}`} className="flex items-center text-slate-500 hover:text-blue-600 transition-colors font-medium">
                        <ArrowLeft size={20} className="mr-2" />
                        Back to Products
                    </Link>
                    <div className="text-sm text-slate-400 hidden sm:block">
                        TecDoc ID: <span className="font-mono text-slate-600">{product.articleId}</span>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* Left Column: Image Gallery */}
                        <div className="p-8 lg:p-12 bg-white flex flex-col items-center border-b lg:border-b-0 lg:border-r border-slate-100">
                            <div className="relative w-full aspect-square max-w-lg bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center p-8 mb-6">
                                {product.s3image ? (
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={product.s3image}
                                            alt={product.articleProductName}
                                            fill
                                            className="object-contain mix-blend-multiply"
                                            sizes="(max-width: 1024px) 100vw, 50vw"
                                            priority
                                        />
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center text-slate-300">
                                        <Package size={80} strokeWidth={1} />
                                        <span className="mt-4 font-medium text-slate-400">No Image Available</span>
                                    </div>
                                )}
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-600 shadow-sm border border-slate-200">
                                    {product.supplierName}
                                </div>
                            </div>
                            {/* Thumbnails (Mock) */}
                            <div className="flex gap-4 overflow-x-auto w-full max-w-lg pb-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className={`w-20 h-20 rounded-lg border ${i === 1 ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200'} bg-slate-50 flex-shrink-0 flex items-center justify-center cursor-pointer`}>
                                        {product.s3image ? (
                                            <div className="relative w-12 h-12">
                                                <Image src={product.s3image} alt="Thumbnail" fill className="object-contain mix-blend-multiply" />
                                            </div>
                                        ) : (
                                            <div className="w-8 h-8 bg-slate-200 rounded-full" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column: Details */}
                        <div className="p-8 lg:p-12 flex flex-col">
                            <div className="mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                        <CheckCircle size={12} /> In Stock
                                    </span>
                                    <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                        <ShieldCheck size={12} /> Genuine Part
                                    </span>
                                </div>
                                <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight mb-2">
                                    {product.articleProductName}
                                </h1>
                                <div className="flex items-center justify-between mt-2">
                                    <div className="flex items-center gap-2 text-slate-500 font-mono text-sm">
                                        <span>Ref:</span>
                                        <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-bold">{product.articleNo}</span>
                                    </div>
                                    <div className="flex text-yellow-400 text-sm">
                                        {'★'.repeat(5)} <span className="text-slate-400 ml-1">(24 reviews)</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-end gap-4 mb-8 pb-8 border-b border-slate-100">
                                <div>
                                    <span className="text-sm text-slate-400 font-medium line-through mr-2">${(parseFloat(price) * 1.2).toFixed(2)}</span>
                                    <span className="text-4xl font-bold text-slate-900">${price}</span>
                                </div>
                                <div className="flex-1 flex gap-3 ml-4">
                                    <AddToCartButton article={product} price={price} />
                                </div>
                            </div>

                            {/* Technical Specifications */}
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2 mb-4">
                                    <Info size={20} className="text-blue-500" />
                                    Technical Specifications
                                </h3>

                                <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                                    <table className="w-full text-sm text-left">
                                        <tbody>
                                            {product.allSpecifications && product.allSpecifications.length > 0 ? (
                                                product.allSpecifications.map((spec, index) => (
                                                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                                                        <td className="py-3 px-4 text-slate-500 font-medium border-b border-slate-100 last:border-0 w-1/2">{spec.criteriaName}</td>
                                                        <td className="py-3 px-4 text-slate-900 border-b border-slate-100 last:border-0 font-semibold">{spec.criteriaValue}</td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td className="py-8 text-center text-slate-400 italic" colSpan={2}>
                                                        No specific technical data available for this part.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Benefits Badges */}
                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                        <Truck size={20} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">Fast Shipping</div>
                                        <div className="text-slate-500 text-xs">Delivery in 2-3 days</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 text-sm">2 Year Warranty</div>
                                        <div className="text-slate-500 text-xs">Quality guaranteed</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Sections */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Description */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">Product Description</h3>
                        <div className="prose prose-slate max-w-none text-slate-500">
                            <p className="mb-4">
                                Restore your vehicle's performance with this premium <strong>{product.articleProductName}</strong> from <strong>{product.supplierName}</strong>.
                                Engineered to meet or exceed OEM specifications, this part ensures a perfect fit and reliable operation.
                            </p>
                            <p>
                                Manufactured using high-quality materials, it provides long-lasting durability and resistance to wear.
                                Whether you are performing routine maintenance or a major repair, {product.supplierName} parts are trusted by professionals worldwide.
                            </p>
                            <ul className="mt-4 space-y-2 list-disc list-inside">
                                <li>Direct fit replacement for easy installation.</li>
                                <li>Tested for performance and reliability.</li>
                                <li>Back with a comprehensive manufacturer warranty.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Compatibility Section (Live) */}
                    <div className="lg:col-span-3">
                        <FitmentList articleNo={product.articleNo} />
                    </div>
                </div>

            </main>
        </div>
    );
}
