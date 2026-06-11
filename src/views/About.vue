<script setup lang="ts">
const features = [
  {
    icon: '📸',
    title: '实景呈现',
    desc: '所有工艺图片均为工地现场实拍，真实还原施工细节',
  },
  {
    icon: '📐',
    title: '标准透明',
    desc: '每一道工序都有明确的验收标准和数据指标',
  },
  {
    icon: '🔄',
    title: '全程可追溯',
    desc: '样板工地记录同一空间的完整演变过程',
  },
  {
    icon: '👷',
    title: '专业团队',
    desc: '自有施工团队，定期培训，持证上岗',
  },
]

const contactInfo = [
  { label: '服务热线', value: '400-XXX-XXXX' },
  { label: '营业时间', value: '周一至周日 9:00-18:00' },
  { label: '公司地址', value: 'XXX市XXX区XXX路XXX号' },
]
</script>

<template>
  <div class="about-page">
    <!-- Header -->
    <header class="page-header">
      <h1 class="title">关于我们</h1>
    </header>

    <!-- Brand -->
    <div class="brand-section">
      <div class="brand-logo">
        <span class="logo-icon">🏠</span>
      </div>
      <h2 class="brand-name">匠心工艺</h2>
      <p class="brand-slogan">看得见的品质，信得过的承诺</p>
    </div>

    <!-- Features -->
    <div class="features-section">
      <div class="section-header">
        <h3 class="section-title">我们的优势</h3>
      </div>
      <div class="features-grid">
        <div v-for="f in features" :key="f.title" class="feature-card">
          <span class="feature-icon">{{ f.icon }}</span>
          <h4 class="feature-title">{{ f.title }}</h4>
          <p class="feature-desc">{{ f.desc }}</p>
        </div>
      </div>
    </div>

    <!-- Contact -->
    <div class="contact-section">
      <div class="section-header">
        <h3 class="section-title">联系我们</h3>
      </div>
      <div class="contact-card">
        <div v-for="c in contactInfo" :key="c.label" class="contact-row">
          <span class="contact-label">{{ c.label }}</span>
          <span class="contact-value">{{ c.value }}</span>
        </div>
      </div>
    </div>

    <!-- Version -->
    <div class="version-info">
      <p>匠心工艺展示 v1.0</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/assets/styles/variables.scss" as *;

.about-page {
  min-height: 100vh;
  padding-bottom: 80px;
}

/* Brand */
.brand-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 16px;

  .brand-logo {
    width: 72px;
    height: 72px;
    background: linear-gradient(135deg, $primary, $primary-light);
    border-radius: $radius-xl;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    box-shadow: $shadow-md;

    .logo-icon {
      font-size: 36px;
    }
  }

  .brand-name {
    font-size: 22px;
    font-weight: 700;
    color: $text-primary;
    margin-bottom: 6px;
  }

  .brand-slogan {
    font-size: 14px;
    color: $text-muted;
  }
}

/* Section Header */
.section-header {
  padding: 0 16px 12px;

  .section-title {
    font-size: 17px;
    font-weight: 600;
    color: $text-primary;
  }
}

/* Features */
.features-section {
  margin-bottom: 24px;
}

.features-grid {
  padding: 0 16px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.feature-card {
  background: $surface;
  border-radius: $radius-lg;
  padding: 20px 14px;
  text-align: center;
  box-shadow: $shadow-sm;

  .feature-icon {
    font-size: 32px;
    display: block;
    margin-bottom: 10px;
  }

  .feature-title {
    font-size: 14px;
    font-weight: 600;
    color: $text-primary;
    margin-bottom: 6px;
  }

  .feature-desc {
    font-size: 12px;
    color: $text-secondary;
    line-height: 1.5;
  }
}

/* Contact */
.contact-section {
  margin-bottom: 32px;
}

.contact-card {
  margin: 0 16px;
  background: $surface;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-sm;
}

.contact-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid $divider;

  &:last-child {
    border-bottom: none;
  }

  .contact-label {
    font-size: 14px;
    color: $text-secondary;
  }

  .contact-value {
    font-size: 14px;
    color: $text-primary;
    font-weight: 500;
  }
}

/* Version */
.version-info {
  text-align: center;
  padding: 20px;

  p {
    font-size: 12px;
    color: $text-muted;
  }
}
</style>
