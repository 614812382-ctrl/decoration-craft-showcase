<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const showNav = computed(() => route.meta.nav === true)
</script>

<template>
  <div class="app-wrapper">
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Bottom Nav -->
    <nav v-if="showNav" class="bottom-nav safe-bottom">
      <router-link to="/" class="nav-item" :class="{ active: route.path === '/' }">
        <span class="nav-icon">🏠</span>
        <span class="nav-label">工艺百科</span>
      </router-link>
      <router-link to="/site" class="nav-item" :class="{ active: route.path === '/site' }">
        <span class="nav-icon">🏗️</span>
        <span class="nav-label">样板工地</span>
      </router-link>
      <router-link to="/about" class="nav-item" :class="{ active: route.path === '/about' }">
        <span class="nav-icon">🏢</span>
        <span class="nav-label">关于我们</span>
      </router-link>
    </nav>
  </div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/variables.scss" as *;

.app-wrapper {
  min-height: 100vh;
  position: relative;
}

.main-content {
  min-height: 100vh;
  padding-bottom: calc(56px + env(safe-area-inset-bottom));
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 430px;
  height: 56px;
  background: rgba($surface, 0.95);
  backdrop-filter: blur(20px);
  border-top: 1px solid $divider;
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 1000;

  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    text-decoration: none;
    color: $text-muted;
    transition: color 0.2s ease;
    padding: 6px 16px;

    .nav-icon {
      font-size: 20px;
      line-height: 1;
    }

    .nav-label {
      font-size: 11px;
      line-height: 1;
    }

    &.active {
      color: $primary;
    }

    &:active {
      opacity: 0.7;
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
