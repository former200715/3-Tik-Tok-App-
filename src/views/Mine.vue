<template>
  <div class="mine-page">
    <div class="top-bar">
      <div class="top-actions">
        <van-button
          size="small"
          plain
          @click="showNotReadyMessage"
        >➕ 添加朋友</van-button>
        <van-button
          size="small"
          plain 
          @click="showNotReadyMessage"
        >👥 新访客 99+</van-button>  
        <!-- plain空心按钮 -->
        <van-icon name="search" />
        <van-icon name="bars" />
      </div>

      <div class="user-base">
        <van-image round width="80" height="80" src="https://img01.yzcdn.cn/vant/cat.jpeg" />
        <div class="user-text">
          <h3>former <van-icon name="arrow-down" /></h3>
          <p>抖音号：Zhx200703152116 🔒</p>
        </div>
        <van-button round size="mini" icon="plus" />
      </div>
    </div>

    <div class="stats-row">
      <div class="stat-item">
        <span class="num">7550</span>
        <span class="label">获赞</span>
      </div>
      <div class="stat-item">
        <span class="num">132</span>
        <span class="label">互关</span>
      </div>
      <div class="stat-item">
        <span class="num">1512</span>
        <span class="label">关注</span>
      </div>
      <div class="stat-item">
        <span class="num">243</span>
        <span class="label">粉丝</span>
      </div>
      <van-button
          size="small"
          type="primary"
          plain
          @click="showNotReadyMessage"
        >编辑主页</van-button>
    </div>

    <div class="bio-section" style="display: flex; justify-content: space-between; align-items: center;">
      <div style="flex: 1;">
        <p>➕v：Z18200200791</p>
        <div class="tags" style="gap: 8px;">
          <van-tag plain>四川·成都</van-tag>
          <van-tag plain>男·19岁</van-tag>
        </div>
      </div>
      <van-button
        type="danger"
        size="small"
        @click="handleLogout"
        style="margin-left: 16px; height: 32px; min-width: 80px;"
      >
        退出登录
      </van-button>
    </div>

    <div class="func-buttons">
      <div
        class="func-button-item"
        :class="{ 'active': activeButton === 0 }"
        @click.stop="handleButtonClick(0)"
      >
        <van-icon name="balance-o" size="28" />
        <span>我的钱包</span>
      </div>
      <div
        class="func-button-item"
        :class="{ 'active': activeButton === 1 }"
        @click.stop="handleButtonClick(1)"
      >
        <van-icon name="user-o" size="28" />
        <span>常访问的人</span>
      </div>
      <div
        class="func-button-item"
        :class="{ 'active': activeButton === 2 }"
        @click.stop="handleButtonClick(2)"
      >
        <van-icon name="music-o" size="28" />
        <span>我的音乐</span>
      </div>
      <div
        class="func-button-item"
        :class="{ 'active': activeButton === 3 }"
        @click.stop="handleButtonClick(3)"
      >
        <van-icon name="chat-o" size="28" />
        <span>我的群聊</span>
      </div>
      <div
        class="func-button-item"
        :class="{ 'active': activeButton === 4 }"
        @click.stop="handleButtonClick(4)"
      >
        <van-icon name="apps-o" size="28" />
        <span>全部功能</span>
      </div>
    </div>

    <van-tabs v-model="activeTab">
      <van-tab title="作品" name="works">
        <div class="video-grid">
          <div class="video-item" v-for="item in videoList" :key="item.id">
            <video :src="item.url" controls="true" width="100%" height="130"></video>
          </div>
        </div>
      </van-tab>
      <van-tab title="日常" name="daily">
        <div class="tab-placeholder">
          <van-icon name="warning-o" size="48" color="#999" />
          <p class="placeholder-text">该功能暂未开放</p>
          <p class="placeholder-subtext">敬请期待！</p>
        </div>
      </van-tab>
      <van-tab title="推荐" name="recommend">
        <div class="tab-placeholder">
          <van-icon name="warning-o" size="48" color="#999" />
          <p class="placeholder-text">该功能暂未开放</p>
          <p class="placeholder-subtext">敬请期待！</p>
        </div>
      </van-tab>
      <van-tab title="收藏" name="favorite">
        <div class="tab-placeholder">
          <van-icon name="warning-o" size="48" color="#999" />
          <p class="placeholder-text">该功能暂未开放</p>
          <p class="placeholder-subtext">敬请期待！</p>
        </div>
      </van-tab>
      <van-tab title="喜欢" name="like">
        <div class="tab-placeholder">
          <van-icon name="warning-o" size="48" color="#999" />
          <p class="placeholder-text">该功能暂未开放</p>
          <p class="placeholder-subtext">敬请期待！</p>
        </div>
      </van-tab>
    </van-tabs>

    <div class="bottom-nav-background"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showDialog, showToast } from 'vant'
import { useRouter } from 'vue-router'
const activeTab = ref(0)
const activeButton = ref(null)

const router = useRouter()

const showNotReadyMessage = () => {
  showDialog({
    title: '提示',
    message: '该功能暂未开放！',
    confirmButtonText: '知道了'
  })
}

const handleButtonClick = (index) => {
  const buttonNames = ['我的钱包', '常访问的人', '我的音乐', '我的群聊', '全部功能']

  if (index >= 0 && index < buttonNames.length) {
    showNotReadyMessage()
  }
}

const videoList = ref([
  { id: 1, url: '/1.mp4' },
  { id: 2, url: '/2.mp4' },
  { id: 3, url: 'https://www.w3school.com.cn/i/movie.mp4' },
  
])

