<template>
  <div :class="$style.home">
    <!-- Hero Section -->
    <section :class="$style.hero">
      <div :class="$style.heroContent">
        <h1 :class="$style.heroTitle">
          Welcome to
          <span :class="$style.heroHighlight">Vue Nuxt Starter</span>
        </h1>
        <p :class="$style.heroDescription">
          A comprehensive Vue Nuxt 3 starter template with authentication, database integration, 
          CSS modules, theming, and modern development tools. Get started building your next 
          application with confidence.
        </p>
        <div :class="$style.heroActions">
          <UiButton
            v-if="!isAuthenticated"
            variant="primary"
            size="lg"
            @click="navigateTo('/register')"
          >
            Get Started
          </UiButton>
          <UiButton
            v-else
            variant="primary"
            size="lg"
            @click="navigateTo('/dashboard')"
          >
            Go to Dashboard
          </UiButton>
          <UiButton
            variant="outline"
            size="lg"
            @click="scrollToFeatures"
          >
            Learn More
          </UiButton>
        </div>
      </div>
      <div :class="$style.heroVisual">
        <div :class="$style.heroCard">
          <div :class="$style.cardHeader">
            <div :class="$style.cardDots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div :class="$style.cardContent">
            <div :class="$style.codeBlock">
              <span :class="$style.codeComment"># Vue Nuxt Starter</span>
              <span :class="$style.codeKeyword">npm</span> create nuxt-app my-app
              <span :class="$style.codeKeyword">cd</span> my-app
              <span :class="$style.codeKeyword">npm</span> run dev
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section :class="$style.features" ref="featuresSection">
      <div :class="$style.sectionHeader">
        <h2 :class="$style.sectionTitle">Everything You Need</h2>
        <p :class="$style.sectionDescription">
          Built with modern technologies and best practices for rapid development.
        </p>
      </div>

      <div :class="$style.featureGrid">
        <div
          v-for="feature in features"
          :key="feature.title"
          :class="$style.featureCard"
        >
          <div :class="$style.featureIcon">{{ feature.icon }}</div>
          <h3 :class="$style.featureTitle">{{ feature.title }}</h3>
          <p :class="$style.featureDescription">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- Tech Stack Section -->
    <section :class="$style.techStack">
      <div :class="$style.sectionHeader">
        <h2 :class="$style.sectionTitle">Built With Modern Tech</h2>
        <p :class="$style.sectionDescription">
          Leveraging the best tools and frameworks for optimal performance and developer experience.
        </p>
      </div>

      <div :class="$style.techGrid">
        <div
          v-for="tech in techStack"
          :key="tech.name"
          :class="$style.techCard"
        >
          <div :class="$style.techIcon">{{ tech.icon }}</div>
          <h4 :class="$style.techName">{{ tech.name }}</h4>
          <p :class="$style.techDescription">{{ tech.description }}</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section :class="$style.cta">
      <div :class="$style.ctaContent">
        <h2 :class="$style.ctaTitle">Ready to Get Started?</h2>
        <p :class="$style.ctaDescription">
          Join thousands of developers building amazing applications with Vue Nuxt Starter.
        </p>
        <div :class="$style.ctaActions">
          <UiButton
            v-if="!isAuthenticated"
            variant="primary"
            size="lg"
            @click="navigateTo('/register')"
          >
            Create Account
          </UiButton>
          <UiButton
            variant="outline"
            size="lg"
            @click="openGitHub"
          >
            View on GitHub
          </UiButton>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { isAuthenticated } = useAuth()

// Features data
const features = [
  {
    icon: '🔐',
    title: 'Authentication',
    description: 'Complete auth system with mock and real implementations, JWT tokens, and session management.'
  },
  {
    icon: '🗄️',
    title: 'Database Ready',
    description: 'Neon PostgreSQL integration with migrations, seeding, and type-safe queries.'
  },
  {
    icon: '🎨',
    title: 'CSS Modules',
    description: 'Scoped styling with CSS modules, theme system, and mobile-first responsive design.'
  },
  {
    icon: '🌙',
    title: 'Dark Mode',
    description: 'Built-in light/dark mode with system preference detection and smooth transitions.'
  },
  {
    icon: '🚀',
    title: 'CI/CD Ready',
    description: 'GitHub Actions workflows and Netlify deployment configuration included.'
  },
  {
    icon: '📱',
    title: 'Mobile First',
    description: 'Responsive design principles with touch-friendly interfaces and PWA support.'
  },
  {
    icon: '🔧',
    title: 'Developer Tools',
    description: 'ESLint, Prettier, TypeScript, and comprehensive testing setup.'
  },
  {
    icon: '⚡',
    title: 'Performance',
    description: 'Optimized builds, lazy loading, and modern web performance best practices.'
  }
]

// Tech stack data
const techStack = [
  {
    icon: '💚',
    name: 'Vue 3',
    description: 'Progressive JavaScript framework'
  },
  {
    icon: '🏔️',
    name: 'Nuxt 3',
    description: 'Full-stack Vue framework'
  },
  {
    icon: '📘',
    name: 'TypeScript',
    description: 'Type-safe JavaScript'
  },
  {
    icon: '🐘',
    name: 'PostgreSQL',
    description: 'Powerful relational database'
  },
  {
    icon: '⚡',
    name: 'Neon',
    description: 'Serverless PostgreSQL'
  },
  {
    icon: '🎯',
    name: 'Pinia',
    description: 'Vue state management'
  }
]

