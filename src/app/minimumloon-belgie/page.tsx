import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Minimumloon België: €2.233,61 vanaf 1 juli 2026',
  description: 'Vanaf 1 juli 2026 bedraagt het Belgische GGMMI €2.233,61 bruto per maand voor voltijds werk. Wat telt mee en hoe controleer je je sectorloon?',
};

const tabel = 'https://cnt-nar.be/sites/default/files/documents/fr/Tableau-Tabel-Montants%20CCT-CAO%20Bedragen-2026-07-01.pdf#page=1';
const historiek = [
  ['1 juli 2026', '€2.233,61'],
  ['1 april 2026', '€2.189,81'],
  ['1 januari 2026', '€2.154,11'],
  ['1 februari 2025', '€2.111,89'],
  ['1 mei 2024', '€2.070,48'],
  ['1 april 2024', '€2.029,88'],
];

export default function MinimumloonPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Minimumloon België' }]} />
      <article className="prose prose-lg max-w-none">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Minimumloon in België vanaf 1 juli 2026</h1>
        <div className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 mb-8 border border-teal-100">
          <p className="text-lg text-gray-700 mt-0">
            Vanaf 1 juli 2026 bedraagt het gewaarborgd gemiddeld minimummaandinkomen (GGMMI)
            in België <strong>€2.233,61 bruto per maand</strong>. Dat is de nationale ondergrens
            voor voltijdse werknemers vanaf 18 jaar in de privésector die onder cao nr. 43 vallen.
          </p>
          <a href={tabel}>Nationale Arbeidsraad: bedragen van cao nr. 43 (pdf, p. 1)</a>
        </div>

        <h2>Waarom kan je basisloon anders zijn?</h2>
        <p>
          Het GGMMI is een gemiddeld inkomen, geen minimumbasisloon dat elke maand op je loonbrief
          moet staan. Een eindejaarspremie of dertiende maand kan onder voorwaarden meetellen.
          Kijk dus ook naar de periode waarop die premie betrekking heeft. De{' '}
          <a href="https://cnt-nar.be/nl/thema-dossiers/minimumloon">Nationale Arbeidsraad</a> legt uit hoe cao nr. 43 werkt.
        </p>
        <p>
          Je sector kan een hoger minimumloon opleggen. Zoek het nummer van je paritair comité op je loonbrief
          en controleer bij de{' '}
          <a href="https://werk.belgie.be/nl/themas/verloning/minimumlonen-paritair-subcomite">FOD Werkgelegenheid</a>{' '}
          welk barema bij je functie en ervaring hoort. Bekijk ook de loongidsen voor de{' '}
          <Link href="/sector/bouw">bouw</Link>, de <Link href="/sector/industrie">industrie</Link> en de{' '}
          <Link href="/sector/it-software">IT-sector</Link>.
        </p>

        <h2>Historiek van het GGMMI: april 2024 tot juli 2026</h2>
        <p>Het bedrag verandert door sociale akkoorden en <Link href="/indexatie-lonen">indexatie</Link>.</p>
        <table>
          <thead><tr><th scope="col">Vanaf</th><th scope="col">Bruto per maand (voltijds)</th></tr></thead>
          <tbody>
            {historiek.map(([datum, bedrag]) => (
              <tr key={datum}><th scope="row" className="text-left font-normal">{datum}</th><td>{bedrag}</td></tr>
            ))}
          </tbody>
        </table>
        <p>Bron: <a href={tabel}>NAR-bedragentabel van 1 juli 2026</a>.</p>

        <h2>Hoeveel hou je netto over?</h2>
        <p>
          Er is geen vast nettobedrag. Je sociale bijdragen, eventuele <Link href="/werkbonus">werkbonus</Link> en
          bedrijfsvoorheffing spelen mee. Ook je gezinssituatie maakt een verschil.
          Gebruik je eigen brutomaandloon voor een schatting, niet automatisch het GGMMI.
        </p>

        <h2>Veelgestelde vragen over het minimumloon vanaf 1 juli 2026</h2>
        <h3>Stijgt het GGMMI na een jaar dienst?</h3>
        <p>
          Nee. Sinds 1 april 2022 geldt voor gewone werknemers vanaf 18 jaar onder cao nr. 43 één nationaal bedrag,
          zonder aparte trappen voor leeftijd of anciënniteit. Je sectorbarema kan wel stijgen met je ervaring.
        </p>
        <h3>Welk minimumloon geldt voor studenten en jongeren?</h3>
        <p>
          Controleer eerst de afspraken in je sector. Voor minderjarigen en studenten onder 21 jaar met een
          studentenovereenkomst kan cao nr. 50 gelden. Bij alternerend leren is het type overeenkomst bepalend.
          Lees de <a href="https://werk.belgie.be/nl/themas/verloning/loon">regels voor jongeren bij de FOD Werkgelegenheid</a>.
        </p>
        <p>
          De 650 uur per jaar gaan over sociale bijdragen, niet over je minimumloon.
          Binnen dat pakket betaal je als jobstudent onder de geldende voorwaarden een solidariteitsbijdrage
          van 2,71% van je brutoloon. Zie <a href="https://www.studentatwork.be/nl/je-loon-en-voordelen.html">Student at Work (RSZ)</a>.
        </p>
        <h3>Wat als mijn loon lager ligt dan €2.233,61?</h3>
        <p>
          Eén loonbrief volstaat niet om te besluiten dat je te weinig krijgt. Controleer je arbeidsduur en
          je sectorbarema. Vraag je werkgever welke premies meetellen en hoe het gemiddelde werd berekend.
          Je werkgever moet de toepasselijke minima respecteren.
        </p>
      <div className="bg-gradient-to-br from-teal-700 to-teal-900 rounded-2xl p-8 text-white shadow-2xl mt-12"><div className="text-center mb-6"><h2 className="text-3xl font-bold mb-3">Bereken je nettoloon</h2><p className="text-teal-100 text-lg max-w-2xl mx-auto">Gebruik onze gratis calculator voor een gedetailleerde berekening op maat van jouw situatie.</p></div><div className="flex justify-center"><Link href="/calculator" className="inline-flex items-center gap-2 bg-white text-teal-800 font-bold px-8 py-4 rounded-xl hover:bg-teal-50 transition-colors shadow-lg text-lg"><span>Start Calculator</span><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link></div></div></article>
    </div>
  );
}