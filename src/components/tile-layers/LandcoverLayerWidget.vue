<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { QBtn } from 'quasar'
import { Cartesian3, Credit } from 'mars3d-cesium'
import { VectorTileStyleLayer, type XViewer } from 'xgis-cesium-mars3d'

const { viewer } = defineProps<{ viewer: XViewer }>()
const tileUrl = 'http://127.0.0.1:10008/tiles/landcover-vector/{z}/{x}/{y}'
// 分类来自服务的 landcover 子图层，属性字段为 kind。
const classes = [
  { kind: 'forest', label: '森林', color: '#37834a' },
  { kind: 'scrub', label: '灌丛', color: '#8eaa58' },
  { kind: 'grassland', label: '草地', color: '#b8cf72' },
  { kind: 'farmland', label: '农田', color: '#e6ca78' },
  { kind: 'heath', label: '荒原', color: '#b3a587' },
  { kind: 'marsh', label: '湿地', color: '#59a99b' },
  { kind: 'water', label: '水体', color: '#4b9bce' },
  { kind: 'bare_rock', label: '裸岩', color: '#aaa69e' },
  { kind: 'glacier', label: '冰雪', color: '#e4f3fa' },
]
const loading = ref(false)
const errorMessage = ref('')
let layer: VectorTileStyleLayer | undefined
let credit: Credit | undefined
let active = true

function locate() {
  viewer.camera.setView({ destination: Cartesian3.fromDegrees(105, 34, 6500000) })
}

async function load() {
  if (!active || loading.value || viewer.isDestroyed()) return
  loading.value = true
  errorMessage.value = ''
  try {
    // 先保存实例，关闭组件时即可取消尚未完成的加载。
    layer ??= new VectorTileStyleLayer(viewer, {
      applyBackground: false,
      onResourceError(event) {
        if (!active) return
        errorMessage.value = '部分地表覆盖瓦片加载失败，请确认本地 10008 端口服务可用后重试。'
        console.error('地表覆盖瓦片加载失败', event.error ?? event)
      },
    })
    await layer.setStyle({
      version: 8,
      sources: {
        landcover: { type: 'vector', tiles: [tileUrl], minzoom: 0, maxzoom: 10 },
      },
      layers: [{
        id: 'landcover-fill',
        type: 'fill',
        source: 'landcover',
        'source-layer': 'landcover',
        paint: {
          'fill-color': ['match', ['get', 'kind'], ...classes.flatMap(item => [item.kind, item.color]), '#b5b0a1'],
          'fill-opacity': 0.7,
        },
      }],
    })
    if (!active || viewer.isDestroyed()) return
    if (!credit) {
      credit = new Credit('© OpenStreetMap contributors · <a href="https://esa-worldcover.org/en/data-access" target="_blank" rel="noopener noreferrer">ESA WorldCover 2021</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>', true)
      viewer.creditDisplay.addStaticCredit(credit)
    }
  } catch (error) {
    if (!active) return
    errorMessage.value = '地表覆盖图层加载失败，请确认本地服务可用后重试。'
    console.error('地表覆盖图层加载失败', error)
  } finally {
    if (active) loading.value = false
  }
}

onMounted(() => {
  locate()
  void load()
})
onBeforeUnmount(() => {
  active = false
  layer?.destroy()
  if (credit && !viewer.isDestroyed()) viewer.creditDisplay.removeStaticCredit(credit)
})
</script>

<template>
  <section class="tile-demo-status landcover-panel" aria-label="地表覆盖图例">
    <div class="text-subtitle2">地表覆盖</div>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <p v-else role="status">{{ loading ? '正在加载地表覆盖…' : '已启用地表覆盖，可缩放地图查看分类。' }}</p>
    <ul class="landcover-legend">
      <li v-for="item in classes" :key="item.kind">
        <span class="landcover-swatch" :style="{ backgroundColor: item.color }" aria-hidden="true"></span>
        {{ item.label }}
      </li>
    </ul>
    <div class="actions">
      <QBtn v-if="errorMessage" flat dense label="重试" :loading="loading" @click="load" />
      <QBtn flat dense label="中国视图" @click="locate" />
    </div>
  </section>
</template>

<style scoped>
.landcover-panel { width: 320px; max-width: 100%; max-height: 45dvh; overflow: auto; }
.landcover-panel p { margin: 6px 0; }
.landcover-legend { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; list-style: none; margin: 12px 0; padding: 0; }
.landcover-legend li { display: flex; align-items: center; gap: 6px; }
.landcover-swatch { width: 12px; height: 12px; border: 1px solid #ffffff50; flex-shrink: 0; }
</style>
