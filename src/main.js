import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import {useToDoListOperationsStore} from "./Stores/ToDoListOperationsStore"
import { createPinia } from 'pinia'

createApp(App).use(createPinia(useToDoListOperationsStore)).mount('#app')