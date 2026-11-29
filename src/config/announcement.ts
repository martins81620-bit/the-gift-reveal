import truck from '../../public/images/truck.jpeg';

export const announcement = {
  title: 'The Gift Reveal',
  recipient: 'Norman Copeland',
  sender: 'Evan Kate',
  amount: 2_500_000,
  currency: 'USD',
  truck: { image: truck, name: 'Red GMC pickup truck', alt: 'Red GMC pickup truck in the supplied photograph' },
  packageName: 'Gift package',
  giftsSummary: 'Package and truck',
  deliveryDate: 'December 1',
  acceptanceFee: 700,
  disclosure: 'Demonstration only. The proposed prizes, sender and delivery arrangements are unverified.',
  verification: 'No winnings or delivery arrangements have been verified. No payment or personal information is required.',
} as const;
