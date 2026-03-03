import Link from 'next/link';
import { ArrowLeft, Package, Wrench, ChevronRight } from 'lucide-react';
import { Category } from '@/types';

interface PageProps {
    params: Promise<{ vehicleId: string }>;
}

async function getCategories(vehicleId: string): Promise<Category[]> {
    const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY!;
    const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST!;
    const url = `https://auto-parts-catalog.p.rapidapi.com/category/type-id/1/products-groups-variant-1/${vehicleId}/lang-id/4`;

    try {
        const res = await fetch(url, {
            headers: {
                'x-rapidapi-key': RAPIDAPI_KEY,
                'x-rapidapi-host': RAPIDAPI_HOST,
            },
            next: { revalidate: 3600 }
        });

        if (!res.ok) throw new Error('Failed to fetch categories');

        const data = await res.json();
        // Correctly extract from data.categories based on user feedback
        const categoriesArray = data.categories || [];
        return categoriesArray;
    } catch (error) {
        console.error(error);
        return [];
    }
}

// Helper to group flat categories by top-level category (Level 1)
function groupCategories(flatCategories: Category[]) {
    const groups: Record<number, { id: number; name: string; count: number }> = {};

    flatCategories.forEach(cat => {
        if (cat.categoryId1 && cat.categoryName1) {
            if (!groups[cat.categoryId1]) {
                groups[cat.categoryId1] = {
                    id: cat.categoryId1,
                    name: cat.categoryName1,
                    count: 0
                };
            }
            groups[cat.categoryId1].count += 1;
        }
    });

    return Object.values(groups);
}

export default async function CatalogPage({ params }: PageProps) {
    const { vehicleId } = await params;
    const rawCategories = await getCategories(vehicleId);
    const groupedCategories = groupCategories(rawCategories);

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center text-slate-500 hover:text-blue-600 transition-colors font-medium">
                        <ArrowLeft size={20} className="mr-2" />
                        Back to Garage
                    </Link>
                    <div className="text-sm text-slate-400">
                        Vehicle ID: <span className="font-mono text-slate-600">{vehicleId}</span>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-10 opacity-10">
                            <Wrench size={100} />
                        </div>
                        <h1 className="text-3xl font-bold mb-2">Select a Category</h1>
                        <p className="text-blue-200 text-lg">
                            Browse parts for your vehicle below.
                        </p>
                    </div>

                    <div className="p-8">
                        {groupedCategories.length === 0 ? (
                            <div className="text-center py-20 bg-slate-50 rounded-lg border border-dashed border-slate-300">
                                <Package className="h-10 w-10 text-slate-300 mx-auto mb-4" />
                                <p className="text-slate-500">No categories found for this vehicle.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                {groupedCategories.map((group, index) => (
                                    <Link
                                        key={`${group.id}-${index}`}
                                        href={`/catalog/${vehicleId}/${group.id}`}
                                        className="group bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200 flex flex-col items-center text-center hover:border-blue-300 relative overflow-hidden"
                                    >
                                        <div className="bg-slate-50 p-4 rounded-full mb-4 group-hover:bg-blue-50 transition-colors">
                                            <Package size={32} className="text-slate-400 group-hover:text-blue-600" />
                                        </div>
                                        <h3 className="font-semibold text-slate-800 mb-1 group-hover:text-blue-700 transition-colors">
                                            {group.name}
                                        </h3>
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity -mr-4 group-hover:mr-0">
                                            <ChevronRight className="text-blue-400" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
