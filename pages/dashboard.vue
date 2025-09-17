<template>
  <div :class="$style.dashboard">
    <div :class="$style.header">
      <h1 :class="$style.title">Dashboard</h1>
      <p :class="$style.subtitle">
        Welcome back, {{ user?.name }}! Here's what's happening with your account.
      </p>
    </div>

    <div :class="$style.grid">
      <!-- Stats Cards -->
      <div :class="$style.statsGrid">
        <div :class="$style.statCard">
          <div :class="$style.statIcon">👤</div>
          <div :class="$style.statContent">
            <h3 :class="$style.statValue">{{ user?.name }}</h3>
            <p :class="$style.statLabel">Your Name</p>
          </div>
        </div>

        <div :class="$style.statCard">
          <div :class="$style.statIcon">📧</div>
          <div :class="$style.statContent">
            <h3 :class="$style.statValue">{{ user?.email }}</h3>
            <p :class="$style.statLabel">Email Address</p>
          </div>
        </div>

        <div :class="$style.statCard">
          <div :class="$style.statIcon">📅</div>
          <div :class="$style.statContent">
            <h3 :class="$style.statValue">{{ formatDate(user?.createdAt) }}</h3>
            <p :class="$style.statLabel">Member Since</p>
          </div>
        </div>

        <div :class="$style.statCard">
          <div :class="$style.statIcon">🎨</div>
          <div :class="$style.statContent">
            <h3 :class="$style.statValue">{{ currentTheme }}</h3>
            <p :class="$style.statLabel">Current Theme</p>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div :class="$style.section">
        <h2 :class="$style.sectionTitle">Quick Actions</h2>
        <div :class="$style.actionGrid">
          <button :class="$style.actionCard" @click="navigateTo('/profile')">
            <div :class="$style.actionIcon">👤</div>
            <div :class="$style.actionContent">
              <h3 :class="$style.actionTitle">Edit Profile</h3>
              <p :class="$style.actionDescription">Update your personal information</p>
            </div>
          </button>

          <button :class="$style.actionCard" @click="navigateTo('/settings')">
            <div :class="$style.actionIcon">⚙️</div>
            <div :class="$style.actionContent">
              <h3 :class="$style.actionTitle">Settings</h3>
              <p :class="$style.actionDescription">Manage your account preferences</p>
            </div>
          </button>

          <button :class="$style.actionCard" @click="testDatabaseConnection">
            <div :class="$style.actionIcon">🗄️</div>
            <div :class="$style.actionContent">
              <h3 :class="$style.actionTitle">Test Database</h3>
              <p :class="$style.actionDescription">Check database connectivity</p>
            </div>
          </button>

          <button :class="$style.actionCard" @click="toggleTheme">
            <div :class="$style.actionIcon">🌙</div>
            <div :class="$style.actionContent">
              <h3 :class="$style.actionTitle">Toggle Theme</h3>
              <p :class="$style.actionDescription">Switch between light and dark mode</p>
            </div>
          </button>
        </div>
      </div>

      <!-- Recent Activity -->
      <div :class="$style.section">
        <h2 :class="$style.sectionTitle">Recent Activity</h2>
        <div :class="$style.activityList">
          <div :class="$style.activityItem">
            <div :class="$style.activityIcon">🔐</div>
            <div :class="$style.activityContent">
              <p :class="$style.activityText">You signed in to your account</p>
              <p :class="$style.activityTime">{{ formatTime(new Date()) }}</p>
            </div>
          </div>

          <div :class="$style.activityItem">
            <div :class="$style.activityIcon">🎨</div>
            <div :class="$style.activityContent">
              <p :class="$style.activityText">Theme preference updated</p>
              <p :class="$style.activityTime">{{ formatTime(new Date(Date.now() - 1000 * 60 * 30)) }}</p>
            </div>
          </div>

          <div :class="$style.activityItem">
            <div :class="$style.activityIcon">👤</div>
            <div :class="$style.activityContent">
              <p :class="$style.activityText">Profile information viewed</p>
              <p :class="$style.activityTime">{{ formatTime(new Date(Date.now() - 1000 * 60 * 60 * 2)) }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- System Status -->
      <div :class="$style.section">
        <h2 :class="$style.sectionTitle">System Status</h2>
        <div :class="$style.statusGrid">
          <div :class="$style.statusItem">
            <div :class="[$style.statusIndicator, $style.statusOnline]"></div>
            <span :class="$style.statusLabel">Authentication Service</span>
            <span :class="$style.statusValue">Online</span>
          </div>

          <div :class="$style.statusItem">
            <div :class="[$style.statusIndicator, dbStatus.healthy ? $style.statusOnline : $style.statusOffline]"></div>
            <span :class="$style.statusLabel">Database Connection</span>
            <span :class="$style.statusValue">{{ dbStatus.healthy ? 'Connected' : 'Disconnected' }}</span>
          </div>

          <div :class="$style.statusItem">
            <div :class="[$style.statusIndicator, $style.statusOnline]"></div>
            <span :class="$style.statusLabel">Theme System</span>
            <span :class="$style.statusValue">Active</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Middleware
definePageMeta({
  middleware: 'auth'
})

// Composables
const { user } = useAuth()
const { currentTheme, toggleTheme } = useTheme()

// Database status
const dbStatus = ref({ healthy: true, latency: 0 })

// Methods
const formatDate = (date: Date | undefined) => {
  if (!date) return 'Unknown'
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date))
}

const formatTime = (date: Date) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(date)
}

const testDatabaseConnection = async () => {
  try {
    const response = await $fetch('/api/db/health')
    dbStatus.value = response.data
    
    if (response.success) {
      alert(`Database connection successful! Latency: ${response.data.latency}ms`)
    } else {
      alert('Database connection failed!')
    }
  } catch (error) {
    console.error('Database test failed:', error)
    alert('Database connection test failed!')
    dbStatus.value = { healthy: false, latency: 0 }
  }
}

// Initialize database status check
onMounted(async () => {
  try {
    const response = await $fetch('/api/db/health')
    dbStatus.value = response.data
  } catch (error) {
    console.error('Failed to check database status:', error)
    dbStatus.value = { healthy: false, latency: 0 }
  }
})

// SEO
useHead({
  title: 'Dashboard - Vue Nuxt Starter',
  meta: [
    {
      name: 'description',
      content: 'Your personal dashboard with account information, quick actions, and system status.'
    }
  ]
})
</script>

<style module>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}

.header {
  margin-bottom: var(--spacing-2xl);
}

.title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  margin: 0;
}

.grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

/* Stats Grid */
.statsGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
}

.statCard {
  background-color: var(--color-card-background);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  transition: all var(--transition-fast);
}

.statCard:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.statIcon {
  font-size: 2rem;
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-primary-light);
  border-radius: var(--radius-md);
}

.statContent {
  flex: 1;
}

.statValue {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  margin: 0 0 var(--spacing-xs) 0;
  word-break: break-word;
}

.statLabel {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

/* Sections */
.section {
  background-color: var(--color-card-background);
  border: 1px solid var(--color-card-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
}

.sectionTitle {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  margin: 0 0 var(--spacing-lg) 0;
}

/* Action Grid */
.actionGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-md);
}

.actionCard {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: left;
  width: 100%;
}

.actionCard:hover {
  background-color: var(--color-surface-hover);
  border-color: var(--color-primary);
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}

.actionIcon {
  font-size: 1.5rem;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-primary-light);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.actionContent {
  flex: 1;
}

.actionTitle {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
  margin: 0 0 var(--spacing-xs) 0;
}

.actionDescription {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

/* Activity List */
.activityList {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.activityItem {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
}

.activityIcon {
  font-size: 1.25rem;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-primary-light);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.activityContent {
  flex: 1;
}

.activityText {
  font-size: var(--font-size-sm);
  color: var(--color-text);
  margin: 0 0 var(--spacing-xs) 0;
}

.activityTime {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  margin: 0;
}

/* Status Grid */
.statusGrid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.statusItem {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  background-color: var(--color-surface);
  border-radius: var(--radius-md);
}

.statusIndicator {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  flex-shrink: 0;
}

.statusOnline {
  background-color: var(--color-success);
}

.statusOffline {
  background-color: var(--color-error);
}

.statusLabel {
  flex: 1;
  font-size: var(--font-size-sm);
  color: var(--color-text);
}

.statusValue {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
}

/* Mobile Styles */
@media (max-width: 768px) {
  .statsGrid {
    grid-template-columns: 1fr;
  }
  
  .actionGrid {
    grid-template-columns: 1fr;
  }
  
  .statCard,
  .actionCard {
    flex-direction: column;
    text-align: center;
    gap: var(--spacing-sm);
  }
  
  .statIcon,
  .actionIcon {
    margin: 0 auto;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .statCard,
  .actionCard {
    transition: none;
  }
  
  .statCard:hover,
  .actionCard:hover {
    transform: none;
  }
}

/* High Contrast */
@media (prefers-contrast: high) {
  .statCard,
  .section,
  .actionCard {
    border-width: 2px;
  }
}
</style>

