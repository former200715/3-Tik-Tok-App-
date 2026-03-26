<template>
  <div class="home-page" @touchmove.prevent>
    <!-- 引入 Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <van-nav-bar title="首页" fixed z-index="9999" />

    <div class="video-wrapper" ref="wrapRef">
      <div class="video-slide" ref="slideRef">
        <div
          class="video-item"
          v-for="(item, i) in videoStore.videoList"
          :key="item.id"
          @touchstart="touchStart"
          @touchmove="touchMove"
          @touchend="touchEnd"
          @click="togglePlay(i)"
        >
          <video
            class="video"
            :src="item.video_url"
            loop
            muted
            playsinline
            preload="auto"
            :ref="(el) => (videoRefs[i] = el)"
          />
          <div class="progress-container">
            <input type="range"
            min="0"
            max="100"
            v-model="videoStore.progress"
            @mousedown.stop
            @touchstart.stop
            @input="changeProgress"
            @touchmove.stop="() => {}">
          </div>
          <div class="video-footer">
            <div class="user-info">
              <div class="username">@{{ item.username }}</div>
              <div class="desc">{{ item.desc }}</div>
            </div>
          </div>
          <div class="video-right-bar" @click.stop>
            <div class="bar-item">
              <img class="avatar" :src="item.avatar_url" alt="avatar">

              <i class="fas fa-heart" @click="toggleLike(i)" :class="{'liked': item.is_liked}"></i>
              <div class="text">{{ item.like_count }}</div>

              <i class="fas fa-comment"></i>
              <div class="text">{{ item.comment_count }}</div>

              <i class="fas fa-share"></i>
              <div class="text">{{ item.share_count }}</div>
            </div>
          </div>

          <div class="pause-icon" v-if="videoStore.pausedIndex === i">
            <i class="fas fa-pause-circle"></i>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-nav-background"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useVideoStore } from '@/stores/counter'

// const currentVideoDuration = ref(0)

const changeProgress = () => {
  const video = videoRefs.value[videoStore.currentIndex]
  if(!video || !video.duration) return

  
  const targetTime = (videoStore.progress / 100) * video.duration
  video.currentTime = targetTime
}


const updateProgressWidth = () => {
  const video = videoRefs.value[videoStore.currentIndex]
  if (video && video.duration > 0) {
    const percentage = (video.currentTime / video.duration) * 100
    videoStore.progress = percentage

    
    const currentVideoItem = getCurrentVideoItem()
    if (currentVideoItem) {
      currentVideoItem.style.setProperty('--progress-width', `${percentage}%`)
    }
  }
}

const videoRefs = ref([])
const wrapRef = ref(null)
const slideRef = ref(null)
const videoStore = useVideoStore()


let startY = 0
let itemHeight = 0
let isMove = false 

onMounted(() => {
  // 禁用页面滚动(问的ai)
  document.body.style.overflow = 'hidden'
  document.body.style.position = 'fixed'
  document.body.style.width = '100%'
  document.body.style.height = '100%'

  // 防止全局滚动
  preventGlobalScroll()

  nextTick(() => {
    itemHeight = wrapRef.value.clientHeight
    slideRef.value.style.transform = `translateY(${-videoStore.currentIndex * itemHeight}px)`
    setTimeout(() => playVideo(0), 500)
  })
})

// 组件卸载时恢复滚动(问的ai)
onUnmounted(() => {
  document.body.style.overflow = ''
  document.body.style.position = ''
  document.body.style.width = ''
  document.body.style.height = ''

 
  document.removeEventListener('touchmove', preventGlobalScroll, { passive: false })
  document.removeEventListener('wheel', preventGlobalScroll, { passive: false })
})

const playVideo = (idx) => {
  videoRefs.value.forEach((v, i) => {
    if(v){
      if(i === idx){
        v.play()
        videoStore.pausedIndex = -1
        updateVideoItemClass()
        

       
        v.ontimeupdate = () => {
          updateProgressWidth()
          updateVideoItemClass()
        }
      }else{
        v.pause()
      }
    }
  })
}

