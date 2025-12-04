<template>
  <div>
    <!-- Page Header -->
    <section class="gradient-primary text-white py-16 md:py-20">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Kontakt</h1>
        <p class="text-lg text-white/90 max-w-2xl">
          Haben Sie Fragen? Wir freuen uns auf Ihre Nachricht!
        </p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="py-16 md:py-24 bg-gray-50">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <!-- Contact Form -->
          <div>
            <h2 class="text-2xl font-bold mb-6">Schreiben Sie uns</h2>
            
            <form @submit.prevent="submitForm" class="space-y-6">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    v-model="form.name"
                    required
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                    placeholder="Ihr Name"
                  />
                </div>
                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 mb-2">E-Mail *</label>
                  <input 
                    type="email" 
                    id="email" 
                    v-model="form.email"
                    required
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                    placeholder="ihre@email.de"
                  />
                </div>
              </div>

              <div>
                <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
                <input 
                  type="tel" 
                  id="phone" 
                  v-model="form.phone"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                  placeholder="Ihre Telefonnummer (optional)"
                />
              </div>

              <div>
                <label for="subject" class="block text-sm font-medium text-gray-700 mb-2">Betreff *</label>
                <select 
                  id="subject" 
                  v-model="form.subject"
                  required
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors"
                >
                  <option value="">Bitte wählen...</option>
                  <option value="general">Allgemeine Anfrage</option>
                  <option value="membership">Mitgliedschaft</option>
                  <option value="training">Training & Probetraining</option>
                  <option value="sponsoring">Sponsoring</option>
                  <option value="press">Presse & Medien</option>
                  <option value="other">Sonstiges</option>
                </select>
              </div>

              <div>
                <label for="message" class="block text-sm font-medium text-gray-700 mb-2">Nachricht *</label>
                <textarea 
                  id="message" 
                  v-model="form.message"
                  required
                  rows="5"
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors resize-none"
                  placeholder="Ihre Nachricht..."
                ></textarea>
              </div>

              <div class="flex items-start">
                <input 
                  type="checkbox" 
                  id="privacy" 
                  v-model="form.privacy"
                  required
                  class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label for="privacy" class="ml-3 text-sm text-gray-600">
                  Ich habe die <NuxtLink to="/datenschutz" class="text-primary hover:underline">Datenschutzerklärung</NuxtLink> gelesen und akzeptiere diese. *
                </label>
              </div>

              <button 
                type="submit" 
                :disabled="loading"
                class="btn-primary w-full sm:w-auto"
              >
                <span v-if="loading" class="flex items-center">
                  <span class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></span>
                  Wird gesendet...
                </span>
                <span v-else class="flex items-center">
                  Nachricht senden
                  <Icon name="ph:paper-plane-tilt-bold" class="w-5 h-5 ml-2" />
                </span>
              </button>

              <!-- Success Message -->
              <div v-if="success" class="p-4 rounded-xl bg-green-100 text-green-800 flex items-center">
                <Icon name="ph:check-circle-bold" class="w-5 h-5 mr-2" />
                Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.
              </div>

              <!-- Error Message -->
              <div v-if="error" class="p-4 rounded-xl bg-red-100 text-red-800 flex items-center">
                <Icon name="ph:warning-circle-bold" class="w-5 h-5 mr-2" />
                {{ error }}
              </div>
            </form>
          </div>

          <!-- Contact Info -->
          <div>
            <h2 class="text-2xl font-bold mb-6">Kontaktdaten</h2>
            
            <div class="space-y-6">
              <!-- Address Card -->
              <div class="card p-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0">
                    <Icon name="ph:map-pin-bold" class="w-6 h-6 text-primary" />
                  </div>
                  <div class="ml-4">
                    <h3 class="font-semibold text-gray-900 mb-1">Adresse</h3>
                    <p v-if="config?.address" class="text-gray-600">
                      {{ config.address }}<br />
                      {{ config.postal_code }} {{ config.city }}
                    </p>
                    <p v-else class="text-gray-500 italic">Keine Adresse hinterlegt</p>
                  </div>
                </div>
              </div>

              <!-- Email Card -->
              <div class="card p-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0">
                    <Icon name="ph:envelope-bold" class="w-6 h-6 text-primary" />
                  </div>
                  <div class="ml-4">
                    <h3 class="font-semibold text-gray-900 mb-1">E-Mail</h3>
                    <a v-if="config?.email" :href="`mailto:${config.email}`" class="text-primary hover:underline">
                      {{ config.email }}
                    </a>
                    <p v-else class="text-gray-500 italic">Keine E-Mail hinterlegt</p>
                  </div>
                </div>
              </div>

              <!-- Phone Card -->
              <div class="card p-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0">
                    <Icon name="ph:phone-bold" class="w-6 h-6 text-primary" />
                  </div>
                  <div class="ml-4">
                    <h3 class="font-semibold text-gray-900 mb-1">Telefon</h3>
                    <a v-if="config?.phone" :href="`tel:${config.phone}`" class="text-primary hover:underline">
                      {{ config.phone }}
                    </a>
                    <p v-else class="text-gray-500 italic">Keine Telefonnummer hinterlegt</p>
                  </div>
                </div>
              </div>

              <!-- Website Card -->
              <div v-if="config?.website" class="card p-6">
                <div class="flex items-start">
                  <div class="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0">
                    <Icon name="ph:globe-bold" class="w-6 h-6 text-primary" />
                  </div>
                  <div class="ml-4">
                    <h3 class="font-semibold text-gray-900 mb-1">Website</h3>
                    <a :href="config.website" target="_blank" class="text-primary hover:underline">
                      {{ config.website.replace(/^https?:\/\//, '') }}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Social Media -->
            <div v-if="hasSocialMedia" class="mt-8">
              <h3 class="font-semibold text-gray-900 mb-4">Folgen Sie uns</h3>
              <div class="flex space-x-3">
                <a 
                  v-if="config?.social_facebook"
                  :href="config.social_facebook" 
                  target="_blank" 
                  rel="noopener"
                  class="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
                  aria-label="Facebook"
                >
                  <Icon name="ph:facebook-logo-bold" class="w-6 h-6" />
                </a>
                <a 
                  v-if="config?.social_instagram"
                  :href="config.social_instagram" 
                  target="_blank" 
                  rel="noopener"
                  class="w-12 h-12 rounded-xl bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                  aria-label="Instagram"
                >
                  <Icon name="ph:instagram-logo-bold" class="w-6 h-6" />
                </a>
                <a 
                  v-if="config?.social_twitter"
                  :href="config.social_twitter" 
                  target="_blank" 
                  rel="noopener"
                  class="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center hover:bg-gray-800 transition-colors"
                  aria-label="X (Twitter)"
                >
                  <Icon name="ph:x-logo-bold" class="w-6 h-6" />
                </a>
                <a 
                  v-if="config?.social_youtube"
                  :href="config.social_youtube" 
                  target="_blank" 
                  rel="noopener"
                  class="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-colors"
                  aria-label="YouTube"
                >
                  <Icon name="ph:youtube-logo-bold" class="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { config, fetchConfig } = useClubConfig()
const pb = usePocketBase()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  privacy: false
})

const loading = ref(false)
const success = ref(false)
const error = ref<string | null>(null)

const hasSocialMedia = computed(() => {
  return config.value?.social_facebook || 
         config.value?.social_instagram || 
         config.value?.social_twitter || 
         config.value?.social_youtube
})

const submitForm = async () => {
  loading.value = true
  error.value = null
  success.value = false

  try {
    await pb.collection('contacts').create({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      subject: form.subject,
      message: form.message,
      status: 'new'
    })

    success.value = true
    
    // Reset form
    form.name = ''
    form.email = ''
    form.phone = ''
    form.subject = ''
    form.message = ''
    form.privacy = false
  } catch {
    error.value = 'Leider konnte Ihre Nachricht nicht gesendet werden. Bitte versuchen Sie es später erneut.'
  } finally {
    loading.value = false
  }
}

useHead({
  title: 'Kontakt'
})

onMounted(() => {
  fetchConfig()
})
</script>
