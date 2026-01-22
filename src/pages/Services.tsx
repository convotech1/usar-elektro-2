import {
  FileCheck,
  Gauge,
  Wrench,
  Box,
  Lightbulb,
  Cable,
  Building2,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: 'Inspectie van Elektrische Installaties',
      description: 'Professionele en grondige inspectie van uw volledige elektrische installatie volgens de laatste normen en voorschriften.',
      features: [
        'Controle van alle schakelingen',
        'Veiligheidscontrole stopcontacten en schakelaars',
        'Beoordeling meterkast en aardlekschakelaars',
        'Uitgebreid inspectie rapport met advies',
        'Conform NEN 1010 normen',
      ],
    },
    {
      icon: <Gauge className="w-8 h-8" />,
      title: 'Verzwaren Hoofdzekeringen',
      description: 'Veilige verzwaring van hoofdzekeringen wanneer uw huidige capaciteit niet meer voldoet aan uw energiebehoefte.',
      features: [
        'Professionele beoordeling huidige capaciteit',
        'Advies over benodigde verzwaring',
        'Uitvoering volgens veiligheidsvoorschriften',
        'Afstemming met netbeheerder',
        'Keuring na voltooiing',
      ],
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Vervangen Oude Zekeringen naar Automaten',
      description: 'Moderniseer uw installatie door het vervangen van verouderde zekeringen naar veilige en betrouwbare automaten.',
      features: [
        'Vervanging oude smeltpatronen',
        'Installatie moderne aardlekautomaten',
        'Verhoogde veiligheid en gebruiksgemak',
        'Minder storingen en uitval',
        'Voldoet aan moderne eisen',
      ],
    },
    {
      icon: <Box className="w-8 h-8" />,
      title: 'Moderne Meterkasten',
      description: 'Installatie van complete nieuwe meterkasten met alle moderne voorzieningen en veiligheidsmaatregelen.',
      features: [
        'Nieuwe meterkast volgens NEN 1010',
        'Aardlekschakelaars en hoofdschakelaars',
        'Overzichtelijke indeling en etikettering',
        'Uitbreidingsmogelijkheden',
        'Nette afwerking',
      ],
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Energiezuinige Verlichting',
      description: 'Advisering en installatie van energiezuinige LED verlichting voor binnen en buiten.',
      features: [
        'LED verlichting installatie',
        'Dimbare oplossingen',
        'Energiebesparing tot 80%',
        'Lange levensduur',
        'Advies op maat',
      ],
    },
    {
      icon: <Cable className="w-8 h-8" />,
      title: 'Haspel Stopcontacten',
      description: 'Installatie van kabelhaspels en extra stopcontacten voor flexibel stroomgebruik binnen en buiten.',
      features: [
        'Montage kabelhaspels',
        'Extra stopcontacten plaatsen',
        'Binnen en buiten oplossingen',
        'Waterdichte buitenstopcontacten',
        'Veilige bedrading',
      ],
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Bedrijfspanden & Zakelijke Elektra',
      description: 'Complete elektrotechnische oplossingen voor bedrijven, kantoren, winkels en industriële ruimtes.',
      features: [
        'Installaties voor bedrijfspanden',
        'Krachtstroomaansluitingen',
        'Verlichting en noodverlichting',
        'Periodieke keuringen',
        'Onderhoudscontracten',
      ],
    },
  ];

  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-4">
              Onze Diensten
            </h1>
            <p className="text-xl text-white/95 leading-relaxed">
              Usar Elektra biedt een compleet pakket aan elektrische diensten. Van inspecties en
              verzwaringen tot moderne installaties voor particulier en zakelijk.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto space-y-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-8 hover:border-brand-orange hover:shadow-lg transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="w-16 h-16 bg-orange-100 text-brand-orange rounded-lg flex items-center justify-center flex-shrink-0">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-700 mb-6 leading-relaxed">{service.description}</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3 text-gray-700">
                          <CheckCircle className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Onze Werkwijze
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: '1',
                  title: 'Contact',
                  desc: 'Neem contact op via telefoon of e-mail',
                },
                {
                  step: '2',
                  title: 'Inspectie',
                  desc: 'Wij komen langs voor een gratis inspectie en advies',
                },
                {
                  step: '3',
                  title: 'Offerte',
                  desc: 'U ontvangt een heldere offerte',
                },
                {
                  step: '4',
                  title: 'Uitvoering',
                  desc: 'Professionele uitvoering van het werk',
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-brand-orange text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-brand-orange rounded-lg p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Staat uw vraag er niet bij?
            </h2>
            <p className="text-lg md:text-xl mb-8 text-white/95 leading-relaxed">
              Heeft u een specifieke vraag of wens? Neem gerust contact met ons op.
              Wij denken graag met u mee voor een passende oplossing.
            </p>
            <a
              href="mailto:Usarelektranl@hotmail.com"
              className="inline-flex items-center space-x-2 bg-white text-brand-orange px-8 py-4 rounded-md font-semibold hover:bg-gray-50 transition-colors"
            >
              <span>Neem Contact Op</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
