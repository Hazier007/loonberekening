import type { Metadata } from 'next';
import SalaryCalculator from '@/components/SalaryCalculator';
import { calculateSalary, CHILD_WITHHOLDING_REDUCTION, formatCurrency, getDefaultInput, SALARY_PERIOD } from '@/lib/salary';
import Breadcrumbs from '@/components/Breadcrumbs';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Bruto Netto Berekenen met Kinderen — Impact op Nettoloon',
  description: 'Hoe beïnvloeden kinderen ten laste je nettoloon? Bekijk de vermindering van de bedrijfsvoorheffing bij kinderen ten laste en vergelijk twee loonvoorbeelden.',
  openGraph: {
    title: 'Loonberekening met Kinderen ten Laste',
    description: 'Bereken de impact van kinderen op je nettoloon in België',
  },
};

export default function MetKinderenPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Loonberekening met Kinderen',
    description: 'Bereken je nettoloon met kinderen ten laste in België',
    url: 'https://loonberekening.be/met-kinderen',
    applicationCategory: 'FinanceApplication',
  };

  const example = { ...getDefaultInput(), status: 'gehuwd' as const, partnerIncome: 'regular' as const, grossMonthly: 3500 };
  const withoutChildren = calculateSalary(example);
  const withChildren = calculateSalary({ ...example, kinderen: 2 });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      
      <Breadcrumbs items={[
        { label: 'Home', href: '/' },
        { label: 'Met Kinderen' }
      ]} />

      <h1 className="text-4xl font-bold text-gray-900 mb-4">Loonberekening met Kinderen ten Laste</h1>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-8 border border-purple-100">
        <p className="text-lg text-gray-700 leading-relaxed mb-0">
          Kinderen ten laste kunnen de bedrijfsvoorheffing verlagen. Bekijk hieronder het verschil voor een vast voltijds maandloon in {SALARY_PERIOD}.
        </p>
      </div>

      <SalaryCalculator initialGross={3500} />

      <div className="mt-12 prose prose-lg max-w-none">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Hoeveel verhogen kinderen je nettoloon?</h2>
        <p className="text-lg text-gray-600 mb-6">
          Bij de maandelijkse bedrijfsvoorheffing tellen deze bedragen mee als vermindering van de
          jaarlijkse basisbelasting. Ze zijn geen voorspelling van het voordeel op je belastingafrekening.
        </p>

        <div className="overflow-x-auto mb-8">
          <table>
            <thead>
              <tr><th>Kinderen ten laste</th><th>Vermindering op jaarbasis</th><th>Per loonmaand (maximaal)</th></tr>
            </thead>
            <tbody>
              {CHILD_WITHHOLDING_REDUCTION.slice(1).map((amount, index) => (
                <tr key={amount}><td>{index + 1}</td><td>{formatCurrency(amount)}</td><td>{formatCurrency(amount / 12)}</td></tr>
              ))}
            </tbody>
          </table>
          <p>De bedrijfsvoorheffing kan niet lager dan nul worden. Daardoor kan het werkelijke verschil kleiner zijn.</p>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Wat betekent &quot;kind ten laste&quot;?</h2>
        <p className="text-lg text-gray-600 mb-6">
          Een kind is fiscaal ten laste als het:
        </p>
        <ul className="space-y-2 mb-8">
          <li>✓ Jonger is dan 25 jaar (of ouder indien gehandicapt)</li>
          <li>✓ Deel uitmaakt van je gezin (bij je woont)</li>
          <li>✓ Geen of weinig eigen inkomsten heeft (max. €3.690 netto)</li>
          <li>✓ Niet gehuwd of wettelijk samenwonend is</li>
        </ul>

        <div className="bg-amber-50 rounded-xl border-l-4 border-amber-500 p-6 mb-10">
          <div className="flex items-start gap-4">
            <span className="text-4xl">⚠️</span>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Co-ouderschap</h3>
              <p className="text-gray-700 mb-0">
                Bij gescheiden ouders met co-ouderschap (50/50) kan elk kind bij één ouder ten laste zijn. Wie het kind aangeeft, krijgt het fiscale voordeel.
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Voorbeeld: Impact op nettoloon</h2>
        <p className="text-lg text-gray-600 mb-6">
          Voorbeeld: voltijdse bediende met {formatCurrency(example.grossMonthly)} bruto, gehuwd met een partner die ook werkt. De regeling geldt hier voor {SALARY_PERIOD}.
        </p>
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {[{ title: 'Zonder kinderen ten laste', result: withoutChildren }, { title: 'Met twee kinderen ten laste', result: withChildren }].map(({ title, result }) => (
            <div key={title} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mt-0">{title}</h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between"><span>Bruto</span><strong>{formatCurrency(result.grossMonthly)}</strong></div>
                <div className="flex justify-between"><span>RSZ</span><span>- {formatCurrency(result.rszContribution)}</span></div>
                <div className="flex justify-between"><span>Bedrijfsvoorheffing</span><span>- {formatCurrency(result.bedrijfsvoorheffing)}</span></div>
                <div className="flex justify-between"><span>Bijzondere bijdrage SZ</span><span>- {formatCurrency(result.bijzondereBijdrage)}</span></div>
                <div className="flex justify-between border-t pt-2 font-bold"><span>Geschat netto</span><span>{formatCurrency(result.netMonthly)}</span></div>
              </div>
            </div>
          ))}
        </div>
        <p>In dit voorbeeld is de bedrijfsvoorheffing {formatCurrency(withChildren.netMonthly - withoutChildren.netMonthly)} per maand lager als de vermindering aan deze werknemer toegekend is.</p>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Andere fiscale voordelen met kinderen</h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {[
            { emoji: '👶', title: 'Kinderopvang', desc: 'Tot €15,70 per dag aftrekbaar van belastingen voor crèche, kinderdagverblijf of onthaalouder.' },
            { emoji: '🏫', title: 'Schoolkosten', desc: 'Sommige regio\'s geven schooltoelagen. Federaal zijn schoolkosten niet aftrekbaar.' },
            { emoji: '👪', title: 'Alleenstaande ouder', desc: 'Wie aan de voorwaarden voldoet, krijgt vanaf november 2026 een bijkomende vermindering van de bedrijfsvoorheffing.' },
            { emoji: '♿', title: 'Kind met handicap', desc: 'Extra vrijstelling van €1.850 per gehandicapt kind bovenop de gewone kindvrijstelling.' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{item.emoji}</span>
                <h3 className="text-xl font-bold text-gray-900 m-0">{item.title}</h3>
              </div>
              <p className="text-gray-700 mb-0">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-8 text-white shadow-2xl mt-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-3">Bereken je voordeel</h2>
            <p className="text-purple-100 text-lg max-w-2xl mx-auto mb-6">
              Gebruik de calculator hierboven en selecteer het aantal kinderen ten laste om je voordeel te zien.
            </p>
            <Link 
              href="/calculator" 
              className="inline-flex items-center gap-2 bg-white text-purple-700 font-bold px-8 py-4 rounded-xl hover:bg-purple-50 transition-colors shadow-lg text-lg"
            >
              <span>Start Calculator</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
