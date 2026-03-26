import { createApp } from 'vue'
import { createPinia } from 'pinia'

import'vant/lib/index.css'
import {Field,Tab,Tabs,NavBar,Tabbar,TabbarItem,Cell,CellGroup,Image,Button} from 'vant'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.use(Button)
app.use(NavBar)
app.use(Tabbar)
app.use(TabbarItem)
app.use(Cell)
app.use(CellGroup)
app.use(Image)
app.use(Button)
app.use(Tab)
app.use(Tabs)
app.use(Field)

app.mount('#app')
