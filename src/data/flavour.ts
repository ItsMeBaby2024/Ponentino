import { FlavourProfile } from '../types';

// 0-1 flavour axes for every drink on the menu, keyed by drink name.
// Powers the 3D taste map position (x = sweet - sour, y = refreshing - complex, z = ABV)
// and the spider chart popup.
export const flavourProfiles: Record<string, FlavourProfile> = {
  'Limoncello Spritz':            { sour: 0.55, sweet: 0.70, bitter: 0.10, fruity: 0.85, herbal: 0.15, refreshing: 0.90, complex: 0.30 },
  'Negroni':                      { sour: 0.45, sweet: 0.35, bitter: 0.85, fruity: 0.20, herbal: 0.70, refreshing: 0.20, complex: 0.85 },
  'Passionfruit Oolong Highball': { sour: 0.30, sweet: 0.45, bitter: 0.25, fruity: 0.60, herbal: 0.55, refreshing: 0.45, complex: 0.80 },
  'Citrus Cranberry Punch':       { sour: 0.50, sweet: 0.70, bitter: 0.05, fruity: 0.90, herbal: 0.05, refreshing: 0.85, complex: 0.25 },
  'Garibaldi':                    { sour: 0.20, sweet: 0.75, bitter: 0.40, fruity: 0.85, herbal: 0.10, refreshing: 0.80, complex: 0.20 },
  'Limoncello Martini':           { sour: 0.70, sweet: 0.55, bitter: 0.05, fruity: 0.90, herbal: 0.05, refreshing: 0.50, complex: 0.30 },
  'TKO Sour':                     { sour: 0.75, sweet: 0.40, bitter: 0.15, fruity: 0.30, herbal: 0.10, refreshing: 0.35, complex: 0.55 },
  'Amaretto Sour Italiano':       { sour: 0.45, sweet: 0.80, bitter: 0.05, fruity: 0.50, herbal: 0.05, refreshing: 0.30, complex: 0.50 },
  'Tea Mojito':                   { sour: 0.40, sweet: 0.55, bitter: 0.05, fruity: 0.80, herbal: 0.60, refreshing: 0.85, complex: 0.35 },
  'Cosmopolitan':                 { sour: 0.65, sweet: 0.50, bitter: 0.05, fruity: 0.85, herbal: 0.05, refreshing: 0.55, complex: 0.25 },
  'Pineapple Rum Cooler':         { sour: 0.30, sweet: 0.80, bitter: 0.05, fruity: 0.90, herbal: 0.05, refreshing: 0.55, complex: 0.25 },
  'Godfather':                    { sour: 0.10, sweet: 0.60, bitter: 0.20, fruity: 0.15, herbal: 0.10, refreshing: 0.20, complex: 0.50 },
  'Lychee Martini':               { sour: 0.45, sweet: 0.75, bitter: 0.05, fruity: 0.85, herbal: 0.10, refreshing: 0.60, complex: 0.25 },
  'Cranberry Ginger Fizz 0.0':    { sour: 0.70, sweet: 0.40, bitter: 0.35, fruity: 0.70, herbal: 0.05, refreshing: 0.80, complex: 0.25 },
  'Lemon Ginger Cooler 0.0':      { sour: 0.80, sweet: 0.25, bitter: 0.40, fruity: 0.20, herbal: 0.50, refreshing: 0.85, complex: 0.30 },
  'Passionfruit Oolong Iced Tea 0.0': { sour: 0.40, sweet: 0.60, bitter: 0.10, fruity: 0.75, herbal: 0.60, refreshing: 0.65, complex: 0.50 },
  'Pineapple Orange Cooler 0.0':  { sour: 0.25, sweet: 0.85, bitter: 0.02, fruity: 0.95, herbal: 0.05, refreshing: 0.85, complex: 0.20 },
  'Italian Soda Rosso 0.0':       { sour: 0.55, sweet: 0.70, bitter: 0.15, fruity: 0.85, herbal: 0.20, refreshing: 0.80, complex: 0.25 },
  'Peppermint Tea Cooler 0.0':    { sour: 0.50, sweet: 0.35, bitter: 0.10, fruity: 0.40, herbal: 0.85, refreshing: 0.85, complex: 0.25 },
};
