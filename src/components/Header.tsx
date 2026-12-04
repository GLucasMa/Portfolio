import { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const GITHUB_URL = 'https://github.com/GLucasMa';
const LINKEDIN_URL = 'https://www.linkedin.com/in/lucas-martin-gutierrez-95777b268/';
const EMAIL_URL = 'mailto:lucasgut3001@gmail.com';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { href: '#about', label: t.header.nav.about },
    { href: '#experience', label: t.header.nav.experience },
    { href: '#skills', label: t.header.nav.skills },
    { href: '#projects', label: t.header.nav.projects },
    { href: '#contact', label: t.header.nav.contact },
  ];

  const socialLinks = [
    { href: GITHUB_URL, label: t.header.aria.github, Icon: Github, external: true },
    { href: LINKEDIN_URL, label: t.header.aria.linkedin, Icon: Linkedin, external: true },
    { href: EMAIL_URL, label: t.header.aria.email, Icon: Mail, external: false },
  ];

  const renderSocialLinks = () =>
    socialLinks.map(({ href, label, Icon, external }) => (
      <a
        key={label}
        href={href}
        aria-label={label}
        className="text-gray-600 hover:text-gray-900"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <Icon size={20} />
      </a>
    ));

  return (
    <header
      className={`fixed w-full backdrop-blur-sm z-50 shadow-sm ${isMenuOpen ? 'bg-white' : 'bg-white/80'}`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold text-gray-800" onClick={closeMenu}>
            {t.header.brand}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href} className="text-gray-600 hover:text-gray-900">
                {label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="hidden md:flex items-center space-x-4">{renderSocialLinks()}</div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden"
            aria-label={isMenuOpen ? t.header.aria.closeMenu : t.header.aria.openMenu}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <nav className="flex flex-col space-y-4 mt-4">
              {navLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="text-gray-600 hover:text-gray-900"
                  onClick={closeMenu}
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-gray-200">
              {renderSocialLinks()}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