const handleLogout = () => {
  showDialog({
    title: '确认退出',
    message: '确定要退出登录吗？',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    showCancelButton: true,
  }).then(() => {
    localStorage.removeItem('token')  // 清除token
    showToast('已退出登录')

    setTimeout(() => {
      router.push('/login')
    }, 500)
  }).catch(() => {
    console.log('用户取消了退出登录')
  })
}
</script>

<style scoped>
.mine-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  padding-bottom: 80px; 
}

.top-bar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 24px 24px;
  padding: 20px 16px 30px;
  position: relative;
  overflow: hidden;
}

.top-bar::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>');
  opacity: 0.3;
}

.top-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.top-actions .van-button {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  backdrop-filter: blur(10px);
  font-size: 12px;
  padding: 6px 12px;
  height: auto;
}

.user-base {
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
  z-index: 1;
  padding: 0 8px;
}

.van-image {
  border: 3px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.user-text h3 {
  color: white;
  margin: 0;
  font-weight: 600;
  font-size: 18px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.user-text p {
  color: rgba(255, 255, 255, 0.8);
  margin: 4px 0 0 0;
  font-size: 14px;
}

.user-base > .van-button {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  backdrop-filter: blur(10px);
  margin-left: auto;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr) auto;
  gap: 16px;
  padding: 20px 16px;
  background: white;
  margin: -10px 16px 0;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  position: relative;
  z-index: 2;
}

.stat-item {
  text-align: center;
  position: relative;
}

.stat-item:not(:last-child)::after {
  content: '';
  position: absolute;
  right: -8px;
  top: 50%;
  transform: translateY(-50%);
  width: 1px;
  height: 20px;
  background: #e8e8e8;
}

.num {
  display: block;
  font-size: 20px;
  font-weight: 700;
  color: #333;
  line-height: 1;
}

.label {
  display: block;
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.stats-row > .van-button {
  align-self: center;
  height: 32px;
  font-size: 14px;
  font-weight: 500;
}

.bio-section {
  padding: 20px 16px;
  background: white;
  margin: 16px 16px 0;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.bio-section p {
  color: #666;
  margin: 0 0 12px 0;
  font-size: 15px;
  line-height: 1.4;
}

.tags {
  display: flex;
  gap: 8px;
}

.van-tag {
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 12px;
}

.func-buttons {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
  padding: 20px 16px;
  background: white;
  margin: 16px 16px 0;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.func-button-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.2s ease;
  aspect-ratio: 1/1;
  border-radius: 12px;
  border: 1px solid #e8eaed;
  background: white;
  min-height: auto;
}

.func-button-item .van-icon {
  color: #667eea;
  transition: all 0.2s ease;
  z-index: 1;
  position: relative;
}

.func-button-item span {
  font-size: 11px;
  color: #666;
  text-align: center;
  line-height: 1.2;
  z-index: 1;
  position: relative;
  font-weight: 500;
}

.func-button-item.active,
.func-button-item:active {
  transform: scale(0.96);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
  border-color: #667eea;
}

.func-button-item:active:not(.active) {
  transform: none;
  box-shadow: none;
}

/* 响应式适配 */
@media (max-width: 375px) {
  .func-buttons {
    gap: 8px;
  }

  .func-button-item span {
    font-size: 10px;
  }
}

@media (max-width: 375px) {
  .func-button-item {
    padding: 12px 6px;
    min-height: 60px;
  }

  .func-button-item .van-icon {
    font-size: 26px !important;
  }
}

@media (max-width: 375px) {
  .stats-row {
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }

  .stats-row > .van-button {
    grid-column: 1 / -1;
    margin-top: 12px;
  }

  .func-buttons {
    grid-template-columns: repeat(5, 1fr);
    gap: 10px;
  }
}

.van-tabs {
  margin: 16px 16px 0;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.van-tabs__nav {
  background: transparent;
  padding: 0 16px;
}

.van-tab {
  font-size: 15px;
  font-weight: 500;
  color: #666;
  padding: 16px 0;
  border-bottom: 2px solid transparent;
}

.van-tab--active {
  color: #667eea;
  border-bottom-color: #667eea;
  font-weight: 600;
}

.tab-placeholder {
  padding: 60px 20px;
  text-align: center;
  color: #999;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.tab-placeholder .van-icon {
  margin-bottom: 16px;
  opacity: 0.6;
}

.placeholder-text {
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 8px 0;
}

.placeholder-subtext {
  font-size: 14px;
  color: #bbb;
  font-style: italic;
  margin: 0;
}

.video-grid {
  padding: 10px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.video-item {
  aspect-ratio: 9/16;
  position: relative;
  overflow: hidden;
  border-radius: 8px;
}

video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

@media (max-width: 375px) {
  .stats-row {
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }

  .stats-row > .van-button {
    grid-column: 1 / -1;
    margin-top: 12px;
  }

  .func-grid {
    grid-template-columns: repeat(5, 1fr);
    gap: 16px;
  }
}

.van-button {
  border-radius: 20px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.van-button:active {
  transform: scale(0.98);
}

.van-icon {
  transition: transform 0.2s ease;
}

.van-icon:active {
  transform: scale(0.9);
}

.bottom-nav-background {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px; 
  background: rgba(255, 255, 255, 0.95); 
  backdrop-filter: blur(10px); 
  z-index: 100; 
  pointer-events: none; 
  border-top: 1px solid rgba(0, 0, 0, 0.1); 
}

@media (max-width: 414px) {
  .mine-page {
    padding-bottom: 90px; 
  }

  .bottom-nav-background {
    height: 90px; 
  }
}

@media (max-width: 375px) {
  .video-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    padding: 8px;
  }

  .tab-placeholder {
    padding: 40px 16px;
  }
}

</style>