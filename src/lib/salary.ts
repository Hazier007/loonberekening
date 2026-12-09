/**
 * Indicatieve gewone maandbezoldiging: voltijds, vaste maandlonen,
 * Belgische rijksinwoner met een arbeidsovereenkomst, november–december 2026.
 * Bedrijfsvoorheffing: KB/WIB 92 Bijlage III, KB 11 december 2025
 * (2025009487), gewijzigd door KB 24 juli 2026 (2026005690) en
 * KB 27 september 2026 (2026007167), nrs. 12, 25–46.
 * RSZ: werkbonus vanaf 1 september 2026 en bijzondere bijdrage 2026/4.
 * Dit is geen individueel loonbriefje of eindafrekening. Niet toepassen als
 * bevestigd tarief voor 2027, op deeltijds werk of op onregelmatig kwartaalinkomen.
 */
export const SALARY_PERIOD = 'november–december 2026';
export type Statuut = 'bediende' | 'arbeider';
export type PartnerIncome = 'none' | 'low-earnings' | 'very-low-pension' | 'low-pension' | 'regular';

export interface SalaryInput {
  grossMonthly: number;
  status: 'alleenstaand' | 'gehuwd' | 'samenwonend';
  kinderen: number;
  handicap: boolean;
  alleenstaandeOuder?: boolean;
  partnerIncome?: PartnerIncome;
  statuut?: Statuut;
  maaltijdcheques: boolean;
}

export interface SalaryResult {
  grossMonthly: number;
  grossYearly: number;
  rszBeforeBonus: number;
  rszContribution: number;
  taxableIncome: number;
  werkbonus: number;
  fiscalWerkbonus: number;
  bedrijfsvoorheffing: number;
  bijzondereBijdrage: number;
  netMonthly: number;
  netYearly: number;
  effectiveTaxRate: number;
  rszPercent: number;
  bvPercent: number;
  bijzonderePercent: number;
  netPercent: number;
}

const RSZ_RATE = 0.1307;
const TAX_FREE_REDUCTION = 3089.63;
export const CHILD_WITHHOLDING_REDUCTION = [0, 684, 1644, 4344, 7488, 10884, 14292, 17712, 21492];
const cents = (n: number) => Math.round((n + 1e-9) * 100) / 100;

function payrollScale(annualBase: number): number {
  if (annualBase <= 16710) return cents(annualBase * 0.2675);
  if (annualBase <= 29500) return cents(4469.93 + (annualBase - 16710) * 0.428);
  if (annualBase <= 51050) return cents(9944.05 + (annualBase - 29500) * 0.4815);
  return cents(20320.38 + (annualBase - 51050) * 0.535);
}

const WERKBONUS = {
  luikA: { lower: 2937.93, upper: 3403.62 },
  luikB: { lower: 2300.62, upper: 2937.93 },
  bediende: { maxA: 127.54, slopeA: 0.2739, maxB: 171.99, slopeB: 0.2699 },
  arbeider: { maxA: 137.74, slopeA: 0.2958, maxB: 185.75, slopeB: 0.2915 },
};

function bonusPart(base: number, max: number, slope: number, { lower, upper }: { lower: number; upper: number }): number {
  if (base > upper) return 0;
  return cents(Math.max(0, max - slope * Math.max(0, base - lower)));
}

function workBonus(gross: number, statuut: Statuut, rsz: number) {
  const { maxA, slopeA, maxB, slopeB } = WERKBONUS[statuut];
  // Bij te weinig werknemersbijdrage eerst luik B verminderen.
  const a = Math.min(rsz, bonusPart(gross, maxA, slopeA, WERKBONUS.luikA));
  const b = Math.min(cents(rsz - a), bonusPart(gross, maxB, slopeB, WERKBONUS.luikB));
  return { social: cents(a + b), fiscal: cents(cents(a * 0.3314) + cents(b * 0.63)) };
}

