import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateSalary, getDefaultInput, SALARY_PERIOD } from '../src/lib/salary.ts';

const calc = (patch = {}) => calculateSalary({ ...getDefaultInput(), ...patch });
const cents = (n) => Math.round(n * 100) / 100;

test('regular pay, €3,000, no children, November 2026 (Teamwell worked example)', () => {
  const x = calc();
  assert.equal(SALARY_PERIOD, 'november–december 2026');
  assert.equal(x.rszBeforeBonus, 392.10);
  assert.equal(x.werkbonus, 110.54);
  assert.equal(x.rszContribution, 281.56);
  assert.equal(x.taxableIncome, 2718.44);
  assert.equal(x.fiscalWerkbonus, 36.63);
  assert.equal(x.bedrijfsvoorheffing, 429.40);
  assert.equal(x.bijzondereBijdrage, 19.24);
  assert.equal(x.netMonthly, 2269.80);
  assert.equal(x.netYearly, 27237.60);
});

test('same salary for worker on 108% base (Teamwell worker comparison)', () => {
  const x = calc({ statuut: 'arbeider' });
  assert.equal(x.rszBeforeBonus, 423.47);
  assert.equal(x.werkbonus, 119.38);
  assert.equal(x.bijzondereBijdrage, 21.88);
  assert.equal(x.netMonthly, 2257.20);
});

test('nearby ACV Lena example with regular partner income, before expense allowances', () => {
  const x = calc({ grossMonthly: 3017.85, status: 'gehuwd', partnerIncome: 'regular' });
  assert.equal(x.taxableIncome, 2729.07);
  assert.equal(x.bedrijfsvoorheffing, 435.57);
  assert.equal(x.bijzondereBijdrage, 23.54);
  assert.equal(x.netMonthly, 2269.96);
});

test('ACV Jan example, excluding separately reported overtime credit and reimbursements', () => {
  const x = calc({ grossMonthly: 3017.85, status: 'gehuwd', statuut: 'arbeider', kinderen: 2 });
  assert.equal(x.rszBeforeBonus, 425.99);
  assert.equal(x.werkbonus, 114.10);
  assert.equal(x.taxableIncome, 2705.96);
  assert.equal(x.bedrijfsvoorheffing, 285.88);
  assert.equal(x.bijzondereBijdrage, 26.20);
  assert.equal(cents(x.netMonthly + 19.69), 2413.57);
});

test('a regular €4,000 paycheck has no work bonus', () => {
  const x = calc({ grossMonthly: 4000 });
  assert.equal(x.werkbonus, 0);
  assert.equal(x.fiscalWerkbonus, 0);
  assert.equal(x.netMonthly, 2622.73);
});

test('both fiscal work-bonus rates apply at €2,500 (Teamwell cross-check)', () => {
  const x = calc({ grossMonthly: 2500 });
  assert.equal(x.werkbonus, 245.72);
  assert.equal(x.fiscalWerkbonus, 116.72);
  assert.equal(x.netMonthly, 2184.09);
});

test('social work bonus cannot exceed applicable employee contributions; cap B before A', () => {
  const x = calc({ grossMonthly: 2000 });
  assert.equal(x.werkbonus, x.rszBeforeBonus);
  assert.equal(x.rszContribution, 0);
  assert.equal(x.fiscalWerkbonus, 126.60);
});

test('partner with no income has quotient and joint BBSZ, applicable withholding floors at zero', () => {
  const x = calc({ status: 'gehuwd', partnerIncome: 'none', kinderen: 2 });
  assert.equal(x.bedrijfsvoorheffing, 0);
  assert.equal(x.bijzondereBijdrage, 23.35);
  assert.equal(x.netMonthly, 2695.09);
  assert.equal(calc({ grossMonthly: 4500, status: 'gehuwd', partnerIncome: 'none', kinderen: 2 }).netMonthly, 3447.22);
});

test('partner low income branches, individual and joint contribution ceilings', () => {
  const regular = calc({ grossMonthly: 4000, status: 'gehuwd', partnerIncome: 'regular' });
  const w = calc({ grossMonthly: 4000, status: 'gehuwd', partnerIncome: 'low-earnings' });
  const p = calc({ grossMonthly: 4000, status: 'gehuwd', partnerIncome: 'low-pension' });
  assert.equal(cents(regular.bedrijfsvoorheffing - w.bedrijfsvoorheffing), 145);
  assert.equal(cents(regular.bedrijfsvoorheffing - p.bedrijfsvoorheffing), 289.50);
  assert.equal(calc({ status: 'gehuwd', partnerIncome: 'very-low-pension' }).netMonthly, calc({ status: 'gehuwd', partnerIncome: 'none' }).netMonthly);
  assert.equal(calc({ grossMonthly: 15000, status: 'gehuwd' }).bijzondereBijdrage, 51.64);
  assert.equal(calc({ grossMonthly: 15000, status: 'gehuwd', partnerIncome: 'none' }).bijzondereBijdrage, 60.94);
  assert.equal(calc({ grossMonthly: 15000 }).bijzondereBijdrage, 60.94);
  assert.equal(calc({ grossMonthly: 1800, status: 'gehuwd' }).bijzondereBijdrage, 5.15);
  assert.equal(calc({ grossMonthly: 1800 }).bijzondereBijdrage, 0);
});

test('child and disability amounts reduce withholding only; explicit single-parent supplement', () => {
  assert.equal(calc({ kinderen: 1 }).bedrijfsvoorheffing, 372.40);
  assert.equal(calc({ kinderen: 1, alleenstaandeOuder: true }).bedrijfsvoorheffing, 319.40);
  assert.equal(calc({ alleenstaandeOuder: true }).bedrijfsvoorheffing, 429.40);
  assert.equal(calc({ handicap: true }).bedrijfsvoorheffing, 375.40);
  assert.equal(calc({ status: 'samenwonend' }).netMonthly, calc().netMonthly);
});

test('out-of-model benefits never appear as cash; no NaN on blank or invalid values', () => {
  assert.deepEqual(calc({ maaltijdcheques: true }), calc());
  for (const grossMonthly of [0, -20, Infinity, NaN]) assert.equal(calc({ grossMonthly }).netMonthly, 0);
  assert.ok(Number.isFinite(calc({ grossMonthly: Number.MAX_VALUE }).netMonthly));
});

test('each displayed deduction and annual projection reconcile across rate boundaries', () => {
  for (const grossMonthly of [0, 1095.10, 1945.38, 2190.18, 2300.62, 2937.93, 2937.94, 3403.62, 3403.63, 3737, 4100, 6038.82, 15000]) {
    for (const statuut of ['bediende', 'arbeider']) {
      const v = calc({ grossMonthly, statuut });
      assert.equal(cents(v.grossMonthly - v.rszBeforeBonus + v.werkbonus), v.taxableIncome);
      assert.equal(cents(v.taxableIncome - v.bedrijfsvoorheffing - v.bijzondereBijdrage), v.netMonthly);
      assert.equal(cents(v.netMonthly * 12), v.netYearly);
      assert.ok(v.rszContribution >= 0);
      assert.ok(v.bedrijfsvoorheffing >= 0);
    }
  }
});
