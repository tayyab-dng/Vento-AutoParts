'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Info, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const VinSearch = () => {
    const router = useRouter();
    const [vin, setVin] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (vin.length !== 17) {
            setError('VIN must be exactly 17 characters.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch(`/api/vin?vin=${vin}`);
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Failed to decode VIN.');
                return;
            }

            // Check structure based on inspected API response
            const vehicles = data.data?.matchingVehicles?.array;

            if (vehicles && vehicles.length > 0) {
                const vehicleId = vehicles[0].carId;
                router.push(`/catalog/${vehicleId}`);
            } else {
                setError('No vehicle found for this VIN.');
            }
        } catch (err) {
            console.error(err);
            setError('An error occurred while decoding.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-4 text-slate-800">
                <Info className="text-blue-500" size={20} />
                <h3 className="font-semibold text-lg">Search by VIN</h3>
            </div>

            <form onSubmit={handleSearch} className="flex gap-2">
                <input
                    type="text"
                    value={vin}
                    onChange={(e) => {
                        setVin(e.target.value.toUpperCase());
                        setError('');
                    }}
                    placeholder="Enter 17-digit VIN"
                    className="flex-1 border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono uppercase placeholder-slate-400"
                    maxLength={17}
                />
                <button
                    type="submit"
                    disabled={loading || vin.length !== 17}
                    className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin h-5 w-5" /> : <Search className="h-5 w-5" />}
                    Decode
                </button>
            </form>

            {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-lg flex items-center gap-2 text-sm border border-red-100">
                    <AlertCircle size={16} />
                    {error}
                </div>
            )}

        </div>
    );
};

export default VinSearch;
