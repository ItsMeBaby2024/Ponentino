"use client";

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Drink } from '../types';
import { drinks } from '../data/drinks';
import { flavourProfiles } from '../data/flavour';
import { drinksTranslations } from '../data/drinksTranslations';
import FlavourSpider from './FlavourSpider';
import { ArrowLeft, X, Wine, Utensils } from 'lucide-react';

const TasteMapScene = dynamic(() => import('./TasteMapScene'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[62vh] min-h-[380px] rounded-3xl border border-amber-900/15 bg-gradient-to-b from-[#FDFBF7] to-amber-50/60 flex items-center justify-center">
      <div className="text-amber-800/60 text-sm font-serif animate-pulse">Loading flavour galaxy…</div>
    </div>
  ),
});

interface TasteMap3DProps {
  onBack: () => void;
  onOrder: (drink: Drink) => void;
  language: 'en' | 'zh';
}

const cleanIngredient = (ing: string) => ing.replace(/\s*\d+(\.\d+)?\s*ml/gi, '').trim();

const FILTERS: { id: string; en: string; zh: string; test: (d: Drink) => boolean }[] = [
  { id: 'cocktail', en: 'Cocktails', zh: '雞尾酒', test: (d) => d.category === 'cocktail' },
  { id: 'mocktail', en: 'Mocktails', zh: '無醇', test: (d) => d.category === 'mocktail' },
  {
    id: 'lessSweet',
    en: 'Less sweet',
    zh: '低甜',
    test: (d) => {
      const f = flavourProfiles[d.name];
      return f ? f.sweet <= f.sour : false;
    },
  },
  {
    id: 'refreshing',
    en: 'Refreshing',
    zh: '清爽',
    test: (d) => {
      const f = flavourProfiles[d.name];
      return f ? f.refreshing > f.complex : false;
    },
  },
  { id: 'gin',    en: 'Gin',    zh: '金酒',   test: (d) => d.ingredients.some((i) => /\bgin\b/i.test(i)) },
  { id: 'vodka',  en: 'Vodka',  zh: '伏特加', test: (d) => d.ingredients.some((i) => /\bvodka\b/i.test(i)) },
  { id: 'whisky', en: 'Whisky', zh: '威士忌', test: (d) => d.ingredients.some((i) => /\bwhisky\b/i.test(i)) },
  { id: 'rum',    en: 'Rum',    zh: '蘭姆酒', test: (d) => d.ingredients.some((i) => /\brum\b/i.test(i)) },
];

