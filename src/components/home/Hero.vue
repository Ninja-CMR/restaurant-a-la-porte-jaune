<script setup>
import { ChevronDown } from 'lucide-vue-next'
import heroImage from '../../assets/home/homeImage.jpg'
</script>

<template>
  <section class="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
    <!-- Background Image with Overlay -->
    <div class="absolute inset-0 z-0">
      <img 
       :src = heroImage
        alt="Atmosphère Restaurant" 
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 container mx-auto px-4 text-center text-white">
      <div class="flex flex-col items-center">
        <!-- Gold Accent -->
        <div class="w-1.5 h-12 bg-primary mb-8 animate-pulse"></div>
        
        <h1 class="text-4xl md:text-6xl lg:text-8xl font-serif font-bold tracking-tight uppercase mb-6 max-w-5xl leading-tight">
          L'Élégance & <span class="block italic text-primary">Le Prestige</span>
        </h1>
        
        <p class="text-sm md:text-lg text-gray-300 font-light tracking-widest uppercase mb-12 max-w-2xl leading-relaxed">
          Buffets d'exception, soirées mémorables et événements de haute qualité au cœur de Douala.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-6">
          <a 
            href="#menu" 
            class="px-10 py-4 bg-primary text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:scale-105 transition-all duration-300 rounded-sm"
          >
            Découvrir notre carte
          </a>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-white/50 animate-bounce">
      <span class="text-[10px] uppercase tracking-[0.3em] mb-2 font-bold">Défiler</span>
      <ChevronDown :size="20" />
    </div>
  </section>
</template>
