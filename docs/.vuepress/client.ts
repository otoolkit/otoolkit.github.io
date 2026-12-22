import { defineClientConfig } from 'vuepress/client'
import LandingPage from './components/LandingPage.vue'
import ToolMatrix from './components/ToolMatrix.vue'

export default defineClientConfig({
  enhance({ app }) {
    app.component('LandingPage', LandingPage)
    app.component('ToolMatrix', ToolMatrix)
  },
})
