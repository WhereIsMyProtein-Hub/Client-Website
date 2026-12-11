/* WIMP V4 — full-day meal ideas and monthly budgeting.
   Illustrative home-food portions, macros and Indian food costs.
   Nothing is submitted, stored or sent to an API.
*/
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const money = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const fmt = n => Math.round(n).toLocaleString('en-IN');
  const slots = ['breakfast', 'lunch', 'snack', 'dinner'];
  const slotNames = { breakfast: 'Breakfast', lunch: 'Lunch', snack: 'Evening snack', dinner: 'Dinner' };
  const icons = { breakfast: '☀️', lunch: '🥗', snack: '🍎', dinner: '🌙' };
  const food = (name, portions, cost, kcal, protein, carbs, fat, diet = 'veg', avoid = []) =>
    ({ name, portions, cost, kcal, protein, carbs, fat, diet, avoid });
  // Portions are indicative ingredient weights. Specify cooked/dry explicitly.
  const foods = {
    breakfast: [
      food('Vegetable poha and guava', [['Cooked vegetable poha', 250], ['Guava', 100]], 42, 380, 10, 67, 8, 'veg', ['peanut']),
      food('Banana oatmeal with milk', [['Dry oats', 65], ['Milk', 200], ['Banana', 100]], 49, 440, 17, 68, 11, 'veg', ['dairy']),
      food('Vegetable upma with curd', [['Cooked vegetable upma', 240], ['Curd', 150]], 52, 460, 16, 65, 16, 'veg', ['dairy']),
      food('Peanut butter banana toast', [['Whole-wheat bread', 100], ['Peanut butter', 25], ['Banana', 100]], 55, 480, 17, 72, 14, 'veg', ['peanut']),
      food('Vegetable omelette and toast', [['Cooked eggs', 110], ['Whole-wheat toast', 100], ['Vegetables', 75]], 58, 475, 27, 47, 19, 'nonveg', ['egg'])
    ],
    lunch: [
      food('Dal, rice and seasonal sabzi', [['Cooked rice', 190], ['Cooked dal', 200], ['Cooked sabzi', 140]], 65, 630, 23, 99, 16),
      food('Rajma rice and salad', [['Cooked rajma', 230], ['Cooked rice', 200], ['Salad', 100]], 68, 665, 23, 110, 15),
      food('Paneer and chapati plate', [['Cooked paneer', 140], ['Chapati', 150], ['Salad', 100]], 93, 690, 34, 68, 31, 'veg', ['dairy']),
      food('Chickpea vegetable pasta', [['Cooked pasta', 220], ['Cooked chickpeas', 180], ['Vegetables', 120]], 88, 685, 27, 105, 17),
      food('Chicken and rice bowl', [['Cooked chicken', 140], ['Cooked rice', 210], ['Vegetables', 150]], 118, 710, 47, 96, 15, 'nonveg')
    ],
    snack: [
      food('Banana and roasted chana', [['Banana', 120], ['Roasted chana', 45]], 25, 275, 10, 53, 3),
      food('Guava and mixed seeds', [['Guava', 180], ['Mixed seeds', 25]], 33, 240, 9, 33, 8),
      food('Curd and seasonal fruit', [['Curd', 180], ['Seasonal fruit', 150]], 40, 250, 12, 37, 6, 'veg', ['dairy']),
      food('Hummus, carrots and crackers', [['Hummus', 100], ['Carrots', 100], ['Whole-wheat crackers', 50]], 50, 355, 12, 50, 12),
      food('Banana with peanut butter', [['Banana', 170], ['Peanut butter', 30]], 38, 285, 8, 40, 11, 'veg', ['peanut'])
    ],
    dinner: [
      food('Chapati, dal and vegetables', [['Chapati', 150], ['Cooked dal', 220], ['Cooked sabzi', 160]], 65, 690, 27, 108, 17),
      food('Chole, chapati and salad', [['Cooked chole', 260], ['Chapati', 150], ['Salad', 80]], 68, 730, 27, 108, 21),
      food('Tofu stir-fry with rice', [['Tofu', 180], ['Cooked rice', 210], ['Cooked vegetables', 130]], 100, 670, 31, 91, 20),
      food('Egg curry, chapati and salad', [['Cooked egg curry', 230], ['Chapati', 150], ['Salad', 100]], 89, 685, 30, 89, 23, 'nonveg', ['egg']),
      food('Chicken and vegetable wraps', [['Cooked chicken', 150], ['Whole-wheat roti', 150], ['Vegetables', 160]], 112, 700, 45, 88, 20, 'nonveg')
    ]
  };

  document.querySelectorAll('[data-hub-tab]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('[data-hub-tab]').forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
      b.tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll('[data-hub-panel]').forEach(panel => {
      panel.hidden = panel.dataset.hubPanel !== btn.dataset.hubTab;
    });
  }));

  const out = byId('hubDayResults');
  const monthlyInput = byId('hubMonthlyBudget');
  const daysInput = byId('hubMonthDays');
  const dailyText = byId('hubDailyBudgetText');
  const formula = byId('hubBudgetFormula');
  let iteration = 0;

  function calcBudget() {
    const monthly = Number(monthlyInput.value);
    const days = Number(daysInput.value);
    if (!Number.isFinite(monthly) || !Number.isInteger(monthly) || monthly < 3000 || monthly > 30000 ||
        ![28, 29, 30, 31].includes(days)) return null;
    return { monthly, days, daily: monthly / days };
  }
  function updateDailyAllowance() {
    const budget = calcBudget();
    dailyText.textContent = budget ? money(budget.daily) + '/day' : 'Enter a valid budget';
    formula.textContent = budget ? `${money(budget.monthly)} ÷ ${budget.days} days` : 'Monthly range: ₹3,000–₹30,000';
    return budget;
  }
  function node(tag, cls, text) {
    const elem = document.createElement(tag);
    if (cls) elem.className = cls;
    if (text !== undefined) elem.textContent = text;
    return elem;
  }
  function message(title, detail) {
    const card = node('div', 'hub-plan-message');
    card.append(node('strong', '', title), node('p', '', detail));
    out.append(card);
  }
  function totals(items) {
    return items.reduce((sum, item) => {
      for (const key of ['cost', 'kcal', 'protein', 'carbs', 'fat']) sum[key] += item[key];
      return sum;
    }, {cost: 0, kcal: 0, protein: 0, carbs: 0, fat: 0});
  }
  function buildPlans(options) {
    return options.reduce((plans, choices) =>
      plans.flatMap(plan => choices.map(item => [...plan, item])), [[]]);
  }
  function showPlan(items, budget) {
    const sum = totals(items);
    const heading = node('div', 'hub-day-heading');
    const headingText = node('div');
    headingText.append(node('h3', '', 'Your sample day'), node('p', '', 'Illustrative portions for home-prepared Indian and international meals.'));
    const cost = node('div', 'hub-day-total-cost');
    cost.append(node('small', '', 'Estimated day cost'), node('strong', '', money(sum.cost)));
    heading.append(headingText, cost);
    out.append(heading);

    const cards = node('div', 'hub-day-cards');
    items.forEach((item, i) => {
      const card = node('article', 'hub-day-card');
      const head = node('div', 'hub-day-card-head');
      const titleWrap = node('div');
      titleWrap.append(node('span', 'hub-meal-category', icons[slots[i]] + ' ' + slotNames[slots[i]]), node('h4', '', item.name));
      head.append(titleWrap, node('strong', 'hub-meal-cost', money(item.cost)));
      const weights = node('p', 'hub-meal-portions', item.portions.map(([label, g]) => `${label} ${g} g`).join(' + '));
      const serving = item.portions.reduce((value, [,grams]) => value + grams, 0);
      const badges = node('div', 'hub-meal-macros');
      for (const [name,value,unit] of [['Serving',serving,'g'],['Energy',item.kcal,'kcal'],['Protein',item.protein,'g'],['Carbs',item.carbs,'g'],['Fat',item.fat,'g']]) {
        const pill = node('span', '', `${name}: ${fmt(value)} ${unit}`);
        if (name === 'Protein') pill.classList.add('protein');
        badges.append(pill);
      }
      card.append(head, weights, badges); cards.append(card);
    });
    out.append(cards);

    const summary = node('section', 'hub-day-summary');
    summary.append(node('h3', '', 'Nutrition across the full day'));
    const stats = node('div', 'hub-day-stats');
    for (const [label,value,unit] of [['Calories',sum.kcal,'kcal'],['Protein',sum.protein,'g'],['Carbohydrates',sum.carbs,'g'],['Fat',sum.fat,'g']]) {
      const s = node('div', 'hub-day-stat');
      s.append(node('small', '', label), node('strong', '', fmt(value) + ' ' + unit));
      stats.append(s);
    }
    summary.append(stats);
    const budgetRows = node('div', 'hub-day-costs');
    const line = (label, value, modifier='') => {
      const row = node('div', 'hub-day-cost-line ' + modifier);
      row.append(node('span','',label),node('strong','',value));
      return row;
    };
    budgetRows.append(
      line('Daily budget', money(budget.daily)),
      line('Sample day food cost', money(sum.cost)),
      line('Daily budget remaining', money(budget.daily-sum.cost),'remaining'),
      line(`Projected food cost over ${budget.days} days`, money(sum.cost*budget.days))
    );
    summary.append(budgetRows);
    summary.append(node('p', 'hub-day-caveat', 'Projection repeats this estimated daily cost, not necessarily the same meals. Nutrition estimates and food prices vary with brands, preparation, portions and location. This is not a prescribed calorie target or an allergen-safe plan.'));
    out.append(summary);
  }
  function planDay() {
    const budget = updateDailyAllowance();
    out.replaceChildren();
    if (!budget) {
      message('Check your monthly budget', 'Enter a whole-rupee amount from ₹3,000 to ₹30,000 and choose a valid number of days.');
      return;
    }
    const diet = byId('hubDayDiet').value;
    const avoid = byId('hubDayAvoid').value;
    const eligible = slots.map(slot => foods[slot].filter(item =>
      (diet === 'nonveg' || item.diet === 'veg') && (avoid === 'none' || !item.avoid.includes(avoid))));
    if (eligible.some(list => !list.length)) {
      message('No matching sample meals', 'Try a different preference. These example filters are not a reliable substitute for allergy information.');
      return;
    }
    const allPlans = buildPlans(eligible);
    let candidates = allPlans.filter(items => totals(items).cost <= budget.daily);
    if (diet === 'nonveg') {
      const withNonveg = candidates.filter(items => items.some(item => item.diet === 'nonveg'));
      if (withNonveg.length) candidates = withNonveg;
    }
    if (!candidates.length) {
      const minCost = Math.min(...allPlans.map(items => totals(items).cost));
      message('No complete example day fits this budget', `The lowest-cost complete example day here is approximately ${money(minCost)}. We won't reduce portions simply to meet the budget. Consider adjusting the budget or selecting other affordable foods.`);
      return;
    }
    const spendingTarget = Math.min(budget.daily * 0.88, 380);
    candidates.sort((a,b) => Math.abs(totals(a).cost-spendingTarget)-Math.abs(totals(b).cost-spendingTarget));
    const shortlist = candidates.slice(0, Math.min(24, candidates.length));
    showPlan(shortlist[iteration++ % shortlist.length], budget);
  }

  monthlyInput.addEventListener('input', () => { updateDailyAllowance(); planDay(); });
  daysInput.addEventListener('change', () => { updateDailyAllowance(); planDay(); });
  byId('hubDayDiet').addEventListener('change', () => { iteration = 0; planDay(); });
  byId('hubDayAvoid').addEventListener('change', () => { iteration = 0; planDay(); });
  byId('hubPlanDay').addEventListener('click', planDay);
  updateDailyAllowance();
  planDay();
})();
