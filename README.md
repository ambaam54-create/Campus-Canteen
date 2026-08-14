# CampusRush — Smart Canteen Prototype

A mobile-first campus canteen pre-ordering prototype with transparent, capped priority pricing.

## Run
No build tools are required.

1. Extract the ZIP.
2. Open `index.html` in Chrome/Edge.
3. Use the ⚙ button for Demo Mode.
4. Switch between Low / Moderate / High / Extreme demand.
5. Add food → View Cart → Normal or Express → Pay & Place Order.

## Included
- Responsive student home/menu UI
- Dynamic demand simulation
- Transparent priority fee
- Fee cap at ₹30
- Normal vs Express order selection
- Cart and fee breakdown
- Simulated payment/order confirmation
- Pickup code and queue tracking
- Orders screen
- Demo controls for presentation

## Backend-ready data model
The UI is intentionally separated from the data objects so it can later connect to a REST/Firebase/Supabase backend. Suggested API resources: `/students`, `/food-items`, `/orders`, `/canteens`, `/surge-pricing`.
