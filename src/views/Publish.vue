<template>
  <div class="publish-container">
    <van-nav-bar title="发布视频" fixed />

    <div class="content-wrapper">
      <div class="video-section">
        <video
          ref="videoRef"
          v-if="videoUrl"
          :src="videoUrl"
          controls
          @dblclick.prevent
        />  <!-- controls:视频控制器，包括播放/暂停、进度条、音量等按钮 -->

        <div v-if="!videoUrl" @click="selectVideo" class="select-video-area">
          <van-icon name="plus" size="24" />
          <span style="margin-top:8px;">选择视频</span>
        </div>

        <van-button
          v-if="videoUrl"
          size="small"
          type="primary"
          block
          @click="captureCover"
          class="capture-button"
        >
          截取当前画面为封面
        </van-button>

        <img v-if="coverUrl" :src="coverUrl" class="cover-image" />
      </div>

      <div class="form-section">
        <van-field v-model="form.title" placeholder="视频标题" />
        <van-field v-model="form.desc" placeholder="视频描述" type="textarea" rows="3" />
      </div>

      <div v-if="showProgress" class="progress-container">
        <van-progress :percentage="progress" />
      </div>

      <van-button
        type="primary"
        block
        @click="uploadVideo"
        class="publish-button"
      >
        {{ uploading ? '上传中...' : '发布' }}
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from 'vant'
import axios from 'axios'

const videoRef = ref(null)
const videoUrl = ref('')
const videoFile = ref(null)
const coverUrl = ref(null)
const coverBlob = ref(null)

const form = ref({
  title: '',
  desc: ''
})

const uploading = ref(false)
const showProgress = ref(false)
const progress = ref(0)

const selectVideo = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'video/*'
  input.onchange = (e) => {
    const file = e.target.files[0]
    if (file) {
      videoFile.value = file
      videoUrl.value = URL.createObjectURL(file)    //生成视频预览地址
    }
  }
  input.click()  //点击文件选择器
}

const captureCover = () => {
  const video = videoRef.value
  const canvas = document.createElement('canvas')  //创建canvas元素(用于画图)
  canvas.style.display = 'none'  //隐藏canvas元素
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  const ctx = canvas.getContext('2d')  //获取2D渲染上下文
  ctx.drawImage(video, 0, 0)  //将当前视频画面绘制到canvas上
  canvas.toBlob(b => {
    coverBlob.value = b  //将canvas上的图像转换为Blob对象
    coverUrl.value = canvas.toDataURL('image/jpeg')  //将canvas上的图像转换为DataURL字符串  
    showToast('封面已截取')
  })
}

const uploadVideo = async () => {  //异步上传视频和封面
  if (!videoFile.value) return showToast('请选择视频')
  if (!form.value.title) return showToast('请输入标题')
  if (!coverBlob.value) return showToast('请截取封面')

  uploading.value = true
  showProgress.value = true

  const fd = new FormData()  //创建FormData对象
  fd.append('video', videoFile.value)
  fd.append('cover', coverBlob.value)
  fd.append('title', form.value.title)
  fd.append('desc', form.value.desc)

  try {
    await axios.post('http://localhost:3000/upload', fd, {
      onUploadProgress: e => {
        progress.value = Math.round(e.loaded / e.total * 100)    //计算上传进度
      }
    })
    showToast('发布成功')
  } catch (e) {
    showToast('发布失败')
  } finally {
    uploading.value = false
    showProgress.value = false
  }
}
</script>

<style scoped>
.publish-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  padding-top: 60px; 
  padding-bottom: 80px; 
}

.van-nav-bar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.15);
}

.van-nav-bar__title {
  color: white !important;
  font-weight: 600;
  font-size: 18px;
}

.content-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.video-section {
  width: 100%;
  max-width: 500px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

video {
  width: 100%;
  height: auto;
  border-radius: 8px;
  display: block;
}

.select-video-area {
  height: 200px;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px dashed #667eea;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
  position: relative;
  overflow: hidden;
}

.select-video-area::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60px;
  height: 60px;
  border: 2px solid #667eea;
  border-radius: 50%;
  opacity: 0.3;
  transform: translate(-50%, -50%);
}

.select-video-area:hover {
  background: linear-gradient(135deg, #f1f3ff 0%, #f8f9ff 100%);
  border-color: #5a6fd8;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

.select-video-area:active {
  transform: translateY(0);
  background: linear-gradient(135deg, #e8ecff 0%, #eff1ff 100%);
}

.capture-button {
  margin: 15px 0 !important;
  width: 100%;
  background-color: #007bff !important;
  border: none !important;
  border-radius: 8px !important;
  padding: 12px !important;
  font-weight: 600 !important;
}

.capture-button:hover {
  background-color: #0056b3 !important;
}

.cover-image {
  width: 100px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
  display: block;
  margin: 0 auto;
}

.form-section {
  width: 100%;
  max-width: 500px;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.van-field {
  margin-bottom: 15px !important;
  border-radius: 12px !important;
  background: rgba(248, 249, 250, 0.8) !important;
  transition: all 0.3s ease !important;
  border: 2px solid #e9ecef !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06) !important;
}

.van-field:hover {
  background: rgba(248, 249, 250, 1) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05) !important;
}

.van-field:focus-within {
  background: white !important;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.15) !important;
  border: 2px solid rgba(102, 126, 234, 0.3) !important;
}

.van-field__control {
  font-size: 18px !important;
  font-weight: 700 !important;
  color: #212529 !important;
  padding: 16px !important;
  line-height: 1.5 !important;
}

.van-field--textarea .van-field__control {
  min-height: 100px !important;
  resize: vertical;
  font-size: 16px !important;
  font-weight: 600 !important;
}

.van-field__placeholder {
  color: #6c757d !important;
  font-weight: 500 !important;
  font-size: 16px !important;
  opacity: 0.8;
}

.van-field__clear {
  background: rgba(102, 126, 234, 0.1) !important;
  border-radius: 50% !important;
  width: 24px !important;
  height: 24px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

.van-field__clear:hover {
  background: rgba(102, 126, 234, 0.2) !important;
}

.progress-container {
  width: 100%;
  max-width: 500px;
  margin-bottom: 20px;
}

.van-progress {
  height: 8px !important;
  border-radius: 4px !important;
}

.publish-button {
  width: 100%;
  max-width: 500px;
  background-color: #28a745 !important;
  border: none !important;
  border-radius: 12px !important;
  padding: 15px !important;
  font-size: 18px !important;
  font-weight: 700 !important;
}

.publish-button:hover {
  background-color: #1e7e34 !important;
}

@media (max-width: 480px) {
  .publish-container {
    padding-top: 56px;
    padding-bottom: 90px;
  }

  .content-wrapper {
    padding: 10px;
  }

  .video-section,
  .form-section {
    padding: 15px;
    max-width: 100%;
  }

  .select-video-area {
    height: 150px;
  }
}

@media (max-width: 375px) {
  .publish-container {
    padding-top: 52px;
    padding-bottom: 85px;
  }

  .content-wrapper {
    padding: 8px;
  }
}

</style>