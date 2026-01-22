import { Phone, Mail, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-brand-orange to-brand-orange-dark text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold mb-4">
              Neem Contact Op
            </h1>
            <p className="text-xl text-white/95 leading-relaxed">
              Heeft u vragen over onze diensten of wilt u een offerte aanvragen? Neem gerust
              contact met ons op. Wij staan voor u klaar!
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {/* Contact Cards */}
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <Phone className="w-8 h-8 text-brand-orange mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-4">Telefoon</h3>
                <div className="space-y-2">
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
                <p className="text-sm text-gray-600 mt-4">
                  Ma - Vr: 08:00 - 18:00<br />
                  Za: 09:00 - 14:00
                </p>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <Mail className="w-8 h-8 text-brand-orange mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-4">E-mail</h3>
                <a
                  href="mailto:Usarelektranl@hotmail.com"
                  className="text-brand-orange hover:text-brand-orange-dark font-medium break-all"
                >
                  Usarelektranl@hotmail.com
                </a>
                <p className="text-sm text-gray-600 mt-4">
                  We reageren binnen 24 uur
                </p>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <Clock className="w-8 h-8 text-brand-orange mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-4">Openingstijden</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span>Maandag - Vrijdag</span>
                    <span className="font-semibold">08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Zaterdag</span>
                    <span className="font-semibold">09:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Zondag</span>
                    <span className="font-semibold">Gesloten</span>
                  </div>
                </div>
                <p className="text-sm text-brand-orange font-medium mt-4">
                  Spoedservice op afspraak
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg border border-gray-200 p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Stuur ons een bericht
              </h2>
              <p className="text-gray-600 mb-8">
                Vul het formulier in en wij nemen zo spoedig mogelijk contact met u op.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Veelgestelde Vragen
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  q: 'Wat zijn de kosten voor een inspectie?',
                  a: 'De kosten voor een inspectie zijn afhankelijk van de grootte en complexiteit van uw installatie. Neem contact met ons op voor een vrijblijvende offerte.',
                },
                {
                  q: 'Hoe lang duurt het verzwaren van hoofdzekeringen?',
                  a: 'Het verzwaren van hoofdzekeringen duurt gemiddeld een werkdag, afhankelijk van de situatie en benodigde werkzaamheden.',
                },
                {
                  q: 'Werken jullie ook in het weekend?',
                  a: 'Op zaterdag zijn wij beschikbaar tot 14:00 uur. Voor spoedgevallen kunnen we in overleg ook op andere tijden werken.',
                },
                {
                  q: 'Is er garantie op de werkzaamheden?',
                  a: 'Ja, op al onze werkzaamheden geven wij garantie volgens de wettelijke voorwaarden en branche-richtlijnen.',
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-6 border border-gray-200"
                >
                  <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
