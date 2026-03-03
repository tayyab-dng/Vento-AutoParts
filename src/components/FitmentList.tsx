'use client';

import { useEffect, useState } from 'react';
import { CompatibleCar } from '@/types';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface FitmentListProps {
    articleNo: string;
}

export default function FitmentList({ articleNo }: FitmentListProps) {
    const [cars, setCars] = useState<CompatibleCar[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchFitment() {
            try {
                const res = await fetch(`/api/fitment?articleNo=${articleNo}`);
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                setCars(data.compatibleCars || []);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchFitment();
    }, [articleNo]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-xl border border-slate-200">
                <Loader2 className="animate-spin text-blue-500 mb-2" size={32} />
                <span className="text-slate-500 text-sm">Checking vehicle compatibility...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 flex items-center gap-2">
                <AlertCircle size={20} />
                <span>Could not load fitment data. Please try again later.</span>
            </div>
        );
    }

    if (cars.length === 0) {
        return (
            <div className="bg-slate-50 text-slate-500 p-8 rounded-xl border border-slate-200 text-center">
                No verified vehicle fitment data available for this part.
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="text-xl font-bold text-slate-900">Vehicle Compatibility</h3>
                <span className="text-slate-500 text-sm bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                    Fits {cars.length} Vehicles
                </span>
            </div>

            <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 sticky top-0 z-10">
                        <tr>
                            <th className="px-6 py-3 border-b border-slate-200">Make</th>
                            <th className="px-6 py-3 border-b border-slate-200">Model</th>
                            <th className="px-6 py-3 border-b border-slate-200">Engine / Type</th>
                            <th className="px-6 py-3 border-b border-slate-200 text-right">Years</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {cars.map((car, i) => (
                            <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                                <td className="px-6 py-3 font-bold text-slate-800">{car.manufacturerName}</td>
                                <td className="px-6 py-3 text-slate-700">{car.modelName}</td>
                                <td className="px-6 py-3 text-slate-600 font-mono text-xs">{car.typeEngineName}</td>
                                <td className="px-6 py-3 text-right text-slate-500 tabular-nums">
                                    {car.constructionIntervalStart?.split('-')[0]} - {car.constructionIntervalEnd?.split('-')[0] || 'Present'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="bg-slate-50 p-3 text-center text-xs text-slate-400 border-t border-slate-100">
                Data provided by TecDoc. Always verify with your installer.
            </div>
        </div>
    );
}
