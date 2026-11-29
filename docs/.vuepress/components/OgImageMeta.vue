<template>
  <component :is="'script'" type="application/ld+json" v-html="ogImageMeta" />
  <component :is="'script'" type="application/ld+json" v-html="twitterMeta" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Generate og:image meta tag based on route
const ogImageMeta = computed(() => {
  const title = document.title || '机场推荐 2026'
  const path = route.path

  // Homepage
  if (path === '/' || path === '/index.html') {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      image: 'https://clash-jichang.com/og-home.png',
      imageWidth: 1200,
      imageHeight: 630
    })
  }

  // Airport pages
  if (path.includes('/airport/')) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      image: 'https://clash-jichang.com/og-airport.png',
      imageWidth: 1200,
      imageHeight: 630
    })
  }

  // AI pages
  if (path.includes('/ai/')) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      image: 'https://clash-jichang.com/og-ai.png',
      imageWidth: 1200,
      imageHeight: 630
    })
  }

  // Proxy/knowledge base pages
  if (path.includes('/proxy/')) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      image: 'https://clash-jichang.com/globe.png',
      imageWidth: 610,
      imageHeight: 610
    })
  }

  // Default
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    image: 'https://clash-jichang.com/globe.png',
    imageWidth: 610,
    imageHeight: 610
  })
})

// Generate Twitter meta tags
const twitterMeta = computed(() => {
  const path = route.path

  if (path === '/' || path === '/index.html') {
    return JSON.stringify({
      name: 'twitter:card',
      content: 'summary_large_image'
    })
  }

  if (path.includes('/airport/')) {
    return JSON.stringify({
      name: 'twitter:card',
      content: 'summary_large_image'
    })
  }

  if (path.includes('/ai/')) {
    return JSON.stringify({
      name: 'twitter:card',
      content: 'summary_large_image'
    })
  }

  return JSON.stringify({
    name: 'twitter:card',
    content: 'summary'
  })
})
</script>
