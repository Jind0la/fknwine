// Deal-Feed (Stand 14.12.2026 — jede Zeile am Merchant geprüft).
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
    checked: 'Dec 14, 2026',
    category: 'shop',
  },
  {
    id: 'wtso-poggiocaro-governo-2025',
    merchantId: 'wtso',
    path: '/wine-search?terms=poggiocaro',
    merchantLabel: 'WTSO',
    title: 'Tenute Poggiocaro Governo all\'Uso Toscano 2025 — $14.99',
    detail:
      'Super Tuscan red, 57% off the $35 comparable price listed on the page, 97 points from Luca Maroni. Free shipping on orders $60+, so five bottles clear the bar (four come to $59.96); a $2.99 handling fee per order may apply.',
    price: '$14.99',
    compareAt: '$35 comparable',
    badge: '57% OFF',
    expires: 'While it lasts',
    checked: 'Dec 14, 2026',
    category: 'shop',
  },
  {
    id: 'wtso-case-club-annual-2999',
    merchantId: 'wtso',
    path: '/case-club',
    merchantLabel: 'WTSO',
    title: 'WTSO Case Club: $29.99 for the annual membership',
    detail:
      'The membership page prices the annual Case Club at $59.99; code CCEXCLUSIVE takes it to $29.99 through 12/18. What the year covers: no minimum order size, unlimited holds in their temperature-controlled warehouse, the $2.99 per-order handling fee waived, free shipping on shipments over $60, and $10 in Case Club Cash per 12 bottles delivered. Read the fine print before paying: the fee is non-refundable and renews automatically every year at whatever they charge by then, so it only pays off if you actually ship cases.',
    price: '$29.99',
    compareAt: '$59.99/year',
    badge: '50% OFF',
    code: 'CCEXCLUSIVE',
    expires: 'Dec 18, 2026',
    checked: 'Dec 14, 2026',
    category: 'club',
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
    checked: 'Dec 14, 2026',
    category: 'code',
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
    checked: 'Dec 14, 2026',
    category: 'club',
  },
];
