# WIMP Nutrition Hub — clearer maintenance results (v3)

Built from WIMP_Nutrition_Hub_v2_Cart_Maintenance.zip.

## Updated result design
- One highlighted **Maintain weight** estimate in kcal/day (100% estimated maintenance).
- Clear numeric breakdown into resting energy (BMR) and the activity/routine adjustment. Rounded breakdown components add up to the rounded maintenance estimate.
- Removed the confusing placeholder rows such as "Approximate" and "Get guidance".
- This educational adult-only estimator does **not** provide calorie-deficit or weight-loss tiers.

## Preserved
- Café menu, Firebase authentication files, tray/cart nutritional totals, full-day meal planner, order flow and branding.
- No weight, height, or age information is stored or sent to Firebase by this estimator.

## Testing
1. Extract this ZIP and open index.html via VS Code Live Server.
2. Go to Nutrition Hub > Maintenance estimator; choose Adult.
3. Enter sample adult information and click Estimate maintenance energy.
4. Check that total = resting BMR + activity adjustment after rounding.
5. Confirm clear/reset, under-18 age-group handling, and mobile layout.
6. Test Firebase auth and cart as usual before deploying via a feature branch/PR.

Nutrition data and energy estimates are approximate, not medical advice.
