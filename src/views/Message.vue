<template>
  <div class="message-page">
    <van-nav-bar title="消息" fixed />

    <van-cell-group class="list">
      <van-cell title="点赞" is-link />
      <van-cell title="评论" is-link />
      <van-cell title="@我的" is-link />
      <van-cell title="系统通知" is-link />
    </van-cell-group>

    <van-cell-group>
      <van-cell title="朋友1" value="你好呀" is-link />
      <van-cell title="朋友2" value="在吗" is-link />
      <van-cell title="朋友3" value="视频拍得不错" is-link />
    </van-cell-group>

      </div>
</template>

<script setup>
</script>

<style scoped>
.message-page {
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

.van-cell-group {
  margin: 16px;
  margin-top: 8px; 
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  background: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.van-cell {
  padding: 18px 20px;
  border-bottom: 1px solid #f0f0f0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.van-cell:hover {
  background: rgba(102, 126, 234, 0.03);
}

.van-cell:active {
  transform: scale(0.98);
  transition: transform 0.1s ease;
}

.van-cell:last-child {
  border-bottom: none;
}

.van-cell:hover {
  background: linear-gradient(90deg, rgba(102, 126, 234, 0.15), rgba(102, 126, 234, 0.08));
  cursor: pointer;
  transform: translateX(4px) scale(1.02);
  box-shadow: 0 2px 6px rgba(102, 126, 234, 0.1);
}

.van-cell:active {
  transform: scale(0.98);
  transition: transform 0.1s ease;
}

.van-cell__title {
  font-weight: 600;
  color: #333;
  font-size: 16px;
  display: flex;
  align-items: center;
}

.van-cell__value {
  color: #999;
  font-size: 14px;
  font-weight: 500;
  max-width: 120px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}

.van-icon-arrow {
  color: #ccc;
  transition: all 0.1s ease;
  font-size: 18px;
}

.van-cell:hover .van-icon-arrow,
.van-cell:active .van-icon-arrow {
  color: #667eea;
  transform: translateX(4px) scale(1.2);
  text-shadow: 0 1px 3px rgba(102, 126, 234, 0.3);
}

.van-cell__title::before {
  content: '';
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff6b35, #ff8c42);
  margin-right: 14px;
  flex-shrink: 0;
  transition: all 0.1s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
}

.van-cell:hover .van-cell__title::before,
.van-cell:active .van-cell__title::before {
  transform: scale(1.3);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.25);
  background: linear-gradient(135deg, #ff7b4a, #ff9c5a);
}

.van-cell[title="点赞"] .van-cell__title::before {
  background: linear-gradient(135deg, #ff6b35, #ff8c42);
}

.van-cell[title="评论"] .van-cell__title::before {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.van-cell[title="@我的"] .van-cell__title::before {
  background: linear-gradient(135deg, #10ac84, #1dd1a1);
}

.van-cell[title="系统通知"] .van-cell__title::before {
  background: linear-gradient(135deg, #feca57, #ff9ff3);
}

.van-cell[title^="朋友"] {
  background: rgba(102, 126, 234, 0.03);
  border-left: 2px solid transparent;
}

.van-cell[title^="朋友"]:hover {
  background: linear-gradient(90deg, rgba(102, 126, 234, 0.12), rgba(102, 126, 234, 0.06));
  transform: translateX(4px) scale(1.02);
  border-left-color: rgba(102, 126, 234, 0.3);
}

.van-cell[title^="朋友"]:active {
  background: linear-gradient(90deg, rgba(102, 126, 234, 0.25), rgba(102, 126, 234, 0.12));
  transform: scale(0.9) translateX(6px);
  border-left-color: #667eea;
  box-shadow: 0 3px 8px rgba(102, 126, 234, 0.2);
}

.van-cell[title^="朋友"] .van-cell__title {
  font-size: 17px;
  color: #333;
  font-weight: 700;
}

.van-cell[title^="朋友"] .van-cell__value {
  color: #667eea;
  font-weight: 500;
  font-style: italic;
}

.van-cell:hover {
  background: linear-gradient(90deg, rgba(102, 126, 234, 0.15), rgba(102, 126, 234, 0.08));
  cursor: pointer;
  transform: translateX(4px) scale(1.02);
  box-shadow: 0 2px 6px rgba(102, 126, 234, 0.1);
}

.van-cell:active {
  transform: scale(0.98);
  transition: transform 0.1s ease;
}

@media (max-width: 480px) {
  .message-page {
    padding-top: 56px; /* Adjusted for mobile navbar height */
    padding-bottom: 90px;
  }

  .van-cell-group {
    margin: 12px;
    margin-top: 6px;
    border-radius: 12px;
  }

  .van-cell {
    padding: 16px 18px;
  }

  .van-cell__title {
    font-size: 15px;
  }

  .van-cell__value {
    font-size: 13px;
    max-width: 100px;
  }

  .van-cell[title^="朋友"] .van-cell__title {
    font-size: 16px;
  }
}

@media (max-width: 375px) {
  .message-page {
    padding-top: 52px; /* Further adjusted for smaller screens */
    padding-bottom: 85px;
  }

  .van-cell-group {
    margin: 10px;
    margin-top: 4px;
    border-radius: 10px;
  }

  .van-cell {
    padding: 14px 16px;
  }

  .van-cell__title {
    font-size: 14px;
  }

  .van-cell__value {
    font-size: 12px;
    max-width: 90px;
  }

  .van-cell[title^="朋友"] .van-cell__title {
    font-size: 15px;
  }
}

.van-cell:active {
  transform: scale(0.98);
  transition: transform 0.1s ease;
}

.van-cell-group {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(20px);
}

.van-cell:not(:last-child)::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 20px;
  right: 20px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #e8eaed, transparent);
  opacity: 0.6;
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
  .message-page {
    padding-bottom: 90px; 
  }

  .bottom-nav-background {
    height: 90px; 
  }
}
</style>