import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, Send } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { Button } from '../components/ui/Button';
import { formatWhatsAppOrder, getWhatsAppLink, OrderDetails } from '../utils/whatsapp';

export const Checkout = () => {
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();
  const [details, setDetails] = useState<OrderDetails>({
    nom: '',
    telephone: '',
    adresse: '',
    quartier: '',
    instructions: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const message = formatWhatsAppOrder(items, details, getTotal());
    const link = getWhatsAppLink(message);
    
    window.open(link, '_blank');
    // Optionnel: vider le panier après commande
    // clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 text-center">Votre panier est vide</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Découvrez notre menu et ajoutez des plats délicieux à votre panier.
        </p>
        <Link to="/menu">
          <Button size="lg" className="px-8">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retourner au Menu
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-10">Finaliser la Commande</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
                Vos Articles ({items.length})
              </h2>
              
              <ul className="space-y-6">
                {items.map((item) => (
                  <li key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 border-b border-gray-50 last:border-0 last:pb-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 object-cover rounded-xl shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-grow">
                      <h3 className="font-bold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                      <div className="font-bold text-primary">
                        {(item.price * item.quantity).toLocaleString('fr-FR')} FCFA
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-4 sm:mt-0">
                      <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 text-gray-500 hover:text-primary transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 text-gray-500 hover:text-primary transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label="Supprimer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
                Informations de Livraison
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      required
                      value={details.nom}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="Jean Dupont"
                    />
                  </div>
                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-1">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      required
                      value={details.telephone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      placeholder="062 45 15 22"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quartier" className="block text-sm font-medium text-gray-700 mb-1">
                    Quartier *
                  </label>
                  <input
                    type="text"
                    id="quartier"
                    name="quartier"
                    required
                    value={details.quartier}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                    placeholder="Ex: Louis, Batterie IV..."
                  />
                </div>

                <div>
                  <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">
                    Adresse détaillée *
                  </label>
                  <input
                    type="text"
                    id="adresse"
                    name="adresse"
                    required
                    value={details.adresse}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                    placeholder="Rue, numéro de bâtiment, repère..."
                  />
                </div>

                <div>
                  <label htmlFor="instructions" className="block text-sm font-medium text-gray-700 mb-1">
                    Instructions spéciales (Optionnel)
                  </label>
                  <textarea
                    id="instructions"
                    name="instructions"
                    rows={2}
                    value={details.instructions}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                    placeholder="Allergies, code d'entrée..."
                  />
                </div>

                <div className="pt-6 border-t border-gray-100 mt-6">
                  <div className="flex justify-between items-center mb-2 text-gray-600">
                    <span>Sous-total</span>
                    <span>{getTotal().toLocaleString('fr-FR')} FCFA</span>
                  </div>
                  <div className="flex justify-between items-center mb-6 text-gray-600">
                    <span>Frais de livraison</span>
                    <span className="text-sm italic">Calculés à la livraison</span>
                  </div>
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-xl font-bold text-gray-900">Total estimé</span>
                    <span className="text-2xl font-bold text-primary">
                      {getTotal().toLocaleString('fr-FR')} FCFA
                    </span>
                  </div>

                  <Button type="submit" size="lg" fullWidth className="bg-[#25D366] hover:bg-[#128C7E] text-white border-none shadow-lg shadow-[#25D366]/20">
                    <Send className="w-5 h-5 mr-2" />
                    Commander via WhatsApp
                  </Button>
                  <p className="text-center text-xs text-gray-500 mt-4">
                    Paiement à la livraison (Espèces uniquement pour le moment)
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