// 单击暂停 / 播放
const togglePlay = (i) => {
  if (isMove) return 

  const v = videoRefs.value[i]
  if (v.paused) {
    v.play()
    videoStore.pausedIndex = -1
  } else {
    v.pause()
    videoStore.pausedIndex = i
  }
}

//点赞、取消点赞
const toggleLike = (index) => {
  const currentVideo = videoStore.videoList[index]
  if(currentVideo.is_liked){
    currentVideo.is_liked = false
    currentVideo.like_count--
  }else{
    currentVideo.is_liked = true
    currentVideo.like_count++
  }
}

const getCurrentVideoItem = () => {
  return document.querySelector(`.video-item:nth-child(${videoStore.currentIndex + 1})`)
}


const updateVideoItemClass = () => {
  const currentVideoItem = getCurrentVideoItem()
  if (currentVideoItem) {
    if (videoStore.pausedIndex === videoStore.currentIndex) {
      currentVideoItem.classList.add('paused')
    } else {
      currentVideoItem.classList.remove('paused')
    }
  }
}

// 禁用全局滚动事件(ai优化的)
const preventGlobalScroll = () => {
  let touchStartY = 0

  document.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY
  }, { passive: true })

  document.addEventListener('touchmove', (e) => {
    const touchY = e.touches[0].clientY
    const deltaY = Math.abs(touchY - touchStartY)

    
    if (!isMove && deltaY > 10) {
      e.preventDefault()
    } else if (isMove) {
      return true
    }
  }, { passive: false })

  // 禁用鼠标滚轮
  document.addEventListener('wheel', (e) => {
    e.preventDefault()
  }, { passive: false })
}

// 滑动逻辑
const touchStart = (e) => {
  startY = e.touches[0].clientY
  isMove = false
}
const touchMove = (e) => {
  const moveY = e.touches[0].clientY
  const dy = Math.abs(moveY - startY)

  if (dy > 10) {
    isMove = true 
  }

  const offset = -videoStore.currentIndex * itemHeight + (moveY - startY)
  slideRef.value.style.transform = `translateY(${offset}px)`
}
const touchEnd = (e) => {
  const endY = e.changedTouches[0].clientY
  const dy = endY - startY
  const threshold = itemHeight * 0.15

  if (!isMove) return 

  if (dy < -threshold) {
    videoStore.currentIndex++
    if(videoStore.currentIndex >= videoStore.videoList.length){
      videoStore.currentIndex = 0
    }
  } else if (dy > threshold) {
    videoStore.currentIndex--
    if(videoStore.currentIndex < 0){
      videoStore.currentIndex = videoStore.videoList.length - 1
    }
  }

  slideRef.value.style.transform = `translateY(${-videoStore.currentIndex * itemHeight}px)`
  playVideo(videoStore.currentIndex)
}


</script>

<style scoped>
.home-page {
  width: 100vw;
  height: 100vh;
  background: #000;
  overflow: hidden;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  /* 禁用滚轮滚动(ai优化的) */
  overscroll-behavior: none;
  touch-action: manipulation;
  -webkit-overflow-scrolling: auto;
}


.video-wrapper {
  position: absolute;
  top: 46px;
  left: 0;
  right: 0;
  bottom: 80px;
  overflow: hidden;
  background: #000;
  /* 防止子元素滚动 */
  contain: strict;
  will-change: transform;
}


html {
  overflow: hidden;
  height: 100%;
  margin: 0;
  padding: 0;
}


* {
  -webkit-overflow-scrolling: auto;
  scroll-behavior: auto;
}


body {
  position: fixed;
  width: 100%;
  height: 100%;
  overflow: hidden;
  margin: 0;
  padding: 0;
}

