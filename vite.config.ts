import { Agent } from 'node:https'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import {mars3dPlugin} from 'vite-plugin-mars3d';
import { defaultPmtilesFile, localPmtilesPlugin } from './scripts/local-pmtiles.ts'

const proxyOptions = { keepAlive: true, proxyEnv: process.env }
const archiveAgent = new Agent(proxyOptions)

// https://vite.dev/config/ { cesiumPackageName: "cesium" }
export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    mars3dPlugin({ useStatic: true, injectCss: false }),
    localPmtilesPlugin(process.env.PMTILES_FILE ?? loadEnv(mode, process.cwd(), 'PMTILES_').PMTILES_FILE ?? defaultPmtilesFile),
  ],
  // The library imports the same static Cesium instance; do not prebundle it separately.
  optimizeDeps: { exclude: ['xgis-cesium-mars3d'] },
  resolve: { dedupe: ['vue'] },
  server: {
    proxy: {
      '^/pmtiles-protomaps/v4\\.pmtiles(?:\\?.*)?$': {
        target: 'https://latest.protomaps.com',
        changeOrigin: true,
        agent: archiveAgent,
        rewrite: path => path.replace('/pmtiles-protomaps', ''),
      },
      '^/pmtiles-air/flowers\\.pmtiles(?:\\?.*)?$': {
        target: 'https://air.mtn.tw',
        changeOrigin: true,
        agent: archiveAgent,
        rewrite: path => path.replace('/pmtiles-air', ''),
      },
    },
  },
}))
