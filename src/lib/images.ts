// Every image the page uses. Static imports give hashed, long-cached URLs.
// Photography is openly licensed stand-in material (see docs/IMAGE-CREDITS.md): swap in CocoChill's own photos when they arrive.
import coin from '@/assets/images/coin.webp';
import flagMauritius from '@/assets/images/flag-mauritius.png';
import logo from '@/assets/images/logo.svg';
import logoWhite from '@/assets/images/logo-white.svg';
import appBillSummary from '@/assets/images/app-bill-summary.webp';
import appBookingDetails from '@/assets/images/app-booking-details.webp';
import appDealsMode from '@/assets/images/app-deals-mode.webp';
import appHome from '@/assets/images/app-home.webp';
import appUseCashback from '@/assets/images/app-use-cashback.webp';
import eventSunsetGathering from '@/assets/images/event-sunset-gathering.jpg';
import leMorneAerial from '@/assets/images/le-morne-aerial.jpg';
import stringLightsSunset from '@/assets/images/string-lights-sunset.jpg';
import watermelonCoconut from '@/assets/images/watermelon-coconut.jpg';
import sharedTable from '@/assets/images/shared-table.jpg';
import dealLemonCooler from '@/assets/images/deal-lemon-cooler.jpg';
import burgerMocktail from '@/assets/images/burger-mocktail.jpg';
import gardenTable from '@/assets/images/garden-table.jpg';

export const img = {
  coin,
  flagMauritius,
  logo,
  logoWhite,
  appBillSummary,
  appBookingDetails,
  appDealsMode,
  appHome,
  appUseCashback,
  eventSunsetGathering,
  leMorneAerial,
  stringLightsSunset,
  watermelonCoconut,
  sharedTable,
  dealLemonCooler,
  burgerMocktail,
  gardenTable,
} as const;

export type ImageKey = keyof typeof img;
