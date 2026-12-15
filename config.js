/* Zero 2 60 Experience - site settings.
   Edit this one file to connect payments. No other code changes needed. See SETUP.md. */
window.Z60={
  business:{name:'Zero 2 60 Experience',phone:'323-395-1134'},
  payments:{
    /* 'manual'     = paste a link template below (Stripe Payment Link, PayPal.me, Venmo, Cash App, Square, anything with a URL)
       'stripe-api' = the site makes a fresh Stripe checkout link for each invoice (needs STRIPE_SECRET_KEY on Netlify) */
    mode:'manual',
    /* {amount} and {invoice} are filled in when you tap Pay link. Examples:
       PayPal.me   https://paypal.me/YOURNAME/{amount}
       Cash App    https://cash.app/$YOURTAG/{amount}
       Venmo       https://venmo.com/YOURNAME?txn=pay&amount={amount}&note=Invoice%20{invoice}
       Stripe      https://buy.stripe.com/PASTE_YOUR_PAYMENT_LINK   (customer types the amount) */
    linkTemplate:'PASTE_YOUR_PAYMENT_LINK_HERE'
  }
};
