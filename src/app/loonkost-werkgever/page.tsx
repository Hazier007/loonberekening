import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import Link from 'next/link';
import { calculateSalary, getDefaultInput, SALARY_PERIOD } from '@/lib/salary';

const EMPLOYER_RSZ = 0.25; // patronale RSZ, afgerond, vóór structurele vermindering
const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
const netFor = (gross: number) => calculateSalary({ ...getDefaultInput(), grossMonthly: gross }).netMonthly;
const net3000 = netFor(3000);

export const metadata: Metadata = {
  title: 'Loonkost werkgever 2026: bruto × 1,25 tot 1,36 + rekenvoorbeeld',
  description: 'Brutoloon en werkgeversbijdragen samen komen in België vaak neer op ongeveer 125% van het brutoloon vóór verminderingen. Rekenvoorbeeld voor €3.000 bruto, met en zonder extralegale voordelen.',
};

export default function LoonkostWerkgeverPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Loonkost Werkgever' }]} />
      <article className="prose prose-lg max-w-none">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Loonkost werkgever 2026: wat kost een werknemer echt?</h1>

        <div className="not-prose bg-white border-l-4 border-teal-600 rounded-r-xl p-5 mb-6 shadow-sm">
          <p className="text-gray-800 m-0">
            <strong>Kort antwoord:</strong> reken op <strong>brutoloon × 1,25</strong> voor loon plus patronale RSZ, en op ongeveer <strong>brutoloon × 1,36</strong> als je verzekeringen, maaltijdcheques en groepsverzekering meetelt. Een werknemer met €3.000 bruto kost zo’n €3.750 tot €4.090 per maand in dit voorbeeld. Voor een alleenstaande bediende zonder kinderen of voordelen is het geschatte nettoloon {eur(net3000)} ({SALARY_PERIOD}).
          </p>
        </div>

        <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-8 border border-teal-100"><p className="text-lg text-gray-700 leading-relaxed mb-0">
          Het brutoloon dat een werknemer ontvangt, is slechts een deel van de totale kost voor de werkgever. In België betaalt de werkgever bovenop het bruto nog aanzienlijke sociale bijdragen, verzekeringen en andere kosten. De totale loonkost kan tot <strong>130-140%</strong> van het brutoloon bedragen. In dit artikel bespreken we alle componenten van de loonkost.
        </p></div>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Overzicht loonkost</h2>
        <p>De totale loonkost voor een werkgever bestaat uit meerdere componenten:</p>

        <h3>1. Het brutoloon</h3>
        <p>
          Dit is het basissalaris dat overeengekomen is in de arbeidsovereenkomst. Het brutoloon is het vertrekpunt voor alle berekeningen.
        </p>

        <h3>2. Werkgeversbijdragen RSZ (~25%)</h3>
        <p>
          Bovenop het brutoloon betaalt de werkgever <strong>patronale RSZ-bijdragen</strong> van ongeveer 25% van het brutoloon. Het exacte percentage omvat:
        </p>
        <ul>
          <li>Basisbijdrage: 19,88%</li>
          <li>Loonmatigingsbijdrage: 5,67%</li>
          <li>Diverse andere bijdragen (afhankelijk van sector)</li>
        </ul>
        <p>
          Totaal komt dit neer op circa 25% van het brutoloon, hoewel er voor sommige werkgevers verminderingen bestaan (structurele vermindering, doelgroepverminderingen).
        </p>

        <h3>3. Verplichte verzekeringen</h3>
        <ul>
          <li><strong>Arbeidsongevallenverzekering:</strong> 0,3% tot 10% (afhankelijk van sector en risico)</li>
          <li><strong>Sectorale bijdragen:</strong> Afhankelijk van het paritaire comité</li>
        </ul>

        <h3>4. Extralegale voordelen</h3>
        <p>De meeste werkgevers bieden ook extralegale voordelen aan:</p>
        <ul>
          <li><strong>Maaltijdcheques:</strong> Sinds 1 januari 2026 bedraagt de werkgeversbijdrage voor de <a href="https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/salary/particularcases/lunchcheques/salaryfeatures.html">RSZ-vrijstelling</a> maximaal €8,91 per cheque, met minstens €1,09 ten laste van de werknemer. Het werkelijke bedrag volgt uit de <a href="https://werk.belgie.be/nl/themas/verloning/maaltijdcheques">toepasselijke overeenkomst</a>.</li>
          <li><strong>Groepsverzekering:</strong> Gemiddeld 3-5% van het brutoloon</li>
          <li><strong>Hospitalisatieverzekering:</strong> €500-1.500 per jaar</li>
          <li><strong>Bedrijfswagen + tankkaart:</strong> €500-1.200 per maand</li>
          <li><strong>Ecocheques:</strong> Tot €250 per jaar</li>
        </ul>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Voorbeeldberekening: totale loonkost</h2>
        <p>Dit is een rekenvoorbeeld bij €3.000 bruto per maand. Voor maaltijdcheques rekenen we met €6,90 werkgeversbijdrage per cheque en 20 cheques per maand: €138 per maand, of €1.656 per jaar bij gelijkblijvende aantallen.</p>
        <table>
          <thead><tr><th>Kostenpost</th><th>Maandelijks</th><th>Jaarlijks</th></tr></thead>
          <tbody>
            <tr><td>Brutoloon</td><td>€3.000</td><td>€36.000</td></tr>
            <tr><td>Patronale RSZ (~25%)</td><td>€750</td><td>€9.000</td></tr>
            <tr><td>Arbeidsongevallenverzekering</td><td>€30</td><td>€360</td></tr>
            <tr><td>Maaltijdcheques (werkgeversdeel)</td><td>€138</td><td>€1.656</td></tr>
            <tr><td>Groepsverzekering</td><td>€90</td><td>€1.080</td></tr>
            <tr><td>Hospitalisatieverzekering</td><td>€83</td><td>€1.000</td></tr>
            <tr><td><strong>Totale loonkost</strong></td><td><strong>€4.091</strong></td><td><strong>€49.096</strong></td></tr>
          </tbody>
        </table>
        <p>
          De totale loonkost bedraagt in dit voorbeeld <strong>136%</strong> van het brutoloon. De werknemer ontvangt netto {eur(net3000)} ({Math.round((net3000 / 3000) * 100)}% van bruto, alleenstaande zonder kinderen), terwijl de werkgever €4.091 betaalt. Het verschil omvat werkgeverskosten en de inhoudingen op het brutoloon.
        </p>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Loonkost per brutoloon</h2>
        <p>
          Loonkost hieronder = brutoloon + ongeveer 25% patronale RSZ, zonder extralegale voordelen en vóór verminderingen. Het nettoloon is geschat voor een alleenstaande bediende zonder kinderen of voordelen ({SALARY_PERIOD}).
        </p>
        <table>
          <thead><tr><th>Bruto</th><th>Werkgevers-RSZ (~25%)</th><th>Loonkost (× 1,25)</th><th>Netto werknemer</th></tr></thead>
          <tbody>
            {[2000, 2500, 3000, 3500, 4000, 5000].map((gross) => (
              <tr key={gross}>
                <td>{eur(gross)}</td>
                <td>{eur(gross * EMPLOYER_RSZ)}</td>
                <td>{eur(gross * (1 + EMPLOYER_RSZ))}</td>
                <td>{eur(netFor(gross))}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">Verminderingen voor werkgevers</h2>
        <p>De Belgische overheid biedt verschillende verminderingen aan om de loonkost te drukken:</p>

        <h3>Structurele vermindering</h3>
        <p>
          Elke werkgever in de private sector geniet automatisch van een structurele vermindering van de patronale RSZ-bijdragen. Het bedrag hangt af van het brutoloon en is vooral significant bij lage en hoge lonen.
        </p>

        <h3>Doelgroepverminderingen</h3>
        <ul>
          <li><strong>Eerste werknemer:</strong> Nieuwe werkgevers die aan de voorwaarden voldoen, kunnen sinds 1 juli 2026 een <a href="https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/structuralreduction_targetgroupreductions/firstengagments.html">RSZ-vermindering</a> krijgen van maximaal €2.000 per kwartaal. Dat is geen automatische vrijstelling.</li>
          <li><strong>Jonge werknemers:</strong> Vermindering voor werknemers onder 26 met een laag loon</li>
          <li><strong>Oudere werknemers:</strong> Vermindering voor 55+ werknemers</li>
          <li><strong>Langdurig werklozen:</strong> Activeringsmaatregelen met RSZ-vermindering</li>
        </ul>

        <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">België: duurste arbeidsmarkt?</h2>
        <p>
          België behoort tot de landen met de hoogste loonkosten in de Europese Unie. De combinatie van relatief hoge bruto lonen én hoge werkgeversbijdragen maakt arbeid duur. Dit is een belangrijke reden waarom het debat over loonkostcompetitiviteit in België voortdurend terugkomt.
        </p>
        <p>
          Gemiddelde loonkost per uur in de EU (2024):
        </p>
        <ul>
          <li><strong>België:</strong> €43,50</li>
          <li><strong>Duitsland:</strong> €41,30</li>
          <li><strong>Frankrijk:</strong> €40,80</li>
          <li><strong>Nederland:</strong> €39,40</li>
          <li><strong>EU-gemiddelde:</strong> €31,80</li>
        </ul>

        <p>
          Bereken je eigen nettoloon met onze <Link href="/calculator">gratis calculator</Link>, of lees meer over de <Link href="/rsz-bijdrage">RSZ-bijdrage</Link> en <Link href="/belastingschijven-belgie">belastingschijven</Link>.
        </p>
      <div className="bg-gradient-to-br from-teal-700 to-teal-900 rounded-2xl p-8 text-white shadow-2xl mt-12"><div className="text-center mb-6"><h2 className="text-3xl font-bold mb-3">Bereken je nettoloon</h2><p className="text-teal-100 text-lg max-w-2xl mx-auto">Gebruik onze gratis calculator voor een gedetailleerde berekening op maat van jouw situatie.</p></div><div className="flex justify-center"><Link href="/calculator" className="inline-flex items-center gap-2 bg-white text-teal-800 font-bold px-8 py-4 rounded-xl hover:bg-teal-50 transition-colors shadow-lg text-lg"><span>Start Calculator</span><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link></div></div></article>
    </div>
  );
}
