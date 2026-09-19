"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw, CheckCircle, Clock, MapPin, Bell, Coffee, Wine, AlertTriangle } from 'lucide-react';
import InteractiveFloorPlan from '../../components/InteractiveFloorPlan';
import { getTableArea, type FloorArea } from '../../lib/floorPlan';
import type { Order } from '../../lib/orders';

const POLL_INTERVAL_MS = 3000;

export default function OrderDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [completingId, setCompletingId] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [mapArea, setMapArea] = useState<FloorArea>('indoor');

  // Fetch active orders from the database-backed API
  const fetchOrders = useCallback(async (showLoading = false) => {
    if (showLoading) setLoading(true);
    try {
      const response = await fetch('/api/orders', { cache: 'no-store' });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || `Server responded with ${response.status}`);
      }
      const data: Order[] = await response.json();
      setOrders(data);
      setFetchError(null);
      setLastSyncedAt(new Date());

      // Default to select the first order if none is selected
      if (data.length > 0 && !selectedOrderId) {
        setSelectedOrderId(data[0].id);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setFetchError(err instanceof Error ? err.message : 'Could not reach the order database');
    } finally {
      if (showLoading) setLoading(false);
    }
  }, [selectedOrderId]);

  useEffect(() => {
    fetchOrders(true);
  }, [fetchOrders]);

  // Polling mechanism (paused while the tab is hidden to avoid wasted DB reads)
  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') fetchOrders(false);
    }, POLL_INTERVAL_MS);
    const onVisible = () => {
      if (document.visibilityState === 'visible') fetchOrders(false);
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [autoRefresh, fetchOrders]);

  // Complete an order (kept in the database with status = completed)
  const handleCompleteOrder = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent selection trigger
    setCompletingId(id);
    try {
      const response = await fetch(`/api/orders?id=${id}`, { method: 'PATCH' });
      // 404 means it was already completed elsewhere; drop it from the list either way.
      if (response.ok || response.status === 404) {
        if (selectedOrderId === id) {
          const remaining = orders.filter(o => o.id !== id);
          setSelectedOrderId(remaining.length > 0 ? remaining[0].id : null);
        }
        setOrders(prev => prev.filter(o => o.id !== id));
      } else {
        const body = await response.json().catch(() => null);
        setFetchError(body?.error || 'Could not complete the order. Please try again.');
      }
    } catch (err) {
      console.error('Error completing order:', err);
      setFetchError('Could not complete the order. Please check the connection.');
    } finally {
      setCompletingId(null);
    }
  };

  // Find the selected order's table details
  const selectedOrder = orders.find(o => o.id === selectedOrderId);
  const selectedArea = getTableArea(selectedOrder?.table);

  // Follow the selected order onto the correct plan (indoor / outdoor)
  useEffect(() => {
    if (selectedArea) setMapArea(selectedArea);
  }, [selectedArea, selectedOrderId]);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-amber-950 p-4 sm:p-6 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Navigation / Branding Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 border-2 border-amber-900/10 rounded-2xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-950 text-amber-100 rounded-xl flex items-center justify-center shadow-inner">
              <Wine className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-black text-red-950 tracking-wide">
                Ponentino Bar & Bistro
              </h1>
              <p className="text-xs text-amber-900/50 uppercase tracking-widest font-bold">
                Drink Order Dispatch Dashboard (HKT)
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Auto Refresh Toggle */}
            <label className="flex items-center gap-2 text-xs font-bold text-amber-900/70 select-none cursor-pointer bg-amber-50/50 border border-amber-900/10 px-3 py-1.5 rounded-full hover:bg-amber-100/50 transition-colors">
              <input 
                type="checkbox" 
                checked={autoRefresh} 
                onChange={(e) => setAutoRefresh(e.target.checked)} 
                className="rounded text-amber-800 focus:ring-amber-800 border-amber-300 accent-amber-800"
              />
              <span className="flex items-center gap-1">
                <RefreshCw className={`w-3.5 h-3.5 ${autoRefresh ? 'animate-spin' : ''}`} />
                {autoRefresh ? 'Live Sync Active' : 'Sync Paused'}
              </span>
            </label>

            {lastSyncedAt && !fetchError && (
              <span className="hidden sm:inline text-[10px] font-mono text-amber-900/40" title="Last successful database sync">
                synced {lastSyncedAt.toLocaleTimeString('en-HK', { hour12: false })}
              </span>
            )}

            <button
              onClick={() => fetchOrders(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-amber-800 text-white font-bold text-xs rounded-full hover:bg-amber-900 transition-colors active:scale-95 shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>
        </header>

        {/* Connection / database problem banner */}
        {fetchError && (
          <div role="alert" className="flex items-start gap-3 bg-rose-50 border-2 border-rose-300 text-rose-900 rounded-2xl px-5 py-4 shadow-sm">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-rose-700" />
            <div className="flex-1 text-sm">
              <p className="font-bold">Order sync problem</p>
              <p className="text-rose-800/80 text-xs mt-0.5">
                {fetchError}
                {lastSyncedAt && ` — showing orders as of ${lastSyncedAt.toLocaleTimeString('en-HK', { hour12: false })}.`}
              </p>
            </div>
            <button
              onClick={() => fetchOrders(true)}
              className="shrink-0 px-3 py-1.5 bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold rounded-full transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Dashboard Grid split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Orders List Queue (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            <div className="flex justify-between items-center bg-white border border-amber-900/10 px-5 py-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-800 animate-bounce" />
                <h2 className="font-serif text-lg font-bold text-red-950">Active Incoming Orders</h2>
              </div>
              <span className="bg-red-100 text-red-800 font-mono font-bold text-xs px-2.5 py-1 rounded-full border border-red-200">
                {orders.length} Queue
              </span>
            </div>

            {loading ? (
              <div className="bg-white border-2 border-amber-900/10 rounded-2xl h-96 flex flex-col items-center justify-center gap-3">
                <RefreshCw className="w-8 h-8 text-amber-800 animate-spin" />
                <span className="text-sm font-semibold text-amber-900/60">Fetching orders...</span>
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white border-2 border-amber-900/10 rounded-2xl h-96 flex flex-col items-center justify-center gap-3 text-center px-4">
                <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center border border-amber-200 shadow-inner text-amber-800 mb-2">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-red-950">All Clear!</h3>
                <p className="text-xs text-amber-900/60 max-w-xs">
                  There are no pending drink orders at the moment. New orders placed by guests will appear here in real-time.
                </p>
              </div>
            ) : (
              <div className="space-y-3 overflow-y-auto max-h-[70vh] pr-1">
                {orders.map((order) => {
                  const isSelected = selectedOrderId === order.id;
                  const isCocktail = order.category === 'cocktail';
                  const area = getTableArea(order.table);
                  
                  return (
                    <div
                      key={order.id}
                      onClick={() => setSelectedOrderId(order.id)}
                      className={`relative border-2 rounded-2xl p-4 transition-all duration-300 cursor-pointer flex gap-4 items-center group shadow-sm hover:shadow ${
                        isSelected
                          ? 'bg-amber-100/30 border-amber-700/80 ring-1 ring-amber-700/50'
                          : 'bg-white border-amber-900/10 hover:border-amber-900/20'
                      }`}
                    >
                      {/* Left: Table Number Circle Badge */}
                      <div className={`w-14 h-14 shrink-0 rounded-xl flex flex-col items-center justify-center border transition-all ${
                        isSelected 
                          ? 'bg-amber-800 text-white border-amber-900 shadow-md' 
                          : 'bg-amber-50 text-amber-900 border-amber-900/15 group-hover:bg-amber-100/50'
                      }`}>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-60 leading-none">Table</span>
                        <span className="text-xl font-serif font-black leading-tight">{order.table}</span>
                      </div>

                      {/* Middle: Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h3 className="font-serif text-base font-bold text-red-950 truncate max-w-[180px] sm:max-w-xs" title={order.drinkName}>
                            {order.drinkName}
                          </h3>
                          <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            isCocktail 
                              ? 'bg-red-50 text-red-800 border-red-200/60' 
                              : 'bg-emerald-50 text-emerald-800 border-emerald-200/60'
                          }`}>
                            {isCocktail ? 'Cocktail' : 'Mocktail'}
                          </span>
                          <span className="text-[10px] font-mono font-black text-amber-800">
                            {order.price}
                          </span>
                        </div>

                        {/* Order info details */}
                        <div className="flex items-center gap-x-3 gap-y-1 mt-1 text-xs text-amber-900/50 font-medium flex-wrap font-sans">
                          <span className="flex items-center gap-1 shrink-0">
                            <Clock className="w-3.5 h-3.5 text-amber-800/60" />
                            <span className="font-mono text-amber-900/80">{order.hktTimestamp} HKT</span>
                          </span>
                          <span className="shrink-0 bg-amber-100/50 text-amber-800/80 text-[10px] font-bold font-mono px-2 py-0.5 rounded">
                            MBTI: {order.mbti}
                          </span>
                          <span className={`shrink-0 text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${
                            area === 'outdoor'
                              ? 'bg-sky-50 text-sky-800 border-sky-200/60'
                              : area === 'indoor'
                              ? 'bg-amber-50 text-amber-800 border-amber-200/60'
                              : 'bg-gray-50 text-gray-600 border-gray-200'
                          }`}>
                            {area === 'outdoor' ? 'Outdoor' : area === 'indoor' ? 'Indoor' : 'No table'}
                          </span>
                        </div>
                      </div>

                      {/* Right: Actions */}
                      <div className="shrink-0">
                        <button
                          onClick={(e) => handleCompleteOrder(order.id, e)}
                          disabled={completingId === order.id}
                          className="px-4 py-2 sm:px-5 sm:py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-serif font-bold text-xs rounded-xl shadow-sm hover:shadow transition-all border border-emerald-800 hover:scale-[1.03] active:scale-[0.98] cursor-pointer flex items-center gap-1 disabled:opacity-50"
                          title="Complete and Deliver drink"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          {completingId === order.id ? 'Processing...' : 'Done'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: Visual Map Checker (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div className="bg-white border border-amber-900/10 px-5 py-4 rounded-xl shadow-sm flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-800 animate-pulse" />
              <h2 className="font-serif text-lg font-bold text-red-950">Table Locator Map</h2>
            </div>

            <div className="bg-white border-2 border-amber-900/10 p-5 rounded-2xl shadow-sm flex flex-col items-center justify-center relative">
              <div className="absolute inset-x-0 top-0 h-1 bg-amber-800/30"></div>

              {/* Locator Header */}
              <div className="text-center w-full mb-3 pb-2 border-b border-amber-900/5">
                {selectedOrder ? (
                  <div className="flex justify-center items-center gap-2">
                    <span className="bg-amber-100 text-amber-800 font-mono text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
                      Locating Table {selectedOrder.table}
                    </span>
                    <span className="text-xs text-amber-900/60">
                      for {selectedOrder.drinkName}
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-amber-900/50 font-bold uppercase tracking-wider">
                    Select an order to locate table position
                  </span>
                )}
              </div>

              {/* Indoor / Outdoor plan switch */}
              <div role="tablist" aria-label="Floor plan area" className="mb-3 inline-flex bg-amber-100/60 border border-amber-900/10 rounded-full p-0.5 text-[11px] font-bold tracking-wide">
                {(['indoor', 'outdoor'] as FloorArea[]).map((option) => (
                  <button
                    key={option}
                    role="tab"
                    type="button"
                    aria-selected={mapArea === option}
                    onClick={() => setMapArea(option)}
                    className={`px-3 py-1 rounded-full transition-colors ${
                      mapArea === option ? 'bg-amber-800 text-white shadow-sm' : 'text-amber-900/70 hover:text-amber-950'
                    }`}
                  >
                    {option === 'indoor' ? 'Indoor' : 'Outdoor'}
                  </button>
                ))}
              </div>

              {/* Interactive Vector SVG Numbered Floor Plan */}
              <div className="w-full">
                <InteractiveFloorPlan
                  area={mapArea}
                  selectedTable={selectedOrder && selectedArea === mapArea ? selectedOrder.table : null}
                  onSelectionChange={(tableId) => {
                    if (tableId) {
                      const foundOrder = orders.find(o => o.table === tableId);
                      if (foundOrder) {
                        setSelectedOrderId(foundOrder.id);
                      }
                    }
                  }}
                  isNumbered={true}
                />
              </div>

              {/* Map Info Legend */}
              <div className="mt-4 text-[10px] text-amber-900/40 uppercase tracking-widest font-sans text-center flex items-center gap-1.5 justify-center">
                <Coffee className="w-3.5 h-3.5 text-amber-700/50" />
                <span>Highlighted table indicates guest location</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
