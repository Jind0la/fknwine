// Deal-Feed (Stand 03.12.2026 — jede Zeile am Merchant geprüft).
// Ab Content-Welle 2: Befüllung/Refresh per Cron aus Deal-Quellen-Scannern.

import type { MerchantId } from './merchants';

export interface Deal {
  id: string;
  /** Muss ein Key aus merchants.ts sein — sonst gibt es keinen Tracking-Link. */
  merchantId: MerchantId;
  /**
   * Optionaler Pfad beim Merchant (z. B. '/products/xyz/'), damit der Klick auf
   * der Produktseite landet und nicht auf der Startseite. Wird durch outUrl()
   * mit dem Tracking-Template verpackt.
   */
  path?: string;
  merchantLabel: string;
  title: string;
  detail: string;
  price: string;
  compareAt?: string;
  badge?: string;
  code?: string;
  expires?: string;
  checked: string;
  category: 'club' | 'shop' | 'code';
}

export const deals: Deal[] = [
  {
    id: 'wtso-poggiocaro-brunello-2020',
    merchantId: 'wtso',
    path: '/wine-search?terms=poggiocaro',
    merchantLabel: 'WTSO',
    title: 'Tenute Poggiocaro Brunello di Montalcino 2020 — $32.99',
    detail:
      'Brunello di Montalcino, 66% off the $96 comparable price listed on the page. 92 points from James Suckling. Free shipping on orders $60+, so two bottles clear it; a $2.99 handling fee per order may apply.',
    price: '$32.99',
    compareAt: '$96 comparable',
    badge: '66% OFF',
    expires: 'While it lasts',
    checked: 'Dec 3, 2026',
    category: 'shop',
  },
  {
    id: 'winecom-tinsel20',
    merchantId: 'winecom',
    merchantLabel: 'Wine.com',
    title: 'Wine.com: $20 off orders of $150+',
    detail:
      '$20 off a single order of $150+ excluding shipping and tax; $40 off $300+ (TINSEL40) and $75 off $500+ (TINSEL75) work on the same terms. One code per order, one-time use per customer, no other promo codes on top. Order must be placed by 12/17/2026. Not valid in Ohio, and bottles whose price ends in 7 do not count toward the minimum. Excludes corporate orders, gift certificates, StewardShip fees, select Champagne brands, select spirits, Riedel glassware, fine and rare wine, 187 ml splits, Picked subscriptions and 1.5 L+ bottles.',
    price: '−$20',
    code: 'TINSEL20',
    expires: 'Dec 17, 2026',
    checked: 'Dec 3, 2026',
    category: 'code',
  },
  {
    id: 'firstleaf-bfcm-12-for-60',
    merchantId: 'firstleaf',
    merchantLabel: 'Firstleaf',
    title: 'Firstleaf: 12 wines for $60 on your first order',
    detail:
      'New members get 12 bottles for $60 with free shipping on the first order — the page labels it a BFCM offer running through 12/6. After that the Classic plan runs $16.50 a bottle, deliveries every 2 to 12 weeks, no subscription fees, and a 100% satisfaction guarantee: a bottle you do not enjoy gets replaced in your next club order.',
    price: '$60 · 12 bottles',
    badge: 'INTRO OFFER',
    expires: 'Dec 6, 2026',
    checked: 'Dec 3, 2026',
    category: 'club',
  },
  {
    id: 'winc-100-off-intro',
    merchantId: 'winc',
    merchantLabel: 'Winc',
    title: 'Winc: $100 off over your first 4 orders',
    detail:
      'Code WINC100 takes $100 total off your first four deliveries — $25 off each shipment, on top of the 20% member discount that applies automatically to every order, plus free shipping for members. Packs are available without a membership if you want to taste first.',
    price: '$100 off',
    badge: 'INTRO OFFER',
    code: 'WINC100',
    checked: 'Dec 3, 2026',
    category: 'club',
  },
];
