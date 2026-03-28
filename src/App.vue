<template>
  <div class="app-container">
    <div class="main-content">
      <RouterView />
    </div>

    <div
      class="bottom-nav-container"
      v-if="route.path !== '/login'"
    >
      <van-tabbar
        v-model="active"   
        active-color="#ff6b35"
        inactive-color="#999"
        class="custom-tabbar"
        route
      > 
      <!-- v-model那一块儿绑定当前选择项 -->
      <!-- route 用于绑定当前路由路径 -->
        <van-tabbar-item to="/home" class="tab-item">
          <span>首页</span>
        </van-tabbar-item>
        <van-tabbar-item to="/friend" class="tab-item">
          <span>好友</span>
        </van-tabbar-item>
        <van-tabbar-item to="/publish" class="tab-item">
          <span>发布</span>
        </van-tabbar-item>
        <van-tabbar-item to="/message" class="tab-item">
          <span>消息</span>
        </van-tabbar-item>
        <van-tabbar-item to="/mine" class="tab-item">
          <span>我的</span>
        </van-tabbar-item>
      </van-tabbar>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onBeforeMount } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const active = ref('/home')
const route = useRoute() // 获取当前路由路径
const router = useRouter()

const checkAuth = () => {
  const token = localStorage.getItem('token')
  const guestToken = localStorage.getItem('guestToken')

  if (!token && !guestToken && route.path !== '/login') {
    router.push('/login')
  }
}

onBeforeMount(() => {
  checkAuth()
})

watch(() => route.path, (newPath) => {
  if (newPath.startsWith('/mine')) {
    active.value = '/mine'
  } else if (newPath === '/home') {
    active.value = '/home'
  } else if (newPath === '/friend') {
    active.value = '/friend'
  } else if (newPath === '/publish') {
    active.value = '/publish'
  } else if (newPath === '/message') {
    active.value = '/message'
  }
}, { immediate: true })
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f8f8f8;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 105px; 
}

.bottom-nav-container {
  position: fixed !important;
  bottom: 0 !important;
  left: 0 !important;
  right: 0 !important;
  z-index: 999 !important;
  background: transparent !important;
}

.custom-tabbar {
  position: relative !important;
  padding: 8px 4px 12px 4px !important;
  background: transparent !important;
  border-radius: 0 !important;
  backdrop-filter: none !important;
  box-shadow: none !important;
}

.tab-item {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
  font-size: 17px !important;
  font-weight: 800 !important;
  letter-spacing: 1px !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  color: #666 !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 18px 14px !important;
  border-radius: 20px !important;
  margin: 0 8px !important;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%) !important;
  border: 2px solid transparent !important;
  min-height: 64px !important;
  position: relative !important;
  overflow: hidden !important;
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.06),
    0 1px 0 rgba(255, 255, 255, 0.8) inset !important;
}

.tab-item {
  justify-content: flex-start !important;
  padding-top: 20px !important;
  padding-bottom: 16px !important;
}

.tab-item__icon {
  margin-bottom: 14px !important;
}

.tab-item::before {
  content: '';
  position: absolute !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  background: linear-gradient(135deg, #ff6b35, #ff8c42) !important;
  opacity: 0 !important;
  transition: opacity 0.4s ease !important;
  z-index: -1 !important;
  border-radius: 18px !important;
}

.tab-item:hover {
  transform: translateY(-4px) scale(1.03) !important;
  box-shadow:
    0 10px 30px rgba(255, 107, 53, 0.18),
    0 4px 12px rgba(0, 0, 0, 0.1) !important;
}

.tab-item--active {
  color: white !important;
  border-color: rgba(255, 255, 255, 0.3) !important;
  transform: translateY(-3px) scale(1.06) !important;
  box-shadow:
    0 14px 40px rgba(255, 107, 53, 0.35),
    0 6px 18px rgba(0, 0, 0, 0.15) !important;
}

.tab-item--active .tab-item__icon {
  filter: none !important;
  transform: scale(1.25) rotateY(360deg) !important;
}

.tab-item--active::before {
  opacity: 1 !important;
}

.tab-item__icon {
  margin-bottom: 14px !important;
  font-size: 34px !important;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
  filter: grayscale(100%) brightness(0.8) !important;
  transform-origin: center !important;
}

.tab-item--active .tab-item__icon {
  filter: none !important;
  transform: scale(1.2) rotateY(360deg) !important;
}




@media (max-width: 480px) {
  .custom-tabbar {
    padding: 12px 8px 16px 8px !important;
    background: transparent !important;
  }

  .tab-item {
    font-size: 16px !important;
    padding: 18px 12px !important;
    margin: 0 5px !important;
    min-height: 60px !important;
    border-radius: 18px !important;
  }

  .tab-item {
    justify-content: flex-start !important;
    padding-top: 18px !important;
    padding-bottom: 14px !important;
  }

  .tab-item__icon {
    font-size: 32px !important;
    margin-bottom: 12px !important;
  }

  .main-content {
    padding-bottom: 105px !important;
  }
}
</style>