export default function TasteMap3D({ onBack, onOrder, language }: TasteMap3DProps) {
  const isZh = language === 'zh';
  const [selected, setSelected] = useState<Drink | null>(null);
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());

  const matchSet = React.useMemo(() => {
    if (activeFilters.size === 0) return null;
    const active = FILTERS.filter((f) => activeFilters.has(f.id));
    return new Set(drinks.filter((d) => active.every((f) => f.test(d))).map((d) => d.name));
  }, [activeFilters]);

  const toggleFilter = (id: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selTranslation = selected && isZh ? drinksTranslations[selected.translationKey ?? selected.mbti] : null;
  const selName = selTranslation ? selTranslation.nameZh : selected?.name;
  const selIntro = selTranslation ? selTranslation.introZh : selected?.intro;
  const selTaste = selTranslation ? selTranslation.tasteProfileZh : selected?.tasteProfile;
  const selPairing = selTranslation ? selTranslation.pairingZh : selected?.pairing;
  const selIngredients = selTranslation ? selTranslation.ingredientsZh : selected?.ingredients;
  const selFlavour = selected ? flavourProfiles[selected.name] : null;

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-2 px-1">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {isZh ? '返回' : 'Back'}
        </button>
        <div className="text-center">
          <h2 className="font-serif text-xl font-bold text-red-950">
            {isZh ? '風味星圖' : 'Flavour Galaxy'}
          </h2>
          <p className="text-[10px] text-amber-800/60 font-sans">
            {isZh ? '拖曳旋轉 · 點擊飲品查看風味' : 'Drag to orbit · Click a drink'}
          </p>
        </div>
        <div className="w-12" />
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-3 px-1">
        {FILTERS.map((f) => {
          const active = activeFilters.has(f.id);
          return (
            <button
              key={f.id}
              onClick={() => toggleFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide border transition-all duration-200 active:scale-95 ${
                active
                  ? 'bg-amber-800 text-white border-amber-900 shadow-sm'
                  : 'bg-white/70 text-amber-900 border-amber-900/20 hover:border-amber-800/40 hover:bg-amber-50'
              }`}
            >
              {isZh ? f.zh : f.en}
            </button>
          );
        })}
        {matchSet !== null && (
          <span className="text-[10px] font-sans text-amber-800/60 ml-1">
            {matchSet.size}/{drinks.length}
          </span>
        )}
      </div>

      {/* 3D scene */}
      <div className="relative w-full h-[62vh] min-h-[380px] rounded-3xl border border-amber-900/15 bg-gradient-to-b from-[#F6EFE0] to-[#EAE0C8] overflow-hidden">
        <TasteMapScene
          selectedName={selected?.name ?? null}
          onSelect={setSelected}
          isZh={isZh}
          matchSet={matchSet}
        />
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-5 mt-3 text-[10px] font-sans text-amber-900/70">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#C2703D] inline-block" />
          {isZh ? '雞尾酒' : 'Cocktail'}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#5E8C7B] inline-block" />
          {isZh ? '無醇特調' : 'Mocktail'}
        </span>
        <span className="text-amber-800/40">• ABV 高度</span>
      </div>

      {/* Drink detail popup */}
      {selected && selFlavour && (
        <div className="fixed inset-0 bg-red-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#FDFBF7] w-full max-w-sm rounded-3xl shadow-xl border-2 border-amber-900/10 overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-amber-900/5 flex justify-between items-start">
              <div>
                <h3 className="font-serif font-extrabold text-red-950 text-xl leading-tight">{selName}</h3>
                <p className="text-[10px] font-sans text-amber-800/60 font-semibold tracking-wider uppercase mt-1">
                  {selected.category === 'cocktail' ? (isZh ? '雞尾酒' : 'Cocktail') : (isZh ? '無醇特調' : 'Mocktail')}
                  {' • '}ABV {selected.abv}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-full hover:bg-amber-50 text-amber-900/70 transition-all"
                aria-label={isZh ? '關閉' : 'Close'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Spider chart */}
              <div className="flex justify-center">
                <FlavourSpider flavour={selFlavour} language={language} size={210} />
              </div>

              {/* Taste profile */}
              <p className="text-xs italic text-amber-800/90 text-center font-serif">
                &ldquo;{selTaste}&rdquo;
              </p>

              {/* Ingredients */}
              <div>
                <h4 className="font-serif font-bold text-red-950 text-sm mb-2 flex items-center gap-1.5">
                  <Wine className="w-4 h-4 text-amber-800" />
                  {isZh ? '配方原料' : 'Recipe'}
                </h4>
                <ul className="text-xs text-amber-900/90 space-y-1.5 pl-4 list-disc marker:text-amber-800/50">
                  {selIngredients?.map((ing, i) => (
                    <li key={i}>{cleanIngredient(ing)}</li>
                  ))}
                </ul>
              </div>

              {/* Pairings */}
              {selPairing && selPairing.length > 0 && (
                <div>
                  <h4 className="font-serif font-bold text-red-950 text-sm mb-2 flex items-center gap-1.5">
                    <Utensils className="w-4 h-4 text-amber-800" />
                    {isZh ? '推薦配餐' : 'Pairings'}
                  </h4>
                  <p className="text-xs text-amber-900/80">{selPairing.join(' · ')}</p>
                </div>
              )}

              {selIntro && (
                <p className="text-[11px] text-amber-900/60 leading-relaxed border-t border-amber-900/10 pt-3">
                  {selIntro}
                </p>
              )}
            </div>

            <div className="bg-amber-50/40 border-t border-amber-900/5 p-4">
              <button
                onClick={() => {
                  setSelected(null);
                  onOrder(selected);
                }}
                className="w-full py-3.5 px-6 bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-900 text-white font-serif text-sm font-bold rounded-xl shadow-md transition-all border border-amber-900 active:scale-[0.99]"
              >
                {isZh ? `下單 ${selName} ($${selected.category === 'cocktail' ? '98+' : '78+'})` : `Order ${selected.name} ($${selected.category === 'cocktail' ? '98+' : '78+'})`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