// Refs
const featuresSection = ref<HTMLElement>()

// Methods
const scrollToFeatures = () => {
  featuresSection.value?.scrollIntoView({ behavior: 'smooth' })
}

const openGitHub = () => {
  window.open('https://github.com/your-repo/vue-nuxt-starter', '_blank')
}

// SEO
useHead({
  title: 'Vue Nuxt Starter - Modern Full-Stack Template',
  meta: [
    {
      name: 'description',
      content: 'A comprehensive Vue Nuxt 3 starter template with authentication, database integration, CSS modules, theming, and modern development tools.'
    },
    {
      property: 'og:title',
      content: 'Vue Nuxt Starter - Modern Full-Stack Template'
    },
    {
      property: 'og:description',
      content: 'Get started building your next Vue application with our comprehensive starter template.'
    },
    {
      property: 'og:type',
      content: 'website'
    }
  ]
})
</script>

<style module>
.home {
  min-height: 100vh;
}

/* Hero Section */
.hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-xl);
  align-items: center;
  min-height: 80vh;
  padding: var(--spacing-xl) 0;
}

.heroContent {
  text-align: center;
}

.heroTitle {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  margin-bottom: var(--spacing-lg);
  color: var(--color-text);
}

.heroHighlight {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: var(--color-primary);
}

.heroDescription {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  max-width: 600px;
  margin: 0 auto var(--spacing-xl);
  line-height: var(--line-height-relaxed);
}

.heroActions {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  flex-wrap: wrap;
}

.heroVisual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.heroCard {
  background-color: var(--color-card-background);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  overflow: hidden;
  max-width: 400px;
  width: 100%;
}

.cardHeader {
  background-color: var(--color-surface);
  padding: var(--spacing-sm) var(--spacing-md);
  border-bottom: 1px solid var(--color-border);
}

.cardDots {
  display: flex;
  gap: var(--spacing-xs);
}

.cardDots span {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background-color: var(--color-border);
}

.cardDots span:nth-child(1) {
  background-color: #ff5f57;
}

.cardDots span:nth-child(2) {
  background-color: #ffbd2e;
}

.cardDots span:nth-child(3) {
  background-color: #28ca42;
}

.cardContent {
  padding: var(--spacing-lg);
}

.codeBlock {
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
  color: var(--color-text);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.codeComment {
  color: var(--color-text-muted);
}

.codeKeyword {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}

/* Features Section */
.features {
  padding: var(--spacing-3xl) 0;
  background-color: var(--color-surface);
}

.sectionHeader {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.sectionTitle {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-md);
  color: var(--color-text);
}

.sectionDescription {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.featureGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-xl);
  max-width: 1200px;
  margin: 0 auto;
}

.featureCard {
  background-color: var(--color-card-background);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  text-align: center;
  transition: all var(--transition-normal);
}

.featureCard:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
  border-color: var(--color-primary-light);
}

.featureIcon {
  font-size: 2.5rem;
  margin-bottom: var(--spacing-md);
}

.featureTitle {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text);
}

.featureDescription {
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
}

/* Tech Stack Section */
.techStack {
  padding: var(--spacing-3xl) 0;
}

.techGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
  max-width: 800px;
  margin: 0 auto;
}

.techCard {
  text-align: center;
  padding: var(--spacing-lg);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.techCard:hover {
  background-color: var(--color-surface-hover);
  transform: translateY(-2px);
}

.techIcon {
  font-size: 2rem;
  margin-bottom: var(--spacing-sm);
}

.techName {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text);
}

.techDescription {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

/* CTA Section */
.cta {
  padding: var(--spacing-3xl) 0;
  background: linear-gradient(135deg, var(--color-primary-light), var(--color-surface));
  text-align: center;
}

.ctaContent {
  max-width: 600px;
  margin: 0 auto;
}

.ctaTitle {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-md);
  color: var(--color-text);
}

.ctaDescription {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xl);
  line-height: var(--line-height-relaxed);
}

.ctaActions {
  display: flex;
  gap: var(--spacing-md);
  justify-content: center;
  flex-wrap: wrap;
}

/* Mobile Styles */
@media (max-width: 768px) {
  .hero {
    padding: var(--spacing-lg) 0;
    min-height: 70vh;
  }
  
  .heroActions {
    flex-direction: column;
    align-items: center;
  }
  
  .heroActions > * {
    width: 100%;
    max-width: 280px;
  }
  
  .featureGrid {
    grid-template-columns: 1fr;
    gap: var(--spacing-lg);
  }
  
  .techGrid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-md);
  }
  
  .ctaActions {
    flex-direction: column;
    align-items: center;
  }
  
  .ctaActions > * {
    width: 100%;
    max-width: 280px;
  }
}

/* Large Screens */
@media (min-width: 1024px) {
  .hero {
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-2xl);
    text-align: left;
  }
  
  .heroContent {
    text-align: left;
  }
  
  .heroActions {
    justify-content: flex-start;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .featureCard,
  .techCard {
    transition: none;
  }
  
  .featureCard:hover,
  .techCard:hover {
    transform: none;
  }
}

/* High Contrast */
@media (prefers-contrast: high) {
  .featureCard,
  .heroCard {
    border-width: 2px;
  }
}
</style>

