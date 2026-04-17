<script setup>
import { Instagram, Facebook, Twitter } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-charcoal text-white pt-16 pb-8">
    <div class="container mx-auto px-4 md:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12 mb-8">
        <!-- Brand -->
        <div class="col-span-1 md:col-span-2">
          <h2 class="text-2xl font-serif font-bold tracking-tighter uppercase mb-6">
            À La Porte <span class="text-primary italic">Jaune</span>
          </h2>
          <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
            Un voyage culinaire d'exception où tradition rencontre modernité. Savourez chaque instant dans notre cadre raffiné.
          </p>
        </div>

        <!-- Links -->
        <div>
          <h3 class="text-xs font-bold tracking-widest uppercase mb-6 text-primary">Table</h3>
          <ul class="space-y-4">
            <li><a href="#menu" class="text-sm text-gray-400 hover:text-white transition-colors">La Carte</a></li>
            <li><a href="#about" class="text-sm text-gray-400 hover:text-white transition-colors">Notre Histoire</a></li>
            <li><a href="#contact" class="text-sm text-gray-400 hover:text-white transition-colors">Réservations</a></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-xs font-bold tracking-widest uppercase mb-6 text-primary">Contact</h3>
          <ul class="space-y-4">
            <li class="text-sm text-gray-400 font-light">Bonamoussadi Bloc Sonel derrière cheval blanc, Douala, Cameroon</li>
            <li class="text-sm text-gray-400 font-light">+237 6 82 43 84 97</li>
            <li class="text-sm text-gray-400 font-light break-all">yannickmoundi6@gmail.com</li>
            <li class="flex items-center space-x-4 pt-2">
              <a href="#" class="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-black transition-all">
                <Instagram :size="16" />
              </a>
              <a href="#" class="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-black transition-all">
                <Facebook :size="16" />
              </a>
              <a href="#" class="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-black transition-all">
                <Twitter :size="16" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Copyright -->
      <div class="flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest">
        <p>© {{ currentYear }} À La Porte Jaune. Tous droits réservés.</p>
        <p class="mt-4 md:mt-0">Design & Développement avec passion</p>
      </div>
    </div>
  </footer>
</template>
