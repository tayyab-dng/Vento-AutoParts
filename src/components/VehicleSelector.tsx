'use client'; // This is a client component

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, Search, Car, Loader2 } from 'lucide-react';
import { Manufacturer, ManufacturersResponse, Model, ModelsResponse, Vehicle, VehiclesResponse } from '@/types';

const VehicleSelector = () => {
    const router = useRouter();
    const [makes, setMakes] = useState<Manufacturer[]>([]);
    const [models, setModels] = useState<Model[]>([]);
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);

    const [selectedMake, setSelectedMake] = useState<string>('');
    const [selectedModel, setSelectedModel] = useState<string>('');
    const [selectedVehicle, setSelectedVehicle] = useState<string>('');

    const [loadingMakes, setLoadingMakes] = useState(false);
    const [loadingModels, setLoadingModels] = useState(false);
    const [loadingVehicles, setLoadingVehicles] = useState(false);

    // Fetch Makes on mount
    useEffect(() => {
        const fetchMakes = async () => {
            setLoadingMakes(true);
            try {
                const res = await fetch('/api/makes');
                const data: ManufacturersResponse = await res.json();
                if (data.manufacturers) {
                    setMakes(data.manufacturers);
                }
            } catch (error) {
                console.error('Failed to fetch makes:', error);
            } finally {
                setLoadingMakes(false);
            }
        };
        fetchMakes();
    }, []);

    // Fetch Models when Make changes
    useEffect(() => {
        if (!selectedMake) {
            setModels([]);
            setSelectedModel('');
            setVehicles([]);
            setSelectedVehicle('');
            return;
        }

        const fetchModels = async () => {
            setLoadingModels(true);
            setModels([]);
            setSelectedModel('');
            setVehicles([]);
            setSelectedVehicle('');
            try {
                const res = await fetch(`/api/models?makeId=${selectedMake}`);
                const data: ModelsResponse = await res.json();
                if (data.models) {
                    setModels(data.models);
                }
            } catch (error) {
                console.error('Failed to fetch models:', error);
            } finally {
                setLoadingModels(false);
            }
        };
        fetchModels();
    }, [selectedMake]);

    // Fetch Vehicles when Model changes
    useEffect(() => {
        if (!selectedModel) {
            setVehicles([]);
            setSelectedVehicle('');
            return;
        }

        const fetchVehicles = async () => {
            setLoadingVehicles(true);
            setVehicles([]);
            setSelectedVehicle('');
            try {
                const res = await fetch(`/api/vehicles?modelId=${selectedModel}`);
                const data: VehiclesResponse = await res.json();
                if (data.modelTypes) {
                    setVehicles(data.modelTypes);
                } else {
                    setVehicles([]);
                }
            } catch (error) {
                console.error('Failed to fetch vehicles:', error);
            } finally {
                setLoadingVehicles(false);
            }
        };
        fetchVehicles();
    }, [selectedModel]);

    const handleMakeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedMake(e.target.value);
    };

    const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedModel(e.target.value);
    };

    const handleVehicleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedVehicle(e.target.value);
    };

    return (
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 -mt-20 relative z-20 max-w-5xl mx-auto border border-slate-100">
            <div className="flex items-center gap-2 mb-6">
                <Car className="text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-800">Select Your Vehicle</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Make Dropdown */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600">1. Select Make</label>
                    <div className="relative">
                        <select
                            className="w-full h-12 pl-4 pr-10 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none text-slate-700 font-medium transition-all hover:bg-slate-100 disabled:opacity-50"
                            value={selectedMake}
                            onChange={handleMakeChange}
                            disabled={loadingMakes}
                        >
                            <option value="">Choose Make...</option>
                            {makes.map((make) => (
                                <option key={make.manufacturerId} value={make.manufacturerId}>
                                    {make.manufacturerName}
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                            {loadingMakes ? <Loader2 className="animate-spin h-5 w-5" /> : <ChevronRight className="rotate-90 h-5 w-5" />}
                        </div>
                    </div>
                </div>

                {/* Model Dropdown */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600">2. Select Model</label>
                    <div className="relative">
                        <select
                            className="w-full h-12 pl-4 pr-10 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none text-slate-700 font-medium transition-all hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            value={selectedModel}
                            onChange={handleModelChange}
                            disabled={!selectedMake || loadingModels}
                        >
                            <option value="">{selectedMake ? 'Choose Model...' : 'Select Make First'}</option>
                            {models.map((model) => (
                                <option key={model.modelId} value={model.modelId}>
                                    {model.modelName} ({model.modelYearFrom.split('-')[0]} - {model.modelYearTo ? model.modelYearTo.split('-')[0] : 'Present'})
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                            {loadingModels ? <Loader2 className="animate-spin h-5 w-5" /> : <ChevronRight className="rotate-90 h-5 w-5" />}
                        </div>
                    </div>
                </div>

                {/* Vehicle Dropdown */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-600">3. Select Engine/Type</label>
                    <div className="relative">
                        <select
                            className="w-full h-12 pl-4 pr-10 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none text-slate-700 font-medium transition-all hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            value={selectedVehicle}
                            onChange={handleVehicleChange}
                            disabled={!selectedModel || loadingVehicles}
                        >
                            <option value="">{selectedModel ? 'Choose Engine...' : 'Select Model First'}</option>
                            {vehicles.map((vehicle, index) => (
                                <option key={`${vehicle.vehicleId}-${index}`} value={vehicle.vehicleId}>
                                    {vehicle.typeEngineName}
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                            {loadingVehicles ? <Loader2 className="animate-spin h-5 w-5" /> : <ChevronRight className="rotate-90 h-5 w-5" />}
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                <div className="flex items-end">
                    <button
                        className="w-full h-12 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        disabled={!selectedMake || !selectedModel || !selectedVehicle}
                        onClick={() => {
                            if (selectedVehicle) {
                                router.push(`/catalog/${selectedVehicle}`);
                            }
                        }}
                    >
                        <Search className="h-5 w-5" />
                        Search Parts
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VehicleSelector;
