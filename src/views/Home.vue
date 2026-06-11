<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { craftCategories } from '@/data/craftData'

const router = useRouter()
const categories = ref(craftCategories)

function goToCategory(id: string) {
  router.push(`/category/${id}`)
}
</script>

<template>
  <div class="home-page">
    <!-- Hero Banner -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">看得见的匠心</h1>
        <p class="hero-subtitle">每一道工序，都是品质的承诺</p>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-num">5</span>
            <span class="stat-label">大工序</span>
          </div>
          <div class="stat-divider" />
          <div class="stat-item">
            <span class="stat-num">21</span>
            <span class="stat-label">项工艺</span>
          </div>
          <div class="stat-divider" />
          <div class="stat-item">
            <span class="stat-num">100%</span>
            <span class="stat-label">实景呈现</span>
          </div>
        </div>
      </div>
      <div class="hero-pattern" />
    </section>

    <!-- Category Grid -->
    <section class="categories">
      <div class="section-header">
        <h2 class="section-title">工艺工法库</h2>
        <p class="section-desc">点击下方分类，查看详细工艺标准</p>
      </div>

      <div class="category-grid">
        <div
          v-for="cat in categories"
          :key="cat.id"
          class="category-card"
          @click="goToCategory(cat.id)"
        >
          <div class="card-image">
            <img :src="cat.cover" :alt="cat.name" loading="lazy" />
            <div class="card-overlay">
              <span class="card-icon">{{ cat.icon }}</span>
            </div>
          </div>
          <div class="card-info">
            <div class="card-header">
              <h3 class="card-name">{{ cat.name }}</h3>
              <span class="tag tag--primary">{{ cat.crafts.length }} 项</span>
            </div>
            <p class="card-slogan">{{ cat.slogan }}</p>
            <p class="card-desc">{{ cat.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Access -->
    <section class="quick-access">
      <div class="section-header">
        <h2 class="section-title">快速了解</h2>
      </div>
      <div class="quick-grid">
        <router-link to="/site" class="quick-card quick-card--site">
          <span class="quick-icon">🏗️</span>
          <span class="quick-label">样板工地</span>
          <span class="quick-desc">同一空间演变全程</span>
        </router-link>
        <div class="quick-card quick-card--consult" @click="showConsult = true">
          <span class="quick-icon">💬</span>
          <span class="quick-label">在线咨询</span>
          <span class="quick-desc">预约参观工地</span>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/variables.scss" as *;

.home-page {
  padding-bottom: 80px;
}

/* Hero */
.hero {
  position: relative;
  background: linear-gradient(135deg, $secondary 0%, #1a2a3a 100%);
  padding: 40px 20px 32px;
  overflow: hidden;

  .hero-content {
    position: relative;
    z-index: 2;
  }

  .hero-title {
    font-size: 28px;
    font-weight: 700;
    color: #fff;
    letter-spacing: 2px;
    margin-bottom: 8px;
  }

  .hero-subtitle {
    font-size: 14px;
    color: rgba(255,255,255,0.7);
    margin-bottom: 24px;
  }

  .hero-stats {
    display: flex;
    align-items: center;
    gap: 16px;

    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;

      .stat-num {
        font-size: 24px;
        font-weight: 700;
        color: $primary;
      }

      .stat-label {
        font-size: 12px;
        color: rgba(255,255,255,0.6);
        margin-top: 2px;
      }
    }

    .stat-divider {
      width: 1px;
      height: 32px;
      background: rgba(255,255,255,0.2);
    }
  }

  .hero-pattern {
    position: absolute;
    right: -40px;
    top: -40px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    border: 30px solid rgba($primary, 0.08);
    z-index: 1;
  }
}

/* Section Header */
.section-header {
  padding: 24px 16px 12px;

  .section-title {
    font-size: 18px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 4px;
  }

  .section-desc {
    font-size: 13px;
    color: $text-muted;
  }
}

/* Category Grid */
.category-grid {
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.category-card {
  background: $surface;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:active {
    transform: scale(0.98);
  }

  .card-image {
    position: relative;
    height: 160px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }

    .card-overlay {
      position: absolute;
      left: 12px;
      bottom: 12px;
      width: 44px;
      height: 44px;
      background: rgba(255,255,255,0.95);
      border-radius: $radius-md;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      box-shadow: $shadow-md;
    }
  }

  &:hover .card-image img {
    transform: scale(1.05);
  }

  .card-info {
    padding: 14px 16px;

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;

      .card-name {
        font-size: 17px;
        font-weight: 600;
        color: $text-primary;
      }
    }

    .card-slogan {
      font-size: 14px;
      font-weight: 600;
      color: $primary;
      margin-bottom: 4px;
    }

    .card-desc {
      font-size: 13px;
      color: $text-secondary;
      line-height: 1.5;
    }
  }
}

/* Quick Access */
.quick-access {
  margin-top: 8px;
}

.quick-grid {
  padding: 0 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.quick-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 12px;
  border-radius: $radius-lg;
  text-decoration: none;
  transition: transform 0.2s ease;

  &:active {
    transform: scale(0.96);
  }

  .quick-icon {
    font-size: 32px;
    margin-bottom: 8px;
  }

  .quick-label {
    font-size: 15px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 4px;
  }

  .quick-desc {
    font-size: 12px;
    color: $text-muted;
  }

  &--site {
    background: linear-gradient(135deg, rgba($primary, 0.1) 0%, rgba($primary, 0.05) 100%);
    border: 1px solid rgba($primary, 0.15);
  }

  &--consult {
    background: linear-gradient(135deg, rgba($secondary, 0.08) 0%, rgba($secondary, 0.03) 100%);
    border: 1px solid rgba($secondary, 0.1);
  }
}
</style>
