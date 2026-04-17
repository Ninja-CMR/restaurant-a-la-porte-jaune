<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import { ChevronUp } from 'lucide-vue-next'
import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'

const showBackToTop = ref(false)

const handleScroll = () => {
  showBackToTop.value = window.scrollY > 300
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="min-h-screen flex flex-col font-sans bg-gray-50 text-charcoal">
    <Header />
    <main class="flex-grow">
      <RouterView />
    </main>
    <Footer />

    <!-- Back to Top Button -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-10"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-10"
    >
      <button 
        v-if="showBackToTop" 
        @click="scrollToTop"
        class="fixed bottom-8 right-8 z-40 p-3 bg-charcoal text-white rounded-full shadow-2xl border border-gray-700 hover:bg-primary hover:text-black transition-all duration-300 group"
      >
        <ChevronUp :size="20" class="group-hover:-translate-y-1 transition-transform" />
      </button>
    </transition>
  </div>
</template>
