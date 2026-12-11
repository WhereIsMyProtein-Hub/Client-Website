# Where Is My Protein (WIMP) — Version 4

## Included approved updates

1. **Order type in the site header.** Removed the separate top strip and placed a compact `Dine-in / Takeaway / Home Delivery` dropdown beside the logo. The selector uses the existing `currentMode` ordering logic.
2. **Premium minimal account and tray buttons.** Added clear white outline icons on dark-green buttons and retained the orange quantity badge. Kept the working Firebase authentication button's dynamic account label.
3. **Adult maintenance-energy result design.** Shows maintenance (100%), illustrative mild reduction (90%), illustrative reduction (80%), and an extreme-loss row without an automatic calorie prescription. Suppresses illustrative reduction numbers below 1,500 kcal/day and provides limits and context. Not intended for under-18s, pregnancy or breastfeeding.
4. **Improved full-day meal planner.** Takes a *monthly* budget, calculates the average daily allowance (including 28/29/30/31 day choices), recommends practical Indian and international dishes with ingredient weights in grams, displays per-meal estimated calories, protein, carbs and fat, and totals these across the day. Shows sample food cost, budget remaining and a monthly projection.

## Existing features retained

- Original café logo and menu
- Firebase email/password authentication and email verification workflow
- Veg/non-veg menu filters
- Existing ordering modes, shopping cart and quantity-weighted tray nutrition totals
- Coupons, checkout forms, order-tracking *demonstration*, bill preview and printing
- Reviews and location information

## Important accuracy and safety notes

- Calorie and macronutrient values for the full-day planner are illustrative recipe estimates; they were not verified against laboratory analyses or actual servings. Ingredient weights specify cooked/dry where relevant.
- The recipe-based grocery costs are estimates, not live market prices or guaranteed totals. Monthly cost is a projection from an example day's cost, not a complete calendar of meals.
- Ingredient filters are simplified and cannot ensure allergen safety or eliminate cross-contact.
- Maintenance percentages are mathematical adult comparisons, not personal diet prescriptions or forecasts of weekly weight change. The website does not automatically prescribe extreme calorie deficits.
- **The original order flow is still a demo**; orders and tracking are not connected to a real café kitchen. The Firebase login still needs to be tested live on an authorized domain.
- No paid AI API or API keys for nutrition processing are used. Firebase web configuration remains public client config; protect real customer data with appropriate backend rules.

## Local testing

1. Extract `WIMP_V4.zip` and open the `WIMP_V4` folder in VS Code.
2. Right-click `index.html` → Open with Live Server.
3. Test the order-type selector and confirm that checkout asks for the correct fulfilment details.
4. Test account signup/login with a **test account**, including Firebase email verification, logout and password reset.
5. Open Nutrition Hub → Full-day planner. Change monthly budget, month length, food preference, filters, and regenerate meal options.
6. Open Nutrition Hub → Maintenance estimator. Check an adult result and then the under-18 handling.
7. Add multiple menu items to Your Tray and verify that energy, protein, carbs and fat update when quantities change.

## GitHub procedure

No changes are made to GitHub by this ZIP. Create a branch from the correct up-to-date base (usually `main`, after merging earlier authentication work if necessary), replace/update files inside the branch, commit with `feat: implement WIMP V4 approved UI and meal planner`, open a pull request, review, then merge. Do not force push or delete version history.