function withholding(monthlyTaxable: number, input: SalaryInput, partnerIncome: PartnerIncome, fiscalBonus: number) {
  const annualGrossTaxable = cents(monthlyTaxable * 12);
  const annualBase = cents(annualGrossTaxable - Math.min(6070, cents(annualGrossTaxable * 0.3)));
  const oneIncome = input.status === 'gehuwd' && (partnerIncome === 'none' || partnerIncome === 'very-low-pension');
  const quotient = oneIncome ? Math.min(11780, cents(annualBase * 0.3)) : 0;
  const beforeReductions = oneIncome
    ? payrollScale(cents(annualBase - quotient)) + payrollScale(quotient) - 2 * TAX_FREE_REDUCTION
    : payrollScale(annualBase) - TAX_FREE_REDUCTION;

  const children = Number.isFinite(input.kinderen) ? Math.max(0, Math.trunc(input.kinderen)) : 0;
  const childReduction = CHILD_WITHHOLDING_REDUCTION[Math.min(children, 8)] + Math.max(0, children - 8) * 3780;
  const singleParent = input.status !== 'gehuwd' && input.alleenstaandeOuder && children > 0;
  const partnerReduction = input.status === 'gehuwd'
    ? (partnerIncome === 'low-earnings' ? 1740 : partnerIncome === 'low-pension' ? 3474 : 0)
    : 0;
  const yearly = beforeReductions - childReduction - (input.handicap ? 648 : 0)
    - (singleParent ? 636 : 0) - partnerReduction;
  const beforeBonus = Math.max(0, cents(yearly / 12));
  return { amount: cents(Math.max(0, beforeBonus - fiscalBonus)), appliedBonus: Math.min(beforeBonus, fiscalBonus) };
}

// RSZ-maandbedragen bij een stabiel kwartaal. Wisselende lonen of een premie
// kunnen de bijzondere bijdrage bij de laatste betaling van het kwartaal wijzigen.
function specialContribution(rszBase: number, jointAssessment: boolean, secondIncome: boolean): number {
  if (jointAssessment) {
    const minimum = secondIncome && rszBase >= 1095.10 ? 5.15 : 0;
    if (rszBase <= 1945.38) return minimum;
    if (rszBase <= 2190.18) return cents(Math.max(minimum, (rszBase - 1945.38) * 0.059));
    return cents(Math.min(secondIncome ? 51.64 : 60.94, 14.44 + (rszBase - 2190.18) * 0.011));
  }
  if (rszBase <= 1945.38) return 0;
  if (rszBase <= 2190.18) return cents((rszBase - 1945.38) * 0.0422);
  if (rszBase <= 3737) return cents(10.33 + (rszBase - 2190.18) * 0.011);
  if (rszBase <= 4100) return cents(27.35 + (rszBase - 3737) * 0.0338);
  return cents(Math.min(60.94, 39.61 + (rszBase - 4100) * 0.011));
}

export function calculateSalary(input: SalaryInput): SalaryResult {
  const statuut = input.statuut ?? 'bediende';
  const gross = cents(Number.isFinite(input.grossMonthly) ? Math.min(1_000_000, Math.max(0, input.grossMonthly)) : 0);
  const partnerIncome = input.partnerIncome ?? 'regular';
  const rszBase = cents(gross * (statuut === 'arbeider' ? 1.08 : 1));
  const rszBeforeBonus = cents(rszBase * RSZ_RATE);
  const bonus = workBonus(gross, statuut, rszBeforeBonus);
  const rszContribution = cents(rszBeforeBonus - bonus.social);
  const taxableIncome = cents(gross - rszContribution);
  const tax = withholding(taxableIncome, input, partnerIncome, bonus.fiscal);
  const bijzondereBijdrage = specialContribution(rszBase, input.status === 'gehuwd', partnerIncome === 'regular');
  const deductions = cents(rszContribution + tax.amount + bijzondereBijdrage);
  const netMonthly = cents(gross - deductions);
  const percent = (amount: number) => gross > 0 ? amount / gross * 100 : 0;

  return {
    grossMonthly: gross,
    grossYearly: cents(gross * 12),
    rszBeforeBonus,
    rszContribution,
    taxableIncome,
    werkbonus: bonus.social,
    fiscalWerkbonus: tax.appliedBonus,
    bedrijfsvoorheffing: tax.amount,
    bijzondereBijdrage,
    netMonthly,
    netYearly: cents(netMonthly * 12),
    effectiveTaxRate: percent(deductions),
    rszPercent: percent(rszContribution),
    bvPercent: percent(tax.amount),
    bijzonderePercent: percent(bijzondereBijdrage),
    netPercent: percent(netMonthly),
  };
}

export function getDefaultInput(): SalaryInput {
  return {
    grossMonthly: 3000,
    status: 'alleenstaand',
    kinderen: 0,
    handicap: false,
    maaltijdcheques: false,
    statuut: 'bediende',
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('nl-BE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
