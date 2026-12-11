# Where Is My Protein — Nutrition Hub v2

Source: previous WIMP_Nutrition_Hub_with_Maintenance.zip.

## Changes
- Removed the standalone Nutrition Calculator and Café Meal Finder tabs.
- Added combined estimated calories, protein, carbohydrates and fat to Your Tray. Totals automatically follow item quantities, removals and order placement.
- Kept the Full-Day Meal Planner and optional adult Maintenance Energy Estimator.
- Redesigned maintenance results in a screenshot-inspired label/value grid. Shows the adult maintenance estimate and qualitative context; does not produce restrictive weight-loss tiers.
- Preserved Firebase authentication files, café menu, pricing, logo and checkout flow.

## Local testing
1. Open index.html using VS Code Live Server. Sign in using a test account (Firebase).
2. Add one or two menu items and open Your Tray. Confirm Energy, Protein, Carbs and Fat reflect the sum of item nutrition fields times quantity.
3. Use +/- to update quantities. Confirm totals update and disappear when the cart is empty.
4. Try Full-Day Planner, then Maintenance Estimator with adult age.
5. Switch to under-18 in Maintenance Estimator; verify adult form is hidden.
6. Review both wide and narrow screen layouts; test login, checkout and deployment locally.

Note: All food nutrition values are existing illustrative estimates and may differ from real recipes. Orders still simulate delivery/tracking in the browser. Do not publish as a live order backend without further work.

## GitHub guidance
Do not replace main directly. Test locally, finish the authentication branch, then introduce these files in feature/nutrition-hub via git commit and PR.
