
import { createRouter, createWebHistory } from 'vue-router'

// 1.懒加载导入页面组件(路由懒加载，按需加载)(ai优化的,本来是正常引用)
const Home = () => import('../views/Home.vue') 
const Friend = () => import('../views/Friend.vue') 
const Publish = () => import('../views/Publish.vue') 
const Message = () => import('../views/Message.vue') 
const Mine = () => import('../views/Mine.vue') 
const Login = () => import('../views/Login.vue') 



// 2.定义路由规则
const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  //首页
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: {
      title: '首页', 
      showTabbar: true, 
    }
  },
  //好友
  {
    path: '/friend',
    name: 'Friend',
    component: Friend,
    meta: {
      title: '好友', 
      showTabbar: true, 
    }
  },
  //发布视频
  {
    path: '/publish',
    name: 'Publish',
    component: Publish,
    meta: {
      title: '发布视频', 
      showTabbar: true, 
    }
  },
  //消息
  {
    path: '/message',
    name: 'Message',
    component: Message,
    meta: {
      title: '消息', 
      showTabbar: true, 
    }
  },
  //我的
  {
    path: '/mine',
    name: 'Mine',
    component: Mine,
    meta: {
      title: '我的', 
      showTabbar: true, 
    }
  },
  
  //404页面(兜底路由)(ai优化的)
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home',
  },
  //登录
  {
    path: '/login',
    component: Login,
  },
]
// 3.创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  //切换页面自动回到顶部
  scrollBehavior() {
    return {
      top: 0,
    }
  }
 })


// 4.路由守卫：动态修改页面标题(此处问过ai关于路由守卫)to:当前路由对象 from:上一个路由对象 next:放行函数
router.beforeEach((to, from, next) => {
  // 1.判断是否需要修改页面标题
  if (to.meta.title) {
    document.title = to.meta.title 
  }
  next()
})
router.beforeEach((to, from, next) => {
  const isLogin = !!localStorage.getItem('token') //判断本地是否有token

  // 需要登录的页面
  const needLoginPages = ['/mine', '/publish', '/message', '/friend']

  if (needLoginPages.includes(to.path)) { //一级判断是否为需要登录的页面
    if (isLogin) {
      next()
    } else {
      next('/login')
    }
  } else {
    next()
  }
  
})

export default router