import React from 'react';
import { Plus, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../../data/mockMenu';
import { useCartStore } from '../../store/useCartStore';
import { Button } from '../ui/Button';

interface MenuCardProps {
  item: MenuItem;
  key?: React.Key;
}

export const MenuCard = ({ item }: MenuCardProps) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = () => {
    addItem(item);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        {item.popular && (
          <div className="absolute top-4 left-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
            Populaire
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-serif text-xl font-bold text-gray-900 leading-tight pr-4">
            {item.title}
          </h3>
          <span className="font-bold text-primary whitespace-nowrap text-lg">
            {item.price.toLocaleString('fr-FR')} FCFA
          </span>
        </div>
        
        <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">
          {item.description}
        </p>
        
        <Button
          onClick={handleAdd}
          variant="outline"
          className="w-full group-hover:bg-primary group-hover:text-white transition-all duration-300"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Ajouter au panier
        </Button>
      </div>
    </div>
  );
};
