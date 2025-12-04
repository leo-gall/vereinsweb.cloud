<template>
  <article class="card group">
    <div class="aspect-video bg-gray-100 relative overflow-hidden">
      <img 
        v-if="imageUrl"
        :src="imageUrl" 
        :alt="article.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <Icon name="ph:newspaper-bold" class="w-12 h-12 text-gray-300" />
      </div>
      <div v-if="article.category" class="absolute top-4 left-4">
        <span class="px-3 py-1 text-xs font-semibold rounded-full bg-white/90 backdrop-blur-sm text-gray-700">
          {{ categoryLabel }}
        </span>
      </div>
    </div>
    <div class="p-6">
      <div class="flex items-center text-sm text-gray-500 mb-3">
        <Icon name="ph:calendar-bold" class="w-4 h-4 mr-1.5" />
        <time :datetime="article.publish_date">{{ formatDate(article.publish_date) }}</time>
      </div>
      <h3 class="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
        <NuxtLink :to="`/news/${article.slug}`">
          {{ article.title }}
        </NuxtLink>
      </h3>
      <p class="text-gray-600 line-clamp-3 mb-4">
        {{ article.excerpt }}
      </p>
      <NuxtLink 
        :to="`/news/${article.slug}`"
        class="inline-flex items-center text-primary font-medium hover:underline"
      >
        Weiterlesen
        <Icon name="ph:arrow-right-bold" class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </NuxtLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { NewsArticle } from '~/types'

const props = defineProps<{
  article: NewsArticle
}>()

const pb = usePocketBase()

const categoryLabels: Record<string, string> = {
  general: 'Allgemein',
  match: 'Spielbericht',
  event: 'Veranstaltung',
  youth: 'Jugend',
  announcement: 'Ankündigung'
}

const categoryLabel = computed(() => {
  if (!props.article.category) return ''
  return categoryLabels[props.article.category] || props.article.category
})

const imageUrl = computed(() => {
  if (!props.article.image) return null
  return pb.files.getURL(props.article, props.article.image)
})

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
}
</script>
