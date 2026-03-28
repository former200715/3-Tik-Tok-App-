<template>
  <div class="friend-page">
    <!-- 顶部导航 -->
    <van-nav-bar title="好友" fixed />
    <div class="empty-box">
      <h2>🚧 功能正在开发中</h2>
      <p>敬请期待 ~</p>
    </div>

      </div>
</template>

<script setup>
</script>

<style scoped>

.empty-box {
  text-align: center;
  margin-top: 200px;
  color: #666;
}

.bottom-nav-background {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px; 
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2)); /* Gradient background */
   backdrop-filter: blur(15px);   /*模糊背景 */
  z-index: 100; 
  pointer-events: none; /*底部不接收点击事件*/
  border-top: 1px solid rgba(102, 126, 234, 0.3); 
}
</style>