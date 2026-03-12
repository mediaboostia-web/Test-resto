import React from 'react';
import { ChefHat, Award, Leaf, Heart } from 'lucide-react';

export const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=2000"
            alt="Restaurant ambiance"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-6 block">
            Notre Histoire
          </span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Passion & Tradition
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            Depuis notre ouverture, nous nous efforçons de créer des moments inoubliables 
            autour d'une cuisine authentique et raffinée.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">L'Essence de Resto Gabon</h2>
                <div className="w-16 h-1 bg-secondary rounded-full mb-6" />
                <p className="text-gray-600 leading-relaxed text-lg">
                  Né de la passion pour la gastronomie, Resto Gabon est bien plus qu'un simple restaurant. 
                  C'est un lieu de rencontre où les saveurs locales s'entremêlent avec des influences 
                  internationales pour créer une expérience culinaire unique à Libreville.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-gray-100">
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <ChefHat className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Chefs Experts</h4>
                    <p className="text-gray-500 text-sm">Une équipe passionnée dédiée à l'excellence culinaire.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Leaf className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Produits Frais</h4>
                    <p className="text-gray-500 text-sm">Sélection rigoureuse d'ingrédients locaux et de saison.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Award className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Qualité Premium</h4>
                    <p className="text-gray-500 text-sm">Un service irréprochable pour une expérience parfaite.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Heart className="w-6 h-6" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Fait Maison</h4>
                    <p className="text-gray-500 text-sm">Chaque plat est préparé avec amour dans nos cuisines.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-secondary rounded-3xl transform translate-x-6 translate-y-6" />
              <img 
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1000" 
                alt="Chef préparant un plat" 
                className="relative z-10 rounded-3xl object-cover w-full h-[600px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
