import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Calendar, Settings, Users, TrendingUp } from 'lucide-react';

export const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:block">
        <div className="h-20 flex items-center px-6 border-b border-gray-200">
          <Link to="/" className="font-serif text-xl font-bold text-primary">Resto Gabon Admin</Link>
        </div>
        <nav className="p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-primary bg-primary/10 rounded-xl font-medium">
            <LayoutDashboard className="w-5 h-5" />
            Tableau de bord
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <ShoppingBag className="w-5 h-5" />
            Commandes
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <Calendar className="w-5 h-5" />
            Réservations
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <Settings className="w-5 h-5" />
            Menu & Paramètres
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Vue d'ensemble</h1>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
              A
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <span className="flex items-center text-green-600 text-sm font-medium">
                <TrendingUp className="w-4 h-4 mr-1" />
                +12%
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">Commandes du jour</h3>
            <p className="text-3xl font-bold text-gray-900">24</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                <Calendar className="w-6 h-6" />
              </div>
              <span className="flex items-center text-green-600 text-sm font-medium">
                <TrendingUp className="w-4 h-4 mr-1" />
                +5%
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">Réservations à venir</h3>
            <p className="text-3xl font-bold text-gray-900">12</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                <Users className="w-6 h-6" />
              </div>
              <span className="flex items-center text-green-600 text-sm font-medium">
                <TrendingUp className="w-4 h-4 mr-1" />
                +18%
              </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">Revenus du jour</h3>
            <p className="text-3xl font-bold text-gray-900">345.000 FCFA</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">Activité Récente</h2>
          </div>
          <div className="p-0">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm">
                  <th className="p-4 font-medium">ID</th>
                  <th className="p-4 font-medium">Client</th>
                  <th className="p-4 font-medium">Type</th>
                  <th className="p-4 font-medium">Statut</th>
                  <th className="p-4 font-medium">Montant</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">#ORD-001</td>
                  <td className="p-4">Jean Dupont</td>
                  <td className="p-4">Commande (Livraison)</td>
                  <td className="p-4"><span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">En préparation</span></td>
                  <td className="p-4 font-medium">24.500 FCFA</td>
                </tr>
                <tr className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">#RES-001</td>
                  <td className="p-4">Marie Claire</td>
                  <td className="p-4">Réservation (4 pers.)</td>
                  <td className="p-4"><span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Confirmée</span></td>
                  <td className="p-4 font-medium">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
