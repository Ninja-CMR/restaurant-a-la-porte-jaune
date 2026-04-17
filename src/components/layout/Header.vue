<script setup>
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'

const isMenuOpen = ref(false)

const navLinks = [
  { name: 'ACCUEIL', href: '#hero' },
  { name: 'NOS VALEURS', href: '#about' },
  { name: 'MENU', href: '#menu' },
  { name: 'CONTACT', href: '#contact' }
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 transition-all duration-300">
    <div class="container mx-auto px-4 md:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <a href="#" class="text-xl md:text-2xl font-serif font-bold tracking-tighter uppercase whitespace-nowrap">
            À La Porte <span class="text-primary italic">Jaune</span>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center space-x-8">
          <a 
            v-for="link in navLinks" 
            :key="link.name" 
            :href="link.href"
            class="text-xs font-semibold tracking-widest hover:text-primary transition-colors uppercase"
          >
            {{ link.name }}
          </a>
        </nav>

        <!-- Right Side -->
        <div class="flex items-center space-x-4">
          <a 
            href="#contact" 
            class="hidden md:inline-block px-8 py-3 bg-primary text-black text-xs font-bold tracking-widest uppercase hover:bg-primary/90 transition-all rounded-sm shadow-sm"
          >
            Réserver
          </a>
          
          <!-- Mobile Menu Button -->
          <button @click="toggleMenu" class="lg:hidden p-2 text-charcoal hover:text-primary transition-colors">
            <Menu v-if="!isMenuOpen" :size="24" />
            <X v-else :size="24" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Overlay -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-if="isMenuOpen" class="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-200 shadow-xl overflow-hidden">
        <nav class="flex flex-col p-6 space-y-4">
          <a 
            v-for="link in navLinks" 
            :key="link.name" 
            :href="link.href"
            @click="isMenuOpen = false"
            class="text-sm font-bold tracking-widest hover:text-primary transition-colors py-2 uppercase border-b border-gray-50 last:border-none"
          >
            {{ link.name }}
          </a>
          <a 
            href="#contact" 
            @click="isMenuOpen = false"
            class="w-full text-center px-6 py-4 bg-primary text-black font-bold tracking-widest uppercase rounded-sm"
          >
            Réserver
          </a>
        </nav>
      </div>
    </transition>
  </header>
</template>
