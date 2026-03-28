import { ref } from 'vue'
import { defineStore } from 'pinia'

//创建仓库：视频列表
export const useVideoStore = defineStore('video', () => {
  // 1. 定义状态
  const videoList = ref([
    { 
      id: 1, 
      video_url: 'https://www.w3school.com.cn/i/movie.mp4',
      username: '神奇动物在哪里',
      desc: '这是一只河边的棕熊',
      avatar_url: 'https://picsum.photos/200/200.jpg',
      like_count: 1001,
      comment_count: 511,
      share_count: 290,
      is_liked: false
    },
    { 
      id: 2, 
      video_url: '/1.mp4',
      username: '风景鉴赏家',
      desc: '这是风景视频',
      avatar_url: '/avatar2.jpg',
      like_count: 3889,
      comment_count: 666,
      share_count: 211,
      is_liked: false
    },
    { 
      id: 3, 
      video_url: '/2.mp4',
      username: '哈基米',
      desc: '哈基米起床',
      avatar_url: '/avatar3.jpg',
      like_count: 35600,
      comment_count: 4302,
      share_count: 3111,
      is_liked: false
    },
  ])
  const currentIndex = ref(0)
  const pausedIndex = ref(-1)
  const progress = ref(0)

  // 2. 定义方法
  const toggleLike = (index) => {
    const video = videoList.value[index]
    video.is_liked = !video.is_liked
    video.like_count = video.is_liked ? video.like_count + 1 : video.like_count - 1
  }

  const changeIndex = (newIndex) => {
    currentIndex.value = newIndex
    pausedIndex.value = -1
  }

  const togglePlay = (index) => {
    pausedIndex.value = pausedIndex.value === index ? -1 : index
  }

  const updateProgress = (percentage) => {
    progress.value = percentage
  }

  // 3. 返回暴露的状态/方法
  return {
    videoList,
    currentIndex,
    pausedIndex,
    progress,
    toggleLike,
    changeIndex,
    togglePlay,
    updateProgress
  }
})