<script setup>
import { Award, Star } from 'lucide-vue-next'
import aboutImage from '../../assets/about/aboutus.jpg' 
</script>

<template>
  <section class="py-24 bg-white overflow-hidden">
    <div class="container mx-auto px-4 md:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <!-- Left: Image Section -->
        <div class="relative">
          <div class="relative z-10 border-[12px] border-charcoal translate-x-4 translate-y-4">
            <img 
              :src="aboutImage"
              alt="Chef en cuisine" 
              class="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <!-- Background Gold Accent -->
          <div class="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 -z-0"></div>
          <div class="absolute -bottom-10 -right-4 w-12 h-48 bg-primary z-20"></div>
        </div>

        <!-- Right: Text Content -->
        <div class="space-y-8">
          <div>
            <h3 class="text-xs font-bold tracking-[0.4em] text-primary uppercase mb-4">Notre Héritage</h3>
            <h2 class="text-4xl md:text-5xl font-serif font-bold tracking-tight text-charcoal leading-tight">
              Depuis 1972 : Une Tradition de <span class="italic">Convivialité</span>
            </h2>
          </div>
          
          <div class="space-y-6">
            <p class="text-gray-600 leading-relaxed font-light">
              Ancré dans l'histoire de Douala depuis plus de 50 ans, À La Porte Jaune est bien plus qu'un restaurant. C'est un lieu de rencontre où l'héritage culinaire rencontre l'art de recevoir. 
            </p>
            <p class="text-gray-600 leading-relaxed font-light">
              Nous nous spécialisons dans l'organisation de buffets prestige et d'événements privés de haute qualité, garantissant une ambiance chaleureuse et raffinée pour tous vos moments précieux.
            </p>
          </div>

          <!-- Stats/Highlights -->
          <div class="grid grid-cols-2 gap-8 pt-8">
            <div class="flex items-start space-x-4">
              <Award class="text-primary mt-1" :size="32" />
              <div>
                <h4 class="text-2xl font-serif font-bold text-charcoal">50+</h4>
                <p class="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Années d'Héritage</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <Star class="text-primary mt-1" :size="32" />
              <div>
                <h4 class="text-2xl font-serif font-bold text-charcoal">Prestige</h4>
                <p class="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Événements sur Mesure</p>
              </div>
            </div>
          </div>

          <div class="pt-8">
            <a href="#contact" class="inline-flex items-center space-x-4 text-xs font-bold tracking-widest uppercase text-charcoal hover:text-primary transition-colors group">
              <span>Réserver pour un événement</span>
              <span class="w-12 h-px bg-charcoal group-hover:bg-primary group-hover:w-16 transition-all"></span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
