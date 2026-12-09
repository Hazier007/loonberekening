import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Bronnen — Loonberekening.be',
  description: 'De officiële Belgische bronnen die Loonberekening.be gebruikt voor RSZ-bijdragen, bedrijfsvoorheffing, minimumloon en werkbonus — en waarvoor we elke bron precies gebruiken.',
  alternates: { canonical: 'https://loonberekening.be/bronnen' },
};

interface Source {
  name: string;
  url: string;
  usage: string;
}

const sources: Source[] = [
  {
    name: 'FOD Financiën — Bedrijfsvoorheffing',
    url: 'https://financien.belgium.be/nl/ondernemingen/personeel_en_loon/bedrijfsvoorheffing',
    usage: 'Achtergrond en sleutelformules voor de bedrijfsvoorheffing. De maandelijkse voorheffing is een voorschot op de belasting, niet de definitieve belastingafrekening.',
  },
  {
    name: 'Belgisch Staatsblad — Bedrijfsvoorheffing vanaf 1 november 2026',
    url: 'https://www.ejustice.just.fgov.be/cgi/article_body.pl?caller=summary&language=fr&numac=2026007167&pub_date=26-10-02',
    usage: 'De aanpassing van de belastingvrije grondslag en de verminderingen voor de gezinssituatie in Bijlage III van het KB/WIB 92. Voor de werkbonus passen we ook het besluit van 24 juli 2026 toe.',
  },
  {
    name: 'RSZ — Sociale werkbonus',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/workers_reductions/workbonus.html',
    usage: 'De bedragen vanaf 1 september 2026 voor luik A en B, met afzonderlijke bedragen voor aangifte aan 100% en 108%.',
  },
  {
    name: 'RSZ — Bijzondere bijdrage sociale zekerheid',
    url: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/special_contributions/other_specialcontributions/specialsocialsecuritycontribution.html',
    usage: 'Schatting van de voorlopige maandelijkse inhouding voor een stabiel kwartaal, niet van de definitieve bijdrage.',
  },
  {
    name: 'Statbel — Lonen en arbeidskosten',
    url: 'https://statbel.fgov.be/nl/themas/werk-opleiding/lonen-en-arbeidskosten',
    usage: 'We toetsen de gemiddelde-loonbedragen op onze sectorpagina’s aan Statbel-cijfers. Dit zijn redactioneel samengestelde, indicatieve bedragen per sector — geen automatische data-feed vanuit Statbel.',
  },
  {
    name: 'FOD Werkgelegenheid, Arbeid en Sociaal Overleg (WASO) — Verloning',
    url: 'https://werk.belgie.be/nl/themas/verloning',
    usage: 'Bron voor onze uitleg over hoe verloning en het minimumloon wettelijk geregeld zijn in België, gebruikt in onze kennisbankartikelen over het minimumloon (GGMMI).',
  },
  {
    name: 'CNT/NAR — Nationale Arbeidsraad',
    url: 'https://cnt-nar.be/nl',
    usage: 'De Nationale Arbeidsraad legt de GGMMI-bedragen (het gewaarborgd gemiddeld minimum maandinkomen, ofwel het minimumloon) vast via collectieve arbeidsovereenkomsten. De bedragen in ons artikel over het minimumloon zijn hierop gebaseerd.',
  },
  {
    name: 'Vlaanderen — Jobbonus',
    url: 'https://www.vlaanderen.be/jobbonus',
    usage: 'Onze calculator berekent de federale werkbonus (een RSZ-korting op laagverdienende lonen), niet de Vlaamse jobbonus — dat is een aparte, regionale premie voor wie in het Vlaams Gewest werkt. In ons artikel over de werkbonus verwijzen we naar deze pagina zodat lezers het onderscheid kunnen maken.',
  },
];

export default function BronnenPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Bronnen' }]} />

      <h1 className="text-4xl font-bold text-gray-900 mb-4">Bronnen</h1>

      <div className="bg-gradient-to-r from-teal-50 to-green-50 rounded-2xl p-6 mb-8 border border-teal-100">
        <p className="text-lg text-gray-700 leading-relaxed mb-0">
          Loonberekening.be baseert zich op publiek beschikbare, officiële Belgische bronnen. Hieronder lees je
          per bron precies waarvoor we die gebruiken. De calculator hieronder gebruikt de regels voor november en december 2026.
        </p>
      </div>

      <div className="space-y-6">
        {sources.map((source) => (
          <div key={source.url} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-1">
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-teal-700 hover:underline">
                {source.name}
              </a>
            </h2>
            <p className="text-sm text-gray-500 mb-3 break-all">{source.url}</p>
            <p className="text-gray-700 mb-0">{source.usage}</p>
          </div>
        ))}
      </div>

      <article className="prose prose-lg max-w-none mt-10">
        <h2 className="text-2xl font-bold text-gray-900">Methodologie</h2>
        <p>
          Onze calculator schat een gewoon, vast voltijds maandloon (zonder voordelen of premies).
          Voor de bedrijfsvoorheffing houdt de berekening rekening met forfaitaire beroepskosten en de fiscale werkbonus.
          Dat maakt het resultaat <strong>indicatief</strong>: voor je exacte nettoloon blijft je loonfiche, je
          sociaal secretariaat of boekhouder de referentie. Meer over wie deze site maakt en hoe we cijfers actueel
          houden vind je op <Link href="/over-ons" className="text-teal-700 underline">onze over-ons pagina</Link>.
        </p>
      </article>
    </div>
  );
}