/* 防止iOS Safari的弹性滚动(ai优化的) */
@supports (-webkit-touch-callout: none) {
  body {
    position: fixed;
    overflow: hidden;
    -webkit-overflow-scrolling: auto;
  }
}


html, body {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden !important;
  overscroll-behavior: none;
  touch-action: manipulation;
}

/* 禁用iframe滚动(ai优化的) */
iframe {
  display: none;
}

.video-wrapper {
  position: absolute;
  top: 46px;
  left: 0;
  right: 0;
  bottom: 80px;
  overflow: hidden;
  background: #000;
}

.video-slide {
  width: 100%;
  height: 100%;
  transition: transform 0.35s ease;
}

.video-item {
  width: 100%;
  height: 100%;
  position: relative;
}

.video {
  width: 100%;
  height: auto;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  object-fit: contain;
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
}

.pause-icon {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-size: 60px;
  color: rgba(255, 255, 255, 0.95);
  z-index: 999;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
  transition: all 0.3s ease;
}

.progress-container {
  position: absolute;
  bottom: 20px;
  left: 15px;
  right: 15px;
  z-index: 9999;
  pointer-events: auto;
}

/* 自定义进度条样式 */
.progress-container input[type="range"] {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
  outline: none;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.progress-container input[type="range"]:hover {
  height: 6px;
}

.progress-container input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: #ff6b6b;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.4);
  transition: all 0.2s ease;
}

.progress-container input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.6);
}

/* 播放状态下的进度条样式 */
.video-item:not(.paused) .progress-container input[type="range"] {
  background: linear-gradient(to right, #ff6b6b 0%, #ff8e8e var(--progress-width, 0%), rgba(255, 255, 255, 0.3) var(--progress-width, 0%), rgba(255, 255, 255, 0.3) 100%);
}

/* 暂停时的进度条样式 */
.video-item.paused .progress-container input[type="range"] {
  background: rgba(255, 255, 255, 0.2);
}

/* 添加动画效果 */
@keyframes progressPulse {
  0% { opacity: 0.7; }
  50% { opacity: 1; }
  100% { opacity: 0.7; }
}

.progress-container input[type="range"]:active {
  animation: progressPulse 0.3s ease;
}

/* 平滑过渡效果(ai优化的) */
.progress-container input[type="range"] {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.progress-container input[type="range"]::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #ff6b6b;
  border-radius: 50%;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.4);
}

.progress-container input[type="range"]::-webkit-slider-track {
  background: transparent;
}

.progress-container input[type="range"]::-moz-range-track {
  background: transparent;
}




/* 响应式设计（ai优化的） */
@media (max-width: 480px) {
  .progress-container input[type="range"] {
    height: 6px;
  }

  .progress-container input[type="range"]::-webkit-slider-thumb {
    width: 20px;
    height: 20px;
  }

  .progress-container input[type="range"]::-moz-range-thumb {
    width: 20px;
    height: 20px;
  }
}


.video-footer {
  position: absolute;
  left: 16px;
  bottom: 70px;
  z-index: 998;
  color: #fff;
  max-width: 75%;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8), 0 1px 3px rgba(0, 0, 0, 0.6);
  width: fit-content;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px 10px;
  min-width: 0;
}

.username {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.4px;
  line-height: 1.1;
  color: #ffffff;
  margin-bottom: 4px;
}

.desc {
  font-size: 14px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 400;
  word-wrap: break-word;
  overflow-wrap: break-word;
  margin-left: 8px;
}


.video-right-bar {
  position: absolute;
  right: 12px;
  bottom: 100px;
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  color: #fff;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
}

.bar-item i {
  font-size: 28px;
}

.avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #fff;
}


.fa-heart.liked {
  color: #ff2e2e; 
  animation: heartBeat 0.3s ease; 
}

/* 点赞心跳动画 （ai优化的）*/
@keyframes heartBeat {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}
</style>