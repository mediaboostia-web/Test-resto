import React, { useState } from 'react';
import { MenuCategory, menuItems } from '../data/mockMenu';
import { MenuCard } from '../components/menu/MenuCard';
import { cn } from '../utils/cn';

const categories: MenuCategory[] = ['Plats', 'Desserts', 'Glaces', 'Boissons', 'Vins', 'Thé & Café'];

export const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Plats');

  const filteredItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Notre Menu</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de plats savoureux, préparés avec passion et des ingrédients frais.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex overflow-x-auto pb-4 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar justify-start sm:justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300',
                activeCategory === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Aucun article dans cette catégorie pour le moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};
