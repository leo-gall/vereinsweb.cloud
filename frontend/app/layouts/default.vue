<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navigation -->
    <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <nav class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 md:h-20">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center space-x-3">
            <div v-if="config?.logo" class="w-10 h-10 md:w-12 md:h-12">
              <img :src="getLogoUrl()" :alt="config?.name" class="w-full h-full object-contain" />
            </div>
            <div v-else class="w-10 h-10 md:w-12 md:h-12 rounded-full gradient-primary flex items-center justify-center">
              <Icon name="ph:soccer-ball-bold" class="w-6 h-6 text-white" />
            </div>
            <span class="hidden sm:block text-lg md:text-xl font-bold text-gray-900">
              {{ config?.short_name || config?.name || 'Verein' }}
            </span>
          </NuxtLink>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-1">
            <NuxtLink 
              v-for="item in navItems" 
              :key="item.path"
              :to="item.path"
              class="px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium transition-colors"
              active-class="text-primary bg-primary-light"
            >
              {{ item.label }}
            </NuxtLink>
          </div>

          <!-- Mobile menu button -->
          <button 
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            :aria-expanded="mobileMenuOpen"
            aria-label="Navigation öffnen"
          >
            <Icon :name="mobileMenuOpen ? 'ph:x-bold' : 'ph:list-bold'" class="w-6 h-6" />
          </button>
        </div>

        <!-- Mobile Navigation -->
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div v-if="mobileMenuOpen" class="md:hidden pb-4">
            <div class="flex flex-col space-y-1 pt-2 border-t border-gray-100">
              <NuxtLink 
                v-for="item in navItems" 
                :key="item.path"
                :to="item.path"
                @click="mobileMenuOpen = false"
                class="px-4 py-3 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium transition-colors"
                active-class="text-primary bg-primary-light"
              >
                {{ item.label }}
              </NuxtLink>
            </div>
          </div>
        </Transition>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-300">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <!-- Club Info -->
          <div class="lg:col-span-2">
            <div class="flex items-center space-x-3 mb-4">
              <div v-if="config?.logo" class="w-12 h-12">
                <img :src="getLogoUrl()" :alt="config?.name" class="w-full h-full object-contain brightness-0 invert" />
              </div>
              <div v-else class="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Icon name="ph:soccer-ball-bold" class="w-7 h-7" />
              </div>
              <span class="text-xl font-bold text-white">{{ config?.name || 'Vereinsname' }}</span>
            </div>
            <p v-if="config?.about_text" class="text-gray-400 max-w-md mb-6 line-clamp-3">
              {{ config.about_text }}
            </p>
            <!-- Social Links -->
            <div class="flex space-x-4">
              <a 
                v-if="config?.social_facebook"
                :href="config.social_facebook" 
                target="_blank" 
                rel="noopener"
                class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Icon name="ph:facebook-logo-bold" class="w-5 h-5" />
              </a>
              <a 
                v-if="config?.social_instagram"
                :href="config.social_instagram" 
                target="_blank" 
                rel="noopener"
                class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Icon name="ph:instagram-logo-bold" class="w-5 h-5" />
              </a>
              <a 
                v-if="config?.social_twitter"
                :href="config.social_twitter" 
                target="_blank" 
                rel="noopener"
                class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="X (Twitter)"
              >
                <Icon name="ph:x-logo-bold" class="w-5 h-5" />
              </a>
              <a 
                v-if="config?.social_youtube"
                :href="config.social_youtube" 
                target="_blank" 
                rel="noopener"
                class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <Icon name="ph:youtube-logo-bold" class="w-5 h-5" />
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="text-white font-semibold mb-4">Navigation</h3>
            <ul class="space-y-3">
              <li v-for="item in navItems" :key="item.path">
                <NuxtLink :to="item.path" class="hover:text-white transition-colors">
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Contact -->
          <div>
            <h3 class="text-white font-semibold mb-4">Kontakt</h3>
            <ul class="space-y-3">
              <li v-if="config?.address" class="flex items-start space-x-3">
                <Icon name="ph:map-pin-bold" class="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>{{ config.address }}<br />{{ config.postal_code }} {{ config.city }}</span>
              </li>
              <li v-if="config?.email" class="flex items-center space-x-3">
                <Icon name="ph:envelope-bold" class="w-5 h-5 flex-shrink-0" />
                <a :href="`mailto:${config.email}`" class="hover:text-white transition-colors">
                  {{ config.email }}
                </a>
              </li>
              <li v-if="config?.phone" class="flex items-center space-x-3">
                <Icon name="ph:phone-bold" class="w-5 h-5 flex-shrink-0" />
                <a :href="`tel:${config.phone}`" class="hover:text-white transition-colors">
                  {{ config.phone }}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom Bar -->
        <div class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {{ new Date().getFullYear() }} {{ config?.name || 'Verein' }}. Alle Rechte vorbehalten.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <NuxtLink to="/impressum" class="hover:text-white transition-colors">Impressum</NuxtLink>
            <NuxtLink to="/datenschutz" class="hover:text-white transition-colors">Datenschutz</NuxtLink>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const { config, fetchConfig } = useClubConfig()
const pb = usePocketBase()
const mobileMenuOpen = ref(false)

const navItems = [
  { path: '/', label: 'Start' },
  { path: '/news', label: 'Neuigkeiten' },
  { path: '/mannschaften', label: 'Mannschaften' },
  { path: '/spiele', label: 'Spiele & Tabellen' },
  { path: '/kontakt', label: 'Kontakt' }
]

const getLogoUrl = () => {
  if (!config.value?.logo) return ''
  return pb.files.getURL(config.value, config.value.logo)
}

// Fetch config on mount
onMounted(() => {
  fetchConfig()
})

// Close mobile menu on route change
watch(() => useRoute().path, () => {
  mobileMenuOpen.value = false
})
</script>
