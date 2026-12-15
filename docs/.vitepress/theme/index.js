import DefaultTheme from 'vitepress/theme'
import FileTree from './components/FileTree.vue'
import { setupPageviewTracker } from './tracker.js'

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router }) {
    app.component('FileTree', FileTree)
    setupPageviewTracker(router)
  }
}