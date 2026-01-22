import {
  CheckCircle,
  Gauge,
  Wrench,
  Building2,
  ArrowRight,
  Zap,
  Box,
} from 'lucide-react';

export default function Projects() {
  const projectImages = [
    {
      title: 'Moderne Meterkast Installatie',
      description: 'Professionele installatie met ABB en HAFONORM componenten',
      category: 'Meterkast',
      image: '/meterkast-1.jpg',
    },
    {
      title: 'Tesla Wall Connector',
      description: 'Installatie Tesla laadpaal voor elektrisch rijden',
      category: 'Laadpaal',
      image: '/tesla-laadpaal.jpg',
    },
    {
      title: 'EVBOX Laadstation',
      description: 'EVBOX laadstation installatie met vakkundige bedrading',
      category: 'Laadpaal',
      image: '/evbox-laadpaal.jpg',
    },
    {
      title: 'Complete Groepenkast',
      description: 'Nieuwe groepenkast met overzichtelijke indeling en professionele afwerking',
      category: 'Meterkast',
      image: '/meterkast-2.jpg',
    },
  ];

  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-4">
              Onze Projecten
            </h1>
            <p className="text-xl text-white/95 leading-relaxed">
              Een overzicht van enkele projecten die wij met succes hebben uitgevoerd.
              Kwaliteit en vakmanschap in de praktijk.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Project - Enfes Pyramide */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="bg-brand-orange px-8 py-6">
                <div className="flex items-center space-x-3 mb-2">
                  <Building2 className="w-8 h-8 text-white" />
                  <h2 className="text-3xl font-bold text-white">
                    Enfes Pyramide
                  </h2>
                </div>
                <p className="text-white/90">
                  Verzwaring hoofdzekeringen en modernisatie elektrische installatie
                </p>
              </div>

              <div className="p-12">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Project Omschrijving</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Na de inspectie bij Enfes Pyramide hebben we de hoofdzekeringen verzwaard en de
                    oude hoofdzekeringen vervangen naar automaten. Dit project omvatte een volledige
                    modernisatie van de elektrische installatie om te voldoen aan de huidige
                    veiligheidseisen en energiebehoefte.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <div className="flex items-center space-x-3 mb-4">
                      <Gauge className="w-6 h-6 text-brand-orange" />
                      <h4 className="font-bold text-gray-900">Uitgevoerde Werkzaamheden</h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        'Professionele inspectie van de bestaande installatie',
                        'Verzwaring van de hoofdzekeringen',
                        'Vervangen oude zekeringen naar moderne automaten',
                        'Installatie aardlekautomaten',
                        'Keuring en certificering na voltooiing',
                      ].map((item, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <div className="flex items-center space-x-3 mb-4">
                      <Wrench className="w-6 h-6 text-brand-orange" />
                      <h4 className="font-bold text-gray-900">Resultaten</h4>
                    </div>
                    <ul className="space-y-3">
                      {[
                        'Verhoogde capaciteit elektrische installatie',
                        'Verbeterde veiligheid en betrouwbaarheid',
                        'Voldoet aan alle huidige normen',
                        'Moderne en overzichtelijke installatie',
                        'Tevreden klant met veilige installatie',
                      ].map((item, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Gerealiseerde Projecten
              </h2>
              <p className="text-lg text-gray-600">
                Een selectie van onze recent voltooide installaties en werkzaamheden.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projectImages.map((project, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-brand-orange hover:shadow-lg transition-all group"
                >
                  <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="inline-block bg-white text-brand-orange text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 bg-white">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-orange-50 border border-orange-200 rounded-lg p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Meer projecten bekijken?
                  </h3>
                  <p className="text-gray-700">
                    Wij hebben vele tevreden klanten geholpen met professionele elektrotechnische installaties.
                    Van moderne meterkasten tot laadpalen voor elektrisch rijden.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:0629469383"
                    className="inline-flex items-center justify-center px-6 py-3 bg-brand-orange text-white rounded-md font-semibold hover:bg-brand-orange-dark transition-colors whitespace-nowrap"
                  >
                    Bel Ons
                  </a>
                  <a
                    href="mailto:Usarelektranl@hotmail.com"
                    className="inline-flex items-center justify-center px-6 py-3 bg-white text-brand-orange border-2 border-brand-orange rounded-md font-semibold hover:bg-orange-50 transition-colors whitespace-nowrap"
                  >
                    Mail Ons
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Onze Specialisaties
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Box className="w-8 h-8" />,
                  title: 'Meterkasten',
                  desc: 'Moderne installaties met ABB, Schneider en andere A-merken',
                },
                {
                  icon: <Zap className="w-8 h-8" />,
                  title: 'Laadpalen',
                  desc: 'Tesla, EVBOX en andere laadstations voor elektrisch rijden',
                },
                {
                  icon: <Gauge className="w-8 h-8" />,
                  title: 'Verzwaringen',
                  desc: 'Professionele verzwaring van hoofdzekeringen en installaties',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-gray-200 p-6 text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-brand-orange rounded-lg mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-brand-orange rounded-lg p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Heeft u ook een project?
            </h2>
            <p className="text-lg md:text-xl mb-8 text-white/95 leading-relaxed">
              Of het nu gaat om een inspectie, verzwaring of complete installatie - wij denken
              graag met u mee en zorgen voor een professionele uitvoering.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:Usarelektranl@hotmail.com"
                className="inline-flex items-center justify-center space-x-2 bg-white text-brand-orange px-8 py-4 rounded-md font-semibold hover:bg-gray-50 transition-colors"
              >
                <span>Vraag Offerte Aan</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="tel:0629469383"
                className="inline-flex items-center justify-center space-x-2 bg-transparent text-white px-8 py-4 rounded-md font-semibold hover:bg-white/10 transition-colors border-2 border-white"
              >
                <span>Bel Direct</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
