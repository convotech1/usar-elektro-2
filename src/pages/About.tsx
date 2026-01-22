import {
  Shield,
  Award,
  Heart,
  Users,
  CheckCircle,
} from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Veiligheid',
      description: 'Veiligheid staat altijd voorop bij al onze werkzaamheden. Wij werken volgens de laatste normen en voorschriften.',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Ervaring',
      description: 'Onze ervaren elektriciens hebben jarenlange expertise in het vakgebied en leveren vakkundig werk.',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Betrouwbaarheid',
      description: 'U kunt op ons rekenen. Afspraken worden nagekomen en wij staan voor ons werk.',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Klanttevredenheid',
      description: 'Uw tevredenheid is onze prioriteit. Wij werken niet af voordat u volledig tevreden bent.',
    },
  ];

  const qualities = [
    'Gecertificeerde elektriciens',
    'Werk volgens NEN 1010 normen',
    'Transparante prijsafspraken',
    'Garantie op werkzaamheden',
    'Duurzame oplossingen',
    'Professionele werkwijze',
  ];

  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-4">
              Over Usar Elektra
            </h1>
            <p className="text-xl text-white/95 leading-relaxed">
              De specialist in elektrische installaties. Wij staan voor kwaliteit, veiligheid
              en betrouwbaarheid in al onze werkzaamheden.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 p-12 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Wie zijn wij?
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p>
                  Usar Elektra is een professioneel installatiebedrijf gespecialiseerd in
                  elektrische installaties, inspecties en verzwaringen. Met passie en vakmanschap
                  werken wij aan elk project, groot of klein.
                </p>
                <p>
                  Wij zijn gespecialiseerd in het verzwaren van hoofdzekeringen, het vervangen
                  van oude zekeringen naar moderne automaten, en het installeren van complete
                  moderne meterkasten. Ook voor bedrijfspanden bieden wij complete
                  elektrotechnische oplossingen.
                </p>
                <p>
                  Ons team bestaat uit ervaren en gecertificeerde elektriciens die met zorg en
                  aandacht werken aan uw installatie. Veiligheid, kwaliteit en klanttevredenheid
                  staan bij ons altijd voorop.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Onze Kernwaarden
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-6 hover:border-brand-orange hover:shadow-lg transition-all"
                  >
                    <div className="w-14 h-14 bg-orange-100 text-brand-orange rounded-lg flex items-center justify-center mb-4">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission and Qualities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Onze Missie
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Wij willen de meest betrouwbare specialist zijn op het gebied van elektrische
                  installaties in Nederland. Door continu te investeren in kennis, kwaliteit en
                  veiligheid streven wij ernaar om elke klant te voorzien van een veilige en
                  moderne elektrische installatie.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Veiligheid, efficiëntie en duurzaamheid staan centraal in alles wat wij doen.
                  Wij blijven ons ontwikkelen en passen de nieuwste technieken en normen toe om
                  u de beste service te kunnen bieden.
                </p>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Onze Kwaliteiten
                </h3>
                <div className="space-y-3">
                  {qualities.map((quality, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-brand-orange flex-shrink-0" />
                      <span className="text-gray-700">{quality}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-brand-orange rounded-lg p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Klaar om met ons samen te werken?
            </h2>
            <p className="text-lg md:text-xl mb-8 text-white/95 leading-relaxed">
              Ervaar zelf de kwaliteit en professionaliteit van Usar Elektra. Neem vandaag nog
              contact met ons op voor een vrijblijvende offerte of advies.
            </p>
            <a
              href="mailto:Usarelektranl@hotmail.com"
              className="inline-flex items-center space-x-2 bg-white text-brand-orange px-8 py-4 rounded-md font-semibold hover:bg-gray-50 transition-colors"
            >
              <span>Neem Contact Op</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
