import { Phone, Mail, Clock } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/img_3775.jpeg"
                alt="Usar Elektra Logo"
                className="h-10 w-auto"
              />
              <h3 className="text-xl font-bold text-white">Usar Elektra</h3>
            </div>
            <p className="text-sm text-gray-400">
              De specialist in elektrische installaties. Kwaliteit, veiligheid en betrouwbaarheid.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Snelle Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-sm hover:text-brand-orange transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-sm hover:text-brand-orange transition-colors"
                >
                  Diensten
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('projects')}
                  className="text-sm hover:text-brand-orange transition-colors"
                >
                  Projecten
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="text-sm hover:text-brand-orange transition-colors"
                >
                  Over Ons
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="text-sm hover:text-brand-orange transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:0629469383" className="text-sm hover:text-brand-orange transition-colors">
                    06-29469383
                  </a>
                  <br />
                  <a href="tel:0614357539" className="text-sm hover:text-brand-orange transition-colors">
                    06-14357539
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:Usarelektranl@hotmail.com" className="text-sm hover:text-brand-orange transition-colors break-all">
                    Usarelektranl@hotmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Openingstijden</h4>
            <ul className="space-y-2">
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-white">Ma - Vr: 08:00 - 18:00</p>
                  <p>Za: 09:00 - 14:00</p>
                  <p>Zo: Gesloten</p>
                </div>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs text-brand-orange font-medium">Spoedservice op afspraak</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Usar Elektra. Alle rechten voorbehouden.
          </p>
        </div>
      </div>
    </footer>
  );
}
