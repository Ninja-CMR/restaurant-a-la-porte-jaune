<script setup>
import { Form, Field, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
import { MapPin, Phone, Clock, Send } from 'lucide-vue-next'
import { formatWhatsAppLink } from '../../utils/whatsapp'

const schema = yup.object({
  name: yup.string().required('Le nom est requis').min(3, 'Le nom est trop court'),
  email: yup.string().required('L\'email est requis').email('Email invalide'),
  phone: yup.string().required('Le téléphone est requis').matches(/^[0-9+ ]+$/, 'Numéro invalide'),
  date: yup.string().required('La date est requise'),
  guests: yup.number().required('Nombre de convives requis').min(1, 'Minimum 1 personne').max(10, 'Maximum 10 personnes'),
  message: yup.string().nullable()
})

const onSubmit = (values) => {
  const whatsappUrl = formatWhatsAppLink(values)
  window.open(whatsappUrl, '_blank')
}
</script>

<template>
  <section class="py-24 bg-white">
    <div class="container mx-auto px-4 md:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        <!-- Left: Contact Info & Map -->
        <div class="space-y-12">
          <div>
            <h3 class="text-xs font-bold tracking-[0.4em] text-primary uppercase mb-4">Nous Trouver</h3>
            <h2 class="text-4xl font-serif font-bold text-charcoal mb-8">Informations de Contact</h2>
            
            <div class="space-y-8">
              <div class="flex items-start space-x-6">
                <div class="p-3 bg-gray-50 text-primary border border-gray-100 shadow-sm">
                  <MapPin :size="20" />
                </div>
                <div>
                  <h4 class="text-sm font-bold uppercase tracking-widest text-charcoal mb-1">Adresse</h4>
                  <p class="text-xs text-gray-500 font-light">Bonamoussadi Bloc Sonel derrière cheval blanc, Douala, Cameroon</p>
                </div>
              </div>

              <div class="flex items-start space-x-6">
                <div class="p-3 bg-gray-50 text-primary border border-gray-100 shadow-sm">
                  <Phone :size="20" />
                </div>
                <div>
                  <h4 class="text-sm font-bold uppercase tracking-widest text-charcoal mb-1">Téléphone</h4>
                  <p class="text-xs text-gray-500 font-light">+237 6 82 43 84 97</p>
                </div>
              </div>

              <div class="flex items-start space-x-6">
                <div class="p-3 bg-gray-50 text-primary border border-gray-100 shadow-sm">
                  <Send :size="20" />
                </div>
                <div>
                  <h4 class="text-sm font-bold uppercase tracking-widest text-charcoal mb-1">Email</h4>
                  <p class="text-xs text-gray-500 font-light">yannickmoundi6@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Stylized Map Placeholder -->
          <a 
            href="https://www.google.com/maps/search/?api=1&query=Restaurant+A+La+Porte+Jaune+Bonamoussadi+Douala" 
            target="_blank" 
            class="block relative w-full aspect-square md:aspect-video lg:aspect-square bg-gray-100 overflow-hidden border border-gray-100 shadow-inner group cursor-pointer"
          >
             <img 
               src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
               alt="Localisation" 
               class="w-full h-full object-cover grayscale opacity-30 group-hover:scale-110 transition-transform duration-1000"
             />
             <div class="absolute inset-0 flex items-center justify-center">
               <div class="relative">
                 <div class="absolute inset-0 bg-primary animate-ping rounded-full opacity-25"></div>
                 <div class="relative w-12 h-12 bg-charcoal flex items-center justify-center shadow-2xl border-2 border-primary">
                   <div class="w-4 h-4 bg-primary rotate-45"></div>
                 </div>
               </div>
             </div>
             <div class="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur-sm border-l-4 border-primary shadow-xl">
               <p class="text-[10px] uppercase font-bold tracking-widest text-charcoal">Rejoignez-nous au coeur de Douala</p>
             </div>
          </a>
        </div>

        <!-- Right: Booking Form -->
        <div class="bg-gray-50 p-8 md:p-12 border border-gray-100 shadow-xl relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 -translate-y-16 translate-x-16 rotate-45 -z-0"></div>
          
          <div class="relative z-10">
            <h3 class="text-2xl font-serif font-bold text-charcoal mb-8 text-center uppercase tracking-tight">Réservation en ligne</h3>
            
            <Form :validation-schema="schema" @submit="onSubmit" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Name -->
                <div class="space-y-2">
                  <label class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Nom Complet</label>
                  <Field name="name" type="text" class="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm" placeholder="Jean Dupont" />
                  <ErrorMessage name="name" class="text-[10px] text-red-500 font-bold uppercase tracking-wider" />
                </div>
                
                <!-- Email -->
                <div class="space-y-2">
                  <label class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email</label>
                  <Field name="email" type="email" class="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm" placeholder="jean@exemple.com" />
                  <ErrorMessage name="email" class="text-[10px] text-red-500 font-bold uppercase tracking-wider" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Phone -->
                <div class="space-y-2">
                  <label class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Téléphone</label>
                  <Field name="phone" type="tel" class="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm" placeholder="06 12 34 56 78" />
                  <ErrorMessage name="phone" class="text-[10px] text-red-500 font-bold uppercase tracking-wider" />
                </div>
                
                <!-- Date -->
                <div class="space-y-2">
                  <label class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Date souhaitée</label>
                  <Field name="date" type="date" class="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm" />
                  <ErrorMessage name="date" class="text-[10px] text-red-500 font-bold uppercase tracking-wider" />
                </div>
              </div>

              <!-- Guests -->
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Nombre de convives</label>
                <Field name="guests" as="select" class="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm appearance-none cursor-pointer">
                  <option value="" disabled selected>Sélectionnez...</option>
                  <option v-for="n in 10" :key="n" :value="n">{{ n }} {{ n > 1 ? 'personnes' : 'personne' }}</option>
                </Field>
                <ErrorMessage name="guests" class="text-[10px] text-red-500 font-bold uppercase tracking-wider" />
              </div>

              <!-- Message -->
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-gray-400">Message (Optionnel)</label>
                <Field name="message" as="textarea" rows="3" class="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all rounded-sm resize-none" placeholder="Précisez une allergie, une occasion spéciale..." />
              </div>

              <!-- Submit -->
              <button 
                type="submit" 
                class="w-full flex items-center justify-center space-x-3 bg-charcoal text-white py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-primary hover:text-black transition-all duration-300 rounded-sm group"
              >
                <span>Reserver via WhatsApp</span>
                <Send :size="14" class="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
              
              <p class="text-[10px] text-gray-400 text-center uppercase tracking-widest font-light">
                Une redirection vers WhatsApp sera effectuée pour finaliser.
              </p>
            </Form>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
