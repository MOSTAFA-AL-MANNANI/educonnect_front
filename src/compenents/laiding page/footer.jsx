import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#113566] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center mb-6">
              <div className="w-15 h-15 bg-white rounded-full flex items-center justify-center mr-3">
                <img src="edu.png" alt="EduConnect Logo" />
              </div>
              <span className="text-white font-bold text-2xl">EduConnect</span>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              La plateforme éducative intelligente qui révolutionne l'apprentissage 
              au Maroc. Cours en ligne, exercices IA, et suivi personnalisé pour 
              les élèves du collège et lycée.
            </p>
            <div className="flex space-x-4">
              {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((social, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="w-10 h-10 bg-[#4aa1a4] rounded-full flex items-center justify-center hover:bg-cyan-600 transition duration-300 transform hover:scale-110"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#4aa1a4]">Liens Rapides</h3>
            <ul className="space-y-3">
              {['Accueil', 'À Propos', 'Services', 'Contact'].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={`/${link === 'Accueil' ? '' : link.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-300 hover:text-[#4aa1a4] transition duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#4aa1a4]">Contact</h3>
            <ul className="space-y-3 text-gray-300">
              <li>📧 contact@educonnect.ma</li>
              <li>📞 +212 5 20 123 456</li>
              <li>📍 Casablanca, Maroc</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#4aa1a4] mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-center md:text-left">
            © 2024 EduConnect. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-300 hover:text-[#4aa1a4] transition duration-300">
              Politique de confidentialité
            </a>
            <a href="#" className="text-gray-300 hover:text-[#4aa1a4] transition duration-300">
              Conditions d'utilisation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;