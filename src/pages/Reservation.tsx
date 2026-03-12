import React, { useState } from 'react';
import { Calendar, Clock, Users, MessageSquare, User, Phone, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { WHATSAPP_NUMBER } from '../utils/whatsapp';

export const Reservation = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    personnes: '2',
    date: '',
    heure: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format message for WhatsApp
    const message = `Bonjour Resto Gabon,\n\nJe souhaite réserver une table :\n\n` +
      `Nom : ${formData.nom}\n` +
      `Téléphone : ${formData.telephone}\n` +
      `Nombre de personnes : ${formData.personnes}\n` +
      `Date : ${formData.date}\n` +
      `Heure : ${formData.heure}\n` +
      (formData.message ? `Message : ${formData.message}\n` : '');

    const link = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodeURIComponent(message)}`;
    
    window.open(link, '_blank');
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4 text-center">Demande Envoyée !</h2>
        <p className="text-gray-500 mb-8 text-center max-w-md">
          Votre demande de réservation a été envoyée via WhatsApp. Notre équipe vous confirmera la disponibilité dans les plus brefs délais.
        </p>
        <Button onClick={() => setIsSubmitted(false)} size="lg" className="px-8">
          Faire une autre réservation
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">
            Réservez votre moment
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Réserver une Table
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Assurez-vous d'avoir la meilleure place en réservant à l'avance. 
            Idéal pour les dîners d'affaires, les rendez-vous romantiques ou les repas en famille.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="md:col-span-2 bg-primary p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-6 text-secondary">Informations</h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Pour les groupes de plus de 10 personnes, veuillez nous contacter directement par téléphone.
                </p>
                <ul className="space-y-6">
                  <li className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-secondary" />
                    <span>+241 62 45 15 22</span>
                  </li>
                  <li className="flex items-center gap-4">
                    <Clock className="w-6 h-6 text-secondary" />
                    <div>
                      <p>Lun - Jeu : 11h - 22h</p>
                      <p>Ven - Sam : 11h - 23h30</p>
                      <p>Dim : 12h - 21h</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-3 p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        required
                        value={formData.nom}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                        placeholder="Jean Dupont"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        required
                        value={formData.telephone}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                        placeholder="062 45 15 22"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label htmlFor="personnes" className="block text-sm font-medium text-gray-700 mb-2">
                      Personnes *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Users className="h-5 w-5 text-gray-400" />
                      </div>
                      <select
                        id="personnes"
                        name="personnes"
                        required
                        value={formData.personnes}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'personne' : 'personnes'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                      Date *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="heure" className="block text-sm font-medium text-gray-700 mb-2">
                      Heure *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="time"
                        id="heure"
                        name="heure"
                        required
                        value={formData.heure}
                        onChange={handleChange}
                        className="pl-10 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Demande spéciale (Optionnel)
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <MessageSquare className="h-5 w-5 text-gray-400" />
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      className="pl-10 w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                      placeholder="Anniversaire, allergies, préférence de table..."
                    />
                  </div>
                </div>

                <Button type="submit" size="lg" fullWidth className="mt-8 text-lg py-4">
                  Confirmer la Réservation
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
