export type MenuCategory = 'Plats' | 'Desserts' | 'Glaces' | 'Boissons' | 'Vins' | 'Thé & Café';

export interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  popular?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: 'p1',
    title: 'Poulet Nyembwe',
    description: 'Poulet fumé mijoté dans une sauce onctueuse aux noix de palme, accompagné de banane plantain.',
    price: 12000,
    category: 'Plats',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800',
    popular: true,
  },
  {
    id: 'p2',
    title: 'Poisson Braisé',
    description: 'Bar entier braisé aux épices locales, servi avec du manioc et une sauce pimentée.',
    price: 15000,
    category: 'Plats',
    image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&q=80&w=800',
    popular: true,
  },
  {
    id: 'p3',
    title: 'Burger Resto Gabon',
    description: 'Steak haché de bœuf, fromage fondu, oignons caramélisés, sauce maison et frites.',
    price: 8500,
    category: 'Plats',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'd1',
    title: 'Fondant au Chocolat',
    description: 'Cœur coulant au chocolat noir, boule de glace vanille.',
    price: 4500,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'g1',
    title: 'Coupe Glacée Tropicale',
    description: 'Glaces mangue, passion et coco, morceaux de fruits frais.',
    price: 3500,
    category: 'Glaces',
    image: 'https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'b1',
    title: 'Jus de Bissap',
    description: 'Jus d\'hibiscus frais et menthe.',
    price: 2000,
    category: 'Boissons',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'v1',
    title: 'Château Margaux 2015',
    description: 'Vin rouge, bouteille 75cl.',
    price: 45000,
    category: 'Vins',
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 't1',
    title: 'Thé Vert Menthe',
    description: 'Thé vert infusé à la menthe fraîche.',
    price: 2500,
    category: 'Thé & Café',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800',
  }
];
