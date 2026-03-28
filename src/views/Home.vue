<template>
  <div class="home-page" @touchmove.prevent> // 阻止页面滑动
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
          <!-- 动态ref写法，用于在v-for循环中批量获取多个DOM元素，并保存到数组中 -->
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
          <!-- @input:拖动时触发视频跳转  v-model：双向绑定 -->
          <div class="video-footer">
            <div class="user-info">
              <div class="username">@{{ item.username }}</div>
              <div class="desc">{{ item.desc }}</div>
            </div>
          </div>
          <div class="video-right-bar" @click.stop> 
            <!-- .stop阻止事件冒泡，避免进度条的点击事件传递到视频区域，造成播放冲突 -->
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

          <div class="pause-icon" v-if="videoStore.pausedIndex === i"> //v-if满足条件时候显示暂停图标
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
      currentVideoItem.style.setProperty('--progress-width', `${percentage}%`)  //css变量，用于动态设置进度条的宽度
    }
  }
}

const videoRefs = ref([])
const wrapRef = ref(null) // 视频容器
const slideRef = ref(null) //视频滑动的盒子
const videoStore = useVideoStore()  //Pinia状态管理


let startY = 0  // 触频容器的初始位置
let itemHeight = 0 // 视频项的高度
let isMove = false   // 是否正在移动视频项

onMounted(() => {
  // 禁用页面滚动(问的ai)
  document.body.style.overflow = 'hidden'
  document.body.style.position = 'fixed'
  document.body.style.width = '100%'
  document.body.style.height = '100%'

  // 防止全局滚动
  preventGlobalScroll()

  nextTick(() => {
    itemHeight = wrapRef.value.clientHeight  //获取视频项的高度,计算偏移量
    slideRef.value.style.transform = `translateY(${-videoStore.currentIndex * itemHeight}px)` //让整个视频列表向上移动一个当前视频的高度，显示当前视频
    setTimeout(() => playVideo(0), 500)
  })
}) //等DOM完全渲染出来后，再执行里面的代码

// 组件卸载时恢复滚动(问的ai)
onUnmounted(() => {
  document.body.style.overflow = ''
  document.body.style.position = ''
  document.body.style.width = ''
  document.body.style.height = ''

 
  document.removeEventListener('touchmove', preventGlobalScroll, { passive: false })
  document.removeEventListener('wheel', preventGlobalScroll, { passive: false })  //移除监听事件
})

const playVideo = (idx) => {
  videoRefs.value.forEach((v, i) => {    //遍历所有视频元素
    if(v){
      if(i === idx){
        v.play()
        videoStore.pausedIndex = -1
        updateVideoItemClass()   //更新当前视频项的暂停图标
        

       
        v.ontimeupdate = () => {   //视频播放时，实时更新进度条宽度和暂停图标状态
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
  if (isMove) return   //如果正在移动视频项，不执行播放/暂停操作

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
}  //获取当前视频项的DOM元素,用于设置css变量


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

  document.addEventListener('touchstart', (e) => {  //'touchstart事件' 触摸开始时触发
    touchStartY = e.touches[0].clientY  //记录触摸开始时的Y坐标
  }, { passive: true }) //非阻塞事件, 不会阻塞页面的渲染

  document.addEventListener('touchmove', (e) => {  //'touchmove事件' 触摸移动时触发
    const touchY = e.touches[0].clientY  //记录触摸移动时的Y坐标
    const deltaY = Math.abs(touchY - touchStartY)  //计算触摸移动的Y轴距离

    
    if (!isMove && deltaY > 10) {  //如果触摸移动的Y轴距离大于10px，且当前正在播放视频
      e.preventDefault()  //阻止默认滚动行为
    } else if (isMove) {
      return true  //如果正在移动视频项，不执行滚动操作
    }
  }, { passive: false }) //阻塞事件, 会阻塞页面的渲染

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
  slideRef.value.style.transform = `translateY(${offset}px)`   //根据触摸移动的Y轴距离，计算偏移量，让整个视频列表向上移动
}
const touchEnd = (e) => {
  const endY = e.changedTouches[0].clientY  //记录触摸结束时的Y坐标
  const dy = endY - startY    //计算触摸结束时的Y轴距离
  const threshold = itemHeight * 0.15  //计算阈值，15%的视频项高度，用于判断是否切换视频项  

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