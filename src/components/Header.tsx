import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'Diensten', id: 'services' },
    { name: 'Projecten', id: 'projects' },
    { name: 'Over Ons', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavigate = (pageId: string) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => handleNavigate('home')}
          >
            <img
              src="/img_3775.jpeg"
              alt="Usar Elektra Logo"
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-900">Usar Elektra</h1>
              <p className="text-xs text-gray-600">Specialist in Elektra</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-brand-orange'
                    : 'text-gray-700 hover:text-brand-orange'
                }`}
              >
                {item.name}
              </button>
            ))}
            <a
              href="tel:0629469383"
              className="flex items-center space-x-2 bg-brand-orange text-white px-4 py-2 rounded-md hover:bg-brand-orange-dark transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>06-29469383</span>
            </a>
          </nav>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-brand-orange bg-orange-50'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </button>
            ))}
            <div className="px-4 py-3">
              <a
                href="tel:0629469383"
                className="flex items-center space-x-2 bg-brand-orange text-white px-4 py-3 rounded-md hover:bg-brand-orange-dark transition-colors justify-center font-medium"
              >
                <Phone className="w-4 h-4" />
                <span>06-29469383</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
