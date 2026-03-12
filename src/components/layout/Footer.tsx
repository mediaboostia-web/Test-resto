import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-secondary">Resto Gabon</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Votre destination gourmande à Libreville. Restaurant, salon de thé, glacier et bar à vin.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-secondary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Liens Rapides</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/menu" className="text-gray-300 hover:text-secondary transition-colors text-sm">Notre Menu</Link>
              </li>
              <li>
                <Link to="/reservation" className="text-gray-300 hover:text-secondary transition-colors text-sm">Réserver une Table</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-secondary transition-colors text-sm">À Propos</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-secondary transition-colors text-sm">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300 text-sm">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span>Centre-ville, Libreville, Gabon</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span>+241 62 45 15 22</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300 text-sm">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span>contact@restogabon.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Heures d'Ouverture</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Lundi - Jeudi</span>
                <span>11:00 - 22:00</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Vendredi - Samedi</span>
                <span>11:00 - 23:30</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Dimanche</span>
                <span>12:00 - 21:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Resto Gabon. Tous droits réservés.
          </p>
          <div className="flex gap-4 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
