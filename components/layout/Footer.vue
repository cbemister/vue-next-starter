<template>
  <footer :class="$style.footer">
    <div :class="$style.container">
      <div :class="$style.content">
        <div :class="$style.brand">
          <div :class="$style.logo">
            <span :class="$style.logoIcon">🚀</span>
            <span :class="$style.logoText">{{ appName }}</span>
          </div>
          <p :class="$style.description">
            A comprehensive Vue Nuxt 3 starter with authentication, database integration, and modern tooling.
          </p>
        </div>

        <div :class="$style.links">
          <div :class="$style.linkGroup">
            <h3 :class="$style.linkGroupTitle">Product</h3>
            <ul :class="$style.linkList">
              <li><NuxtLink to="/features" :class="$style.link">Features</NuxtLink></li>
              <li><NuxtLink to="/pricing" :class="$style.link">Pricing</NuxtLink></li>
              <li><NuxtLink to="/docs" :class="$style.link">Documentation</NuxtLink></li>
            </ul>
          </div>

          <div :class="$style.linkGroup">
            <h3 :class="$style.linkGroupTitle">Company</h3>
            <ul :class="$style.linkList">
              <li><NuxtLink to="/about" :class="$style.link">About</NuxtLink></li>
              <li><NuxtLink to="/blog" :class="$style.link">Blog</NuxtLink></li>
              <li><NuxtLink to="/contact" :class="$style.link">Contact</NuxtLink></li>
            </ul>
          </div>

          <div :class="$style.linkGroup">
            <h3 :class="$style.linkGroupTitle">Support</h3>
            <ul :class="$style.linkList">
              <li><NuxtLink to="/help" :class="$style.link">Help Center</NuxtLink></li>
              <li><NuxtLink to="/status" :class="$style.link">Status</NuxtLink></li>
              <li><a href="https://github.com/your-repo" :class="$style.link" target="_blank" rel="noopener">GitHub</a></li>
            </ul>
          </div>

          <div :class="$style.linkGroup">
            <h3 :class="$style.linkGroupTitle">Legal</h3>
            <ul :class="$style.linkList">
              <li><NuxtLink to="/privacy" :class="$style.link">Privacy Policy</NuxtLink></li>
              <li><NuxtLink to="/terms" :class="$style.link">Terms of Service</NuxtLink></li>
              <li><NuxtLink to="/cookies" :class="$style.link">Cookie Policy</NuxtLink></li>
            </ul>
          </div>
        </div>
      </div>

      <div :class="$style.bottom">
        <div :class="$style.copyright">
          <p>&copy; {{ currentYear }} {{ appName }}. All rights reserved.</p>
        </div>

        <div :class="$style.social">
          <a
            href="https://twitter.com/your-handle"
            :class="$style.socialLink"
            target="_blank"
            rel="noopener"
            aria-label="Follow us on Twitter"
          >
            <span :class="$style.socialIcon">🐦</span>
          </a>
          <a
            href="https://github.com/your-repo"
            :class="$style.socialLink"
            target="_blank"
            rel="noopener"
            aria-label="View source on GitHub"
          >
            <span :class="$style.socialIcon">🐙</span>
          </a>
          <a
            href="https://discord.gg/your-invite"
            :class="$style.socialLink"
            target="_blank"
            rel="noopener"
            aria-label="Join our Discord"
          >
            <span :class="$style.socialIcon">💬</span>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const config = useRuntimeConfig()
const appName = config.public.appName || 'Vue Nuxt Starter'
const currentYear = new Date().getFullYear()
</script>

<style module>
.footer {
  background-color: var(--color-surface);
  border-top: 1px solid var(--color-border);
  margin-top: auto;
}

.container {
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: var(--spacing-xl) var(--spacing-md) var(--spacing-lg);
}

.content {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-xl);
}

.brand {
  max-width: 20rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.logoIcon {
  font-size: var(--font-size-xl);
}

.logoText {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
}

.description {
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
  margin: 0;
}

.links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--spacing-lg);
}

.linkGroup {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.linkGroupTitle {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  margin: 0 0 var(--spacing-xs) 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.linkList {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.link {
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: var(--font-size-sm);
  transition: color var(--transition-fast);
}

.link:hover {
  color: var(--color-primary);
}

.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: var(--spacing-xl);
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--color-border);
  gap: var(--spacing-md);
}

.copyright {
  flex: 1;
}

.copyright p {
  margin: 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.social {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.socialLink {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-md);
  background-color: var(--color-surface-hover);
  color: var(--color-text-secondary);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.socialLink:hover {
  background-color: var(--color-primary);
  color: var(--color-button-primary-text);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.socialIcon {
  font-size: var(--font-size-md);
}

/* Mobile styles */
@media (max-width: 640px) {
  .container {
    padding: var(--spacing-lg) var(--spacing-sm);
  }
  
  .content {
    gap: var(--spacing-lg);
  }
  
  .links {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-md);
  }
  
  .bottom {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: var(--spacing-md);
  }
  
  .copyright {
    order: 2;
  }
  
  .social {
    order: 1;
  }
}

/* Medium screens */
@media (min-width: 641px) and (max-width: 1024px) {
  .content {
    grid-template-columns: 1fr 2fr;
    gap: var(--spacing-xl);
  }
  
  .links {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Large screens */
@media (min-width: 1025px) {
  .content {
    grid-template-columns: 1fr 3fr;
    gap: var(--spacing-2xl);
  }
  
  .links {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .footer {
    border-top-width: 2px;
  }
  
  .bottom {
    border-top-width: 2px;
  }
  
  .socialLink {
    border: 1px solid var(--color-border);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .link,
  .socialLink {
    transition: none;
  }
  
  .socialLink:hover {
    transform: none;
  }
}

/* Print styles */
@media print {
  .footer {
    display: none;
  }
}
</style>

