<template>
  <div class="login-page">
    <van-cell-group inset class="login-form">  
      <!-- inset 让组件带圆角、内边距 -->
      <van-field
        v-model="username"
        placeholder="请输入用户名"
        label="用户名"
        required
      />
      <van-field
        v-model="password"
        placeholder="请输入密码"
        label="密码"
        type="password"
        required
      />
    </van-cell-group>

    <div class="btn-box">
      <van-button type="primary" block @click="login">  
        登录
      </van-button>

      <van-button
        type="default"  
        block
        @click="loginAsGuest"
        class="guest-btn"
      >
        以访客身份登录
      </van-button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { showToast, showNotify } from 'vant'
import { useRouter } from 'vue-router'

const router = useRouter()


const username = ref('')
const password = ref('')


const login = () => {
  if (!username.value) {
    showNotify('请输入用户名')
    return
  }
  if (!password.value) {
    showNotify('请输入密码')
    return
  }
  localStorage.setItem('token', 'loginSuccess') //setItem设置登录成功后的token

  showToast('登录成功')

  
  setTimeout(() => {
    router.push('/home')
  }, 1000)
}


const loginAsGuest = () => {
  localStorage.setItem('guestToken', 'guestMode')
  showToast('已进入访客模式')

  
  setTimeout(() => {
    router.push('/home')
  }, 500)
}


onMounted(() => {
  document.body.classList.add('login-fixed')
})


onUnmounted(() => {
  document.body.classList.remove('login-fixed')
})
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  height: 100vh;
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  overscroll-behavior: none;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}


.van-cell-group {
  width: 100%;
  max-width: 320px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 30px;
}


.van-field {
  --van-field-label-color: #666;
  --van-field-text-color: #333;
  --van-field-placeholder-color: #999;
}

.van-field__label {
  font-weight: 600;
  color: #666;
}

.van-field__body {
  background: rgba(248, 249, 250, 0.8);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.van-field__body:hover {
  background: rgba(248, 249, 250, 1);
}

.van-field__body:focus-within {
  background: white;
  box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
}


.van-button--primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 12px;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.van-button--primary:active {
  transform: scale(0.98);
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
}


.guest-btn {
  background: rgba(255, 255, 255, 0.9);
  color: #667eea;
  border: 1px solid rgba(102, 126, 234, 0.3);
  border-radius: 12px;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.guest-btn:active {
  background: rgba(102, 126, 234, 0.1);
  transform: scale(0.98);
}


.van-button--loading .van-loading {
  color: white;
}


@media (max-width: 480px) {
  .login-page {
    padding: 20px 16px;
  }

  .van-cell-group {
    max-width: 100%;
    margin-bottom: 24px;
  }

  .van-button--primary {
    height: 44px;
    font-size: 15px;
  }
}


@media (prefers-color-scheme: dark) {
  .login-page {
    background: linear-gradient(135deg, #434343 0%, #000000 100%);
  }

  .van-cell-group {
    background: rgba(30, 30, 30, 0.95);
  }

  .van-field__body {
    background: rgba(50, 50, 50, 0.8);
  }

  .van-field__body:hover {
    background: rgba(50, 50, 50, 1);
  }

  .van-field__body:focus-within {
    background: rgba(70, 70, 70, 1);
  }

  .van-field__label {
    color: #ccc;
  }

  .van-field__text {
    color: #fff;
  }

  .van-field__placeholder {
    color: #888;
  }
}


:global(body.login-fixed) {
  overflow: hidden;
  position: fixed;
  width: 100%;
  height: 100%;
}


html, body {
  max-width: 100vw;
  overflow-x: hidden;
}
</style>