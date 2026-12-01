/**
 * Static store details shown on the Home screen.
 *
 * Keeping copy (text) in one typed object instead of hard-coding it inside
 * JSX means the header can be re-used or re-labelled without touching layout.
 */

export type StoreInfo = {
  appName: string;
  tagline: string;
  campusName: string;
  pickupPoint: string;
  openingHours: string;
};

export const storeInfo: StoreInfo = {
  appName: 'CampusStore',
  tagline: 'Ready for your next class',
  campusName: 'North Campus',
  pickupPoint: 'Hostel Block C, Ground Floor',
  openingHours: 'Open · 8 AM – 11 PM',
};

export type StorePerk = {
  id: string;
  icon: string;
  title: string;
  caption: string;
};

export const storePerks: StorePerk[] = [
  { id: 'pickup', icon: '🏫', title: 'Hostel pickup', caption: 'Collect at Block C' },
  { id: 'prices', icon: '🎓', title: 'Student prices', caption: 'Budget friendly' },
  { id: 'late', icon: '🌙', title: 'Late hours', caption: 'Till 11 PM daily' },
];
