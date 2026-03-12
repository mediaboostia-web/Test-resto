import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, MapPin, ChefHat, Utensils, Wine, Coffee } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { menuItems } from '../data/mockMenu';
import { MenuCard } from '../components/menu/MenuCard';

export const Home = () => {
  const popularItems = menuItems.filter(item => item.popular).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden py-12">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=2000"
            alt="Restaurant ambiance"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full">
          <span className="text-secondary font-bold tracking-widest uppercase text-sm md:text-base mb-4 md:mb-6 block">
            Bienvenue à Libreville
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 md:mb-8 leading-tight drop-shadow-lg">
            L'Art Culinaire <br />
            <span className="text-secondary italic font-light">Gabonais & International</span>
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-gray-200 mb-8 md:mb-12 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md">
            Découvrez une expérience gastronomique unique où tradition et modernité se rencontrent. 
            Restaurant, salon de thé, glacier et bar à vin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full max-w-md sm:max-w-none mx-auto">
            <Link to="/menu" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto text-base md:text-lg px-8 py-4 md:py-6 bg-secondary hover:bg-secondary-dark text-white border-none shadow-2xl shadow-secondary/30 rounded-full transition-all hover:scale-105">
                Commander en Ligne
                <ArrowRight className="ml-2 h-5 w-5 md:h-6 md:w-6" />
              </Button>
            </Link>
            <Link to="/reservation" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base md:text-lg px-8 py-4 md:py-6 border-2 border-white text-white hover:bg-white hover:text-primary backdrop-blur-sm rounded-full transition-all hover:scale-105">
                Réserver une Table
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Utensils, title: "Restaurant", desc: "Cuisine locale et internationale raffinée" },
              { icon: Coffee, title: "Salon de Thé", desc: "Pâtisseries maison et thés d'exception" },
              { icon: Star, title: "Glacier", desc: "Glaces artisanales aux parfums tropicaux" },
              { icon: Wine, title: "Bar à Vin", desc: "Sélection rigoureuse de vins du monde" }
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-primary/5 transition-colors group">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">
              Nos Spécialités
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Plats Populaires
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularItems.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/menu">
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-white">
                Voir tout le menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-8 text-secondary">
                Une Expérience Inoubliable
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Situé au cœur de Libreville, Resto Gabon vous accueille dans un cadre élégant et chaleureux. 
                Notre chef prépare chaque jour des plats savoureux avec des ingrédients frais et locaux.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="mt-1 bg-secondary/20 p-2 rounded-full text-secondary">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Ouvert tous les jours</h4>
                    <p className="text-gray-400">De 11h00 à 23h30 (21h00 le dimanche)</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 bg-secondary/20 p-2 rounded-full text-secondary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Emplacement Central</h4>
                    <p className="text-gray-400">Centre-ville, Libreville, Gabon</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-secondary rounded-2xl transform translate-x-4 translate-y-4" />
              <img 
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1000" 
                alt="Intérieur du restaurant" 
                className="relative z-10 rounded-2xl object-cover w-full h-[500px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
