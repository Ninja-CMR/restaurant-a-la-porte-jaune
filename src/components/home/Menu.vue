<script setup>
import { ref } from 'vue'

const activeCategory = ref('entrées')

const categories = [
  { id: 'entrées', name: 'Entrées' },
  { id: 'plats', name: 'Plats' },
  { id: 'desserts', name: 'Desserts' }
]

const menuItems = {
  entrées: [
    {
      id: 1,
      name: "Carpaccio de Saint-Jacques",
      description: "Fines lamelles de noix de Saint-Jacques, huile de citron vert et baies roses.",
      price: "24€",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 2,
      name: "L'Œuf Parfait",
      description: "Cuit à 64°C, crème de topinambour et truffe noire fraîche du Périgord.",
      price: "19€",
      image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 3,
      name: "Asperges de Saison",
      description: "Asperges vertes grillées, sabayon au beurre noisette et éclats de noisettes.",
      price: "18€",
      image: "https://images.unsplash.com/photo-1550291652-6ea9114a47bd?auto=format&fit=crop&q=80&w=400"
    }
  ],
  plats: [
    {
      id: 4,
      name: "Filet de Boeuf Rossini",
      description: "Coeur de filet, foie gras poêlé, jus corsé à la truffe et mousseline de céleri.",
      price: "42€",
      image: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 5,
      name: "Bar de Ligne Isolé",
      description: "Filet de bar cuit sur la peau, émulsion de coquillages et petits légumes glacés.",
      price: "36€",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 6,
      name: "Risotto aux Morilles",
      description: "Riz Carnaroli, morilles fraîches, parmesan 24 mois et fleurs comestibles.",
      price: "32€",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=400"
    }
  ],
  desserts: [
    {
      id: 7,
      name: "Sphère Chocolat Idilio",
      description: "Chocolat noir 72%, coeur fondant caramel au beurre salé et glace vanille Bourbon.",
      price: "15€",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 8,
      name: "Soufflé au Grand Marnier",
      description: "Légèreté absolue, zestes d'orange confits et sorbet mandarine.",
      price: "14€",
      image: "https://images.unsplash.com/photo-1579954115545-a95591f28be0?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 9,
      name: "Tartelette aux Fraises",
      description: "Pâte sablée croustillante, crème légère à la pistache et fraises mara des bois.",
      price: "13€",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=400"
    }
  ]
}
</script>

<template>
  <section class="py-24 bg-gray-50">
    <div class="container mx-auto px-4 md:px-8">
      <div class="text-center mb-16">
        <h3 class="text-xs font-bold tracking-[0.4em] text-gray-400 uppercase mb-4">La Carte</h3>
        <h2 class="text-4xl md:text-5xl font-serif font-bold tracking-tight text-charcoal">Menu Gastronomique</h2>
      </div>

      <!-- Categories Tabs -->
      <div class="flex justify-center mb-16">
        <div class="inline-flex bg-white p-1 rounded-sm shadow-sm border border-gray-100">
          <button 
            v-for="cat in categories" 
            :key="cat.id" 
            @click="activeCategory = cat.id"
            class="px-8 py-3 text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-sm"
            :class="activeCategory === cat.id ? 'bg-charcoal text-white translate-y-[-2px] shadow-lg' : 'text-gray-400 hover:text-charcoal hover:bg-gray-50'"
          >
            {{ cat.name }}
          </button>
        </div>
      </div>

      <!-- Grid Items -->
      <transition-group 
        tag="div" 
        enter-active-class="transition duration-500 ease-out"
        enter-from-class="opacity-0 translate-y-8"
        enter-to-class="opacity-100 translate-y-0"
        move-class="transition duration-500"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        <div 
          v-for="item in menuItems[activeCategory]" 
          :key="item.id"
          class="group bg-white border border-gray-100 hover:border-primary/50 transition-all duration-500 overflow-hidden shadow-sm hover:shadow-2xl"
        >
          <div class="relative aspect-square overflow-hidden bg-gray-200">
            <img 
              :src="item.image" 
              :alt="item.name" 
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <!-- Price Badge -->
            <div class="absolute top-4 right-4 bg-primary text-black text-xs font-bold px-3 py-1.5 shadow-lg transform translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
              {{ item.price }}
            </div>
          </div>
          
          <div class="p-8">
            <h4 class="text-lg font-serif font-bold text-charcoal group-hover:text-primary transition-colors duration-300 uppercase tracking-wide mb-3">
              {{ item.name }}
            </h4>
            <p class="text-gray-500 text-xs leading-relaxed font-light">
              {{ item.description }}
            </p>
          </div>
        </div>
      </transition-group>

      <div class="text-center mt-20">
        <p class="text-xs text-gray-400 italic font-serif">
          * Tous nos plats sont préparés avec des produits frais et de saison.
        </p>
      </div>
    </div>
  </section>
</template>
