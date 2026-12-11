/* Optional WIMP Maintenance Energy Estimator (adult-only).
   Local-only calculation; no API calls and no client-side storage.
   Reference formula: Mifflin–St Jeor, Am J Clin Nutr 1990;51:241–247.
*/
(function () {
  'use strict';

  function estimateAdultMaintenance({age, weightKg, heightCm, equation, activityMultiplier}) {
    if (!Number.isFinite(age) || !Number.isInteger(age) || age < 18 || age > 100 ||
        !Number.isFinite(weightKg) || weightKg < 25 || weightKg > 350 ||
        !Number.isFinite(heightCm) || heightCm < 100 || heightCm > 250 ||
        !['female','male'].includes(equation) ||
        ![1.2,1.375,1.55,1.725,1.9].includes(activityMultiplier)) {
      return null;
    }
    const constant = equation === 'male' ? 5 : -161;
    const restingEnergy = 10 * weightKg + 6.25 * heightCm - 5 * age + constant;
    const dailyEnergy = restingEnergy * activityMultiplier;
    return {restingEnergy, dailyEnergy, roundedDailyEnergy: Math.round(dailyEnergy / 50) * 50};
  }

  // A pure function export makes the calculation testable independently of the browser.
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { estimateAdultMaintenance };
  }
  if (typeof document === 'undefined') return;

  const select = document.getElementById('hubMaintenanceEligibility');
  const note = document.getElementById('hubMaintenanceEligibilityMessage');
  const form = document.getElementById('hubMaintenanceForm');
  const result = document.getElementById('hubMaintenanceResult');
  const clearButton = document.getElementById('hubMaintenanceClear');
  if (!select || !note || !form || !result || !clearButton) return;

  const number = id => Number(document.getElementById(id).value);
  function hideResult() { result.hidden = true; result.replaceChildren(); }

  select.addEventListener('change', () => {
    const isAdult = select.value === 'adult';
    form.hidden = !isAdult;
    hideResult();
    form.reset();
    if (isAdult) {
      note.textContent = 'This optional estimate is intended for adults only. Enter information below to see a broad approximation.';
    } else if (select.value === 'minor') {
      note.textContent = 'For people under 18, nutrition needs change with growth and development. This adult equation is not appropriate. You can still use the full-day meal planner to explore balanced food choices.';
    } else {
      note.textContent = 'Choose an age group to begin. The full-day planner works without age, height or weight.';
    }
  });

  form.addEventListener('input', hideResult);
  form.addEventListener('change', hideResult);
  form.addEventListener('submit', event => {
    event.preventDefault();
    hideResult();
    if (select.value !== 'adult') return;
    const age = number('hubMaintenanceAge');
    const heightCm = number('hubMaintenanceHeight');
    const weightKg = number('hubMaintenanceWeight');
    const equation = document.getElementById('hubMaintenanceEquation').value;
    const activityValue = document.getElementById('hubMaintenanceActivity').value;
    const activityMultiplier = activityValue ? Number(activityValue) : NaN;
    const estimate = estimateAdultMaintenance({age, weightKg, heightCm, equation, activityMultiplier});
    if (!estimate) {
      note.textContent = 'Please check all fields. This calculator accepts adults aged 18–100, height 100–250 cm and weight 25–350 kg, and requires an equation reference and activity level.';
      return;
    }
    note.textContent = 'These are illustrative adult comparisons based on your estimated maintenance energy, not individual diet prescriptions.';
    const rounded = estimate.roundedDailyEnergy;
    const format = n => Math.round(n).toLocaleString('en-IN');
    const percentage = p => Math.round(rounded * p / 10) * 10;

    const header = document.createElement('div');
    header.className = 'maintenance-results-header';
    const h = document.createElement('h4');
    h.textContent = 'Your daily calorie guide';
    const sub = document.createElement('p');
    sub.textContent = 'Compare illustrative adult calorie levels against the estimated maintenance value.';
    header.append(h, sub);

    const rows = document.createElement('div');
    rows.className = 'maintenance-result-rows';
    function makeRow(label, description, value, context, variant = '') {
      const row = document.createElement('div');
      row.className = 'maintenance-result-row' + (variant ? ' ' + variant : '');
      const left = document.createElement('div');
      left.className = 'maintenance-result-label';
      const title = document.createElement('strong');
      title.textContent = label;
      const info = document.createElement('span');
      info.textContent = description;
      left.append(title, info);
      const right = document.createElement('div');
      right.className = 'maintenance-result-value';
      const numeric = document.createElement('div');
      numeric.className = 'maintenance-number-line';
      const number = document.createElement('strong');
      number.textContent = value;
      numeric.append(number);
      if (/^[0-9,]+$/.test(value)) {
        const unit = document.createElement('span');
        unit.className = 'maintenance-result-unit';
        unit.textContent = 'kcal/day';
        numeric.append(unit);
      }
      const detail = document.createElement('span');
      detail.className = 'maintenance-result-context';
      detail.textContent = context;
      right.append(numeric, detail);
      row.append(left, right);
      return row;
    }
    rows.append(makeRow('Maintain weight', 'Current estimated daily energy use', format(rounded), '100% of maintenance', 'is-highlighted'));
    for (const [label, percent, description] of [
      ['Mild weight loss', .9, 'Example 10% comparison for adults'],
      ['Weight loss', .8, 'Example 20% comparison for adults']
    ]) {
      const illustrativeValue = percentage(percent);
      const canShow = illustrativeValue >= 1500;
      rows.append(makeRow(label, description,
        canShow ? format(illustrativeValue) : 'Not shown',
        canShow ? `${Math.round(percent*100)}% of maintenance · illustrative only` : 'A lower estimate needs individualized advice',
        canShow ? '' : 'is-cautioned'));
    }
    rows.append(makeRow('Extreme weight loss', 'Aggressive calorie reduction', 'Not calculated',
      'Requires an individualized assessment by a qualified professional', 'is-cautioned'));

    const insight = document.createElement('section');
    insight.className = 'maintenance-insights';
    const insightTitle = document.createElement('h5');
    insightTitle.textContent = 'Understanding the comparisons';
    const facts = document.createElement('div');
    facts.className = 'maintenance-insight-facts';
    for (const [label, delta] of [
      ['10% below maintenance', rounded - percentage(.9)],
      ['20% below maintenance', rounded - percentage(.8)]
    ]) {
      const fact = document.createElement('div');
      const labelEl = document.createElement('span');
      labelEl.textContent = label;
      const amount = document.createElement('strong');
      amount.textContent = `≈ ${format(delta)} kcal/day less`;
      fact.append(labelEl, amount);
      facts.append(fact);
    }
    insight.append(insightTitle, facts);
    const noteText = document.createElement('p');
    noteText.className = 'maintenance-result-note';
    noteText.textContent = 'These are mathematical percentage comparisons, not verified weight-change forecasts or safe calorie prescriptions. Nutrition needs vary with health, age, lifestyle and other factors. They should not be used during pregnancy or breastfeeding; this calculator is for adults only.';
    result.append(header, rows, insight, noteText);
    result.hidden = false;
  });

  clearButton.addEventListener('click', () => {
    form.reset();
    hideResult();
    note.textContent = 'Information cleared from the form. This tool does not save or transmit your measurements.';
  });
})();
