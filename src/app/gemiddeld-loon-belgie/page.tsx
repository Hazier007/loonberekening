import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import Link from 'next/link';
import { sectors } from '@/lib/sectors';
import { formatCurrency } from '@/lib/salary';

const STATBEL_ENQUETE = 'https://statbel.fgov.be/nl/nieuws/het-gemiddelde-bruto-maandloon-bedraagt-4076-euro';
const STATBEL_REGIOS = 'https://bestat.statbel.fgov.be/bestat/crosstable.xhtml?view=1d6ac3ec-16ff-4bb9-ba33-2b9ebeb547a9';

export const metadata: Metadata = {
  title: 'Gemiddeld loon in België: brutoloon, mediaan en regio',
  description: 'Bekijk het gemiddelde en mediane brutoloon volgens de Statbel-loonenquête van oktober 2022, regionale cijfers en indicatieve brutolonen per sector.',
  alternates: { canonical: '/gemiddeld-loon-belgie' },
};

export default function GemiddeldLoonPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Gemiddeld Loon België' }]} />
      <article className="prose prose-lg max-w-none">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Gemiddeld loon in België</h1>

        <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-8 border border-teal-100">
          <p className="text-lg text-gray-700 leading-relaxed mt-0">
            Volgens de <a href={STATBEL_ENQUETE}>Statbel-loonenquête van oktober 2022</a> bedroeg het gemiddelde brutoloon <strong>€4.076 per maand</strong>. Het mediane brutoloon bedroeg <strong>€3.728 per maand</strong>.
          </p>
          <p className="text-sm text-gray-700 mb-0">
            Dit zijn cijfers over 2022 voor voltijdse werknemers bij ondernemingen met minstens tien werknemers. Niet alle sectoren zitten in de algemene vergelijking. De bedragen zijn bruto en omvatten geen uitzonderlijke premies zoals een dertiende maand of dubbel vakantiegeld.
          </p>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Indicatieve brutolonen per sector</h2>
        <p>
          Dit zijn redactionele referentiebedragen en voorbeeldvorken, geen gemeten sectorgemiddelden of tabellen uit de Statbel-enquête. Een werkelijke loonvork hangt onder meer af van functie en ervaring. Bekijk <Link href="/bronnen">hoe we deze bedragen samenstellen</Link>.
        </p>

        <div className="not-prose overflow-x-auto mb-8">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-teal-700 text-white">
              <tr>
                <th scope="col" className="px-4 py-3 text-left">Sector</th>
                <th scope="col" className="px-4 py-3 text-right">Bruto referentie per maand</th>
                <th scope="col" className="px-4 py-3 text-right">Indicatieve brutovork per maand</th>
              </tr>
            </thead>
            <tbody>
              {sectors.map((s, i) => (
                <tr key={s.slug} className={i % 2 ? 'bg-gray-50' : ''}>
                    <td className="px-4 py-2"><Link href={`/sector/${s.slug}`} className="text-teal-700 hover:underline">{s.name}</Link></td>
                    <td className="px-4 py-2 text-right font-medium">{formatCurrency(s.avgGross)}</td>
                    <td className="px-4 py-2 text-right text-sm text-gray-500">{formatCurrency(s.minGross)} — {formatCurrency(s.maxGross)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Gemiddeld brutoloon per regio</h2>
        <p>
          De <a href={STATBEL_REGIOS}>regiotabel van Statbel</a> groepeert werknemers naar hun werkplek, niet naar hun woonplaats.
        </p>
        <div className="overflow-x-auto">
          <table>
            <caption>Gemiddeld bruto maandloon in oktober 2022</caption>
            <thead><tr><th scope="col">Plaats van tewerkstelling</th><th scope="col">Bruto per maand</th></tr></thead>
            <tbody>
              <tr><th scope="row">Brussels Hoofdstedelijk Gewest</th><td>€4.748</td></tr>
              <tr><th scope="row">Vlaams Gewest</th><td>€4.028</td></tr>
              <tr><th scope="row">Waals Gewest</th><td>€3.794</td></tr>
              <tr><th scope="row">België</th><td>€4.076</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Verschillen naar leeftijd en opleiding</h2>
        <p>
          In dezelfde enquête lagen de gemiddelde brutolonen hoger bij oudere werknemers, vooral bij bedienden. De enquête ziet ook verschillen naar opleidingsniveau. Dat zijn verschillen tussen groepen, geen voorspelling van wat je zelf zult verdienen. Vergelijk je eigen loon liefst met functies die lijken op de jouwe.
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Mediaan of gemiddelde: wat is het verschil?</h2>
        <p>
          De mediaan is het midden als je alle lonen in de steekproef van laag naar hoog zet. Het gemiddelde telt alle lonen op en deelt de som door het aantal werknemers. Heel hoge lonen wegen mee in het gemiddelde, maar veranderen het midden veel minder.
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Hoe verhoud jij je tot het gemiddelde?</h2>
        <p>
          Vergelijk een brutoloon met bovenstaande cijfers als je dezelfde periode en een vergelijkbaar profiel bekijkt. Gebruik onze <Link href="/calculator">bruto-nettocalculator</Link> voor een indicatieve schatting van je nettoloon. Dat nettobedrag hangt onder meer af van je statuut en gezinssituatie; het is geen nationaal gemiddelde.
        </p>
        <ul>
          {sectors.slice(0, 6).map((s) => (
            <li key={s.slug}><Link href={`/sector/${s.slug}`}>{s.name}</Link></li>
          ))}
        </ul>

        <p>
          Of bekijk direct hoeveel netto je overhoudt bij een specifiek brutoloon: <Link href="/loon/3000">€3.000 bruto</Link>, <Link href="/loon/4000">€4.000 bruto</Link>, <Link href="/loon/5000">€5.000 bruto</Link>.
        </p>
      <div className="bg-gradient-to-br from-teal-700 to-teal-900 rounded-2xl p-8 text-white shadow-2xl mt-12"><div className="text-center mb-6"><h2 className="text-3xl font-bold mb-3">Bereken je nettoloon</h2><p className="text-teal-100 text-lg max-w-2xl mx-auto">Gebruik onze gratis calculator voor een indicatieve berekening op basis van je gegevens.</p></div><div className="flex justify-center"><Link href="/calculator" className="inline-flex items-center gap-2 bg-white text-teal-800 font-bold px-8 py-4 rounded-xl hover:bg-teal-50 transition-colors shadow-lg text-lg"><span>Start Calculator</span><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link></div></div></article>
    </div>
  );
}
