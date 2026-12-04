import records from './chiloePartners.json';

export const CHILOE_FOGONES_ID = 'tour-chiloe-fogones-y-mareas';
export const chiloePartners = records;
export type ChiloePartner = typeof records[number];
export const chiloeRouteNames = {
  norte: 'Chiloé Norte',
  canales: 'Chiloé de los canales',
  sur: 'Chiloé Sur',
};

export function partnerMapUrl(partner: ChiloePartner): string | undefined {
  if (!partner.position) return;
  return 'https://www.google.com/maps/search/?api=1&query=' + partner.position.join(',');
}
