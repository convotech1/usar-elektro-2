import {
  Zap,
  Shield,
  Clock,
  Award,
  Phone,
  CheckCircle,
  Gauge,
  FileCheck,
  Wrench,
  Building2,
  ArrowRight,
  Mail,
  Settings,
  Box,
  Camera,
} from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const services = [
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: 'Inspections',
      description: 'Conform NEN normen',
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'Onderhoud',
      description: 'Betrouwbaar, Vakkundig',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Installatie',
      description: 'Professioneel, Veilig',
    },
    {
      icon: <Box className="w-8 h-8" />,
      title: 'Meterkasten',
      description: 'Modern, Overzichtelijk',
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Electra Housing',
      description: 'Compleet, Duurzaam',
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: 'Beveiligingscamera\'s',
      description: 'Veilig, Betrouwbaar',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Clean Corporate Style */}
      <section className="relative bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/img_3775.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-orange/90 to-brand-orange-dark/90" />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                De specialist in elektrische installaties
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/95 leading-relaxed">
                Ervaren specialisten in elektrische installaties, inspecties en verzwaringen.
                Van moderne meterkasten tot complete bedrijfsinstallaties.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center space-x-2 bg-white text-brand-orange px-8 py-4 rounded-md font-semibold hover:bg-gray-50 transition-colors text-lg"
                >
                  <span>Vraag Offerte Aan</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="tel:0629469383"
                  className="inline-flex items-center justify-center space-x-2 bg-transparent text-white px-8 py-4 rounded-md font-semibold hover:bg-white/10 transition-colors border-2 border-white text-lg"
                >
                  <Phone className="w-5 h-5" />
                  <span>06-29469383</span>
                </a>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="rounded-lg overflow-hidden shadow-2xl border-4 border-white/20">
                <img
                  src="/img_3787_(2).jpeg"
                  alt="Usar Elektra specialist aan het werk bij meterkast installatie"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { icon: <Shield className="w-6 h-6" />, title: 'Veiligheid', desc: 'Volgens laatste normen' },
              { icon: <Award className="w-6 h-6" />, title: 'Ervaring', desc: 'Professioneel vakmanschap' },
              { icon: <Clock className="w-6 h-6" />, title: 'Betrouwbaar', desc: 'Afspraken nakomen' },
              { icon: <CheckCircle className="w-6 h-6" />, title: 'Kwaliteit', desc: 'Garantie op werk' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 text-brand-orange rounded-lg mb-3">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Onze Diensten
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Van inspections en onderhoud tot complete installaties, meterkasten en beveiligingscamera's.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:border-brand-orange hover:shadow-lg transition-all text-center"
                >
                  <div className="w-14 h-14 bg-orange-100 text-brand-orange rounded-lg flex items-center justify-center mx-auto mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>

            <div className="text-center mb-8">
              <div className="inline-flex items-center space-x-2 bg-orange-50 border border-orange-200 px-6 py-3 rounded-lg">
                <Shield className="w-5 h-5 text-brand-orange" />
                <p className="text-sm font-semibold text-gray-900">
                  Al ons werk wordt uitgevoerd volgens NEN normen
                </p>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => onNavigate('services')}
                className="inline-flex items-center space-x-2 text-brand-orange font-semibold hover:text-brand-orange-dark transition-colors"
              >
                <span>Bekijk alle diensten</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Waarom kiezen voor Usar Elektra?
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Wij zijn gespecialiseerd in het veilig en professioneel uitvoeren van elektrische
                  installaties, inspecties en verzwaringen. Met ervaring, vakmanschap en oog voor
                  detail zorgen wij voor betrouwbare elektra oplossingen.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    'Ervaren elektriciens',
                    'Veiligheid voorop',
                    'Duurzame oplossingen',
                    'Betrouwbaar en efficiënt',
                    'Transparante prijzen',
                    'Klanttevredenheid',
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-brand-orange flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center space-x-2 text-brand-orange font-semibold hover:text-brand-orange-dark transition-colors"
                >
                  <span>Meer over ons</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Phone className="w-5 h-5 text-brand-orange" />
                      <span className="text-sm font-semibold text-gray-900">Telefoon</span>
                    </div>
                    <div className="space-y-1 ml-8">
                      <a
                        href="tel:0629469383"
                        className="block text-lg font-semibold text-brand-orange hover:text-brand-orange-dark"
                      >
                        06-29469383
                      </a>
                      <a
                        href="tel:0614357539"
                        className="block text-lg font-semibold text-brand-orange hover:text-brand-orange-dark"
                      >
                        06-14357539
                      </a>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Mail className="w-5 h-5 text-brand-orange" />
                      <span className="text-sm font-semibold text-gray-900">E-mail</span>
                    </div>
                    <a
                      href="mailto:Usarelektranl@hotmail.com"
                      className="ml-8 text-brand-orange hover:text-brand-orange-dark break-all"
                    >
                      Usarelektranl@hotmail.com
                    </a>
                  </div>
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <Clock className="w-5 h-5 text-brand-orange" />
                      <span className="text-sm font-semibold text-gray-900">Openingstijden</span>
                    </div>
                    <div className="ml-8 text-sm text-gray-700 space-y-1">
                      <p>Ma - Vr: 08:00 - 18:00</p>
                      <p>Za: 09:00 - 14:00</p>
                      <p>Zo: Gesloten</p>
                    </div>
                  </div>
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
              Heeft u een elektricien nodig?
            </h2>
            <p className="text-lg md:text-xl mb-8 text-white/95 leading-relaxed">
              Neem vandaag nog contact met ons op voor een vrijblijvende offerte of advies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center space-x-2 bg-white text-brand-orange px-8 py-4 rounded-md font-semibold hover:bg-gray-50 transition-colors"
              >
                <span>Vraag Offerte Aan</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="tel:0629469383"
                className="inline-flex items-center justify-center space-x-2 bg-transparent text-white px-8 py-4 rounded-md font-semibold hover:bg-white/10 transition-colors border-2 border-white"
              >
                <Phone className="w-5 h-5" />
                <span>Bel Direct</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
