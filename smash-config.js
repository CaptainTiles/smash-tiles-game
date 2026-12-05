/* SMASH TILES payment settings.
   Upload this file ONCE, in the same place as the game file (index.html), and leave it alone.
   Every new game file will read it automatically, so Stripe never has to be connected again.
   Only the PUBLISHABLE key (pk_live_...) goes here. NEVER put a secret key (sk_...) in this file. */
window.SMASH_CONFIG = {
  stripePublishableKey: 'pk_live_51USBQc0kCHyEiV3uOallziLUxSrduInuBuQxrVyVUyCN1Vet1nzh3EeHa5J7TgqEwu6Q5FfHE7bAcmrw77IMOWrs00Qjz9W4cx',
  paymentIntentEndpoint: 'https://www.smashtiles.com/api/create-payment-intent',
  stripeCheckoutEndpoint: 'https://www.smashtiles.com/api/create-checkout-session',
  stripePaymentLinks: {
  },
  etransferEmail: ''
};
