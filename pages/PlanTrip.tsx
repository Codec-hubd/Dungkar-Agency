import React, { useState } from 'react';
import { destinations, activities } from '../data/mockData';
import { Plus, Trash, MapPin, Calendar, DollarSign, ArrowRight } from 'lucide-react';
import { CustomItineraryItem } from '../types';

const PlanTrip: React.FC = () => {
  const [duration, setDuration] = useState(5);
  const [selectedDestinations, setSelectedDestinations] = useState<CustomItineraryItem[]>([]);
  
  // Calculate Totals
  const calculateTotal = () => {
    let total = 0;
    // Base daily fee (Bhutan SDF + Minimum daily package approx)
    total += duration * 250; 
    
    selectedDestinations.forEach(item => {
        const dest = destinations.find(d => d.id === item.destinationId);
        if(dest) total += dest.baseCost;
        
        item.activityIds.forEach(actId => {
            const act = activities.find(a => a.id === actId);
            if(act) total += act.cost;
        });
    });
    return total;
  };

  const addDestination = (destId: string) => {
    if(selectedDestinations.find(d => d.destinationId === destId)) return;
    setSelectedDestinations([...selectedDestinations, { destinationId: destId, activityIds: [] }]);
  };

  const removeDestination = (destId: string) => {
    setSelectedDestinations(selectedDestinations.filter(d => d.destinationId !== destId));
  };

  const toggleActivity = (destId: string, actId: string) => {
    setSelectedDestinations(prev => prev.map(item => {
        if(item.destinationId === destId) {
            const hasActivity = item.activityIds.includes(actId);
            return {
                ...item,
                activityIds: hasActivity 
                    ? item.activityIds.filter(id => id !== actId)
                    : [...item.activityIds, actId]
            };
        }
        return item;
    }));
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">Build Your Dream Itinerary</h1>
            <p className="text-gray-600">Customize your Bhutan experience step-by-step.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left: Builder Controls */}
            <div className="lg:w-2/3 space-y-8">
                
                {/* Step 1: Duration */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold font-serif mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 bg-bhutan-dark text-white rounded-full flex items-center justify-center text-sm">1</span>
                        Trip Duration
                    </h3>
                    <div className="flex items-center gap-4">
                        <input 
                            type="range" 
                            min="3" 
                            max="21" 
                            value={duration} 
                            onChange={(e) => setDuration(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-bhutan-accent"
                        />
                        <span className="font-bold text-xl w-24 text-center border border-gray-200 py-2 rounded-lg">{duration} Days</span>
                    </div>
                </div>

                {/* Step 2: Destinations */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold font-serif mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 bg-bhutan-dark text-white rounded-full flex items-center justify-center text-sm">2</span>
                        Select Destinations
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {destinations.map(dest => {
                            const isSelected = selectedDestinations.find(d => d.destinationId === dest.id);
                            return (
                                <div 
                                    key={dest.id}
                                    onClick={() => isSelected ? removeDestination(dest.id) : addDestination(dest.id)}
                                    className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all relative ${isSelected ? 'border-bhutan-accent ring-2 ring-bhutan-accent/20' : 'border-transparent hover:border-gray-200'}`}
                                >
                                    <img src={dest.image} className="w-full h-32 object-cover" alt={dest.name} />
                                    <div className="p-3 text-center">
                                        <div className="font-bold">{dest.name}</div>
                                        <div className="text-xs text-gray-500">+${dest.baseCost}</div>
                                    </div>
                                    {isSelected && <div className="absolute top-2 right-2 bg-bhutan-accent text-white p-1 rounded-full"><Plus size={12}/></div>}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Step 3: Activities per Destination */}
                {selectedDestinations.length > 0 && (
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold font-serif mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-bhutan-dark text-white rounded-full flex items-center justify-center text-sm">3</span>
                            Add Activities
                        </h3>
                        <div className="space-y-6">
                            {selectedDestinations.map(item => {
                                const dest = destinations.find(d => d.id === item.destinationId);
                                if(!dest) return null;
                                return (
                                    <div key={item.destinationId} className="border-l-4 border-bhutan-orange pl-4">
                                        <h4 className="font-bold text-lg mb-3">In {dest.name}</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {activities.map(act => {
                                                const isActive = item.activityIds.includes(act.id);
                                                return (
                                                    <button
                                                        key={act.id}
                                                        onClick={() => toggleActivity(item.destinationId, act.id)}
                                                        className={`px-3 py-1 rounded-full text-sm border transition-colors ${isActive ? 'bg-bhutan-accent text-white border-bhutan-accent' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300'}`}
                                                    >
                                                        {act.name} (+${act.cost})
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}
            </div>

            {/* Right: Summary Receipt */}
            <div className="lg:w-1/3">
                <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24 border border-gray-100">
                    <h3 className="text-xl font-serif font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Trip Summary</h3>
                    
                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between items-center text-sm">
                            <span className="flex items-center gap-2"><Calendar size={16} className="text-bhutan-orange"/> Duration</span>
                            <span className="font-bold">{duration} Days</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="flex items-center gap-2"><DollarSign size={16} className="text-bhutan-orange"/> Base Fee (SDF incl.)</span>
                            <span>${duration * 250}</span>
                        </div>
                        
                        <div className="space-y-2 pt-2">
                            {selectedDestinations.map(item => {
                                const dest = destinations.find(d => d.id === item.destinationId);
                                if(!dest) return null;
                                return (
                                    <div key={item.destinationId} className="text-sm border-l-2 border-gray-200 pl-3">
                                        <div className="flex justify-between font-medium">
                                            <span>{dest.name}</span>
                                            <span>${dest.baseCost}</span>
                                        </div>
                                        {item.activityIds.map(actId => {
                                            const act = activities.find(a => a.id === actId);
                                            return act ? (
                                                <div key={actId} className="flex justify-between text-xs text-gray-500 mt-1">
                                                    <span>+ {act.name}</span>
                                                    <span>${act.cost}</span>
                                                </div>
                                            ) : null;
                                        })}
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4 mb-6">
                        <div className="flex justify-between items-end">
                            <span className="text-gray-600">Total Estimated Cost</span>
                            <span className="text-3xl font-bold text-bhutan-dark">${calculateTotal()}</span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">*Includes accommodation, transport, guide, and taxes.</p>
                    </div>

                    <button className="w-full py-4 bg-bhutan-dark text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors">
                        Request Quote <ArrowRight size={18} />
                    </button>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default PlanTrip;