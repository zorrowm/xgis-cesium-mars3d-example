<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { Cartesian3, Credit } from 'mars3d-cesium'
import { addPmtilesVectorLayer, type XViewer } from 'xgis-cesium-mars3d'
import { usePmtilesWidget } from './usePmtilesWidget'

const { viewer } = defineProps<{ viewer: XViewer }>()
// 通过同源代理请求，保留 Range，避免源站的跨域限制。
const archive = `${import.meta.env.BASE_URL}pmtiles-protomaps/v4.pmtiles`
let credit: Credit | undefined

const { loading, errorMessage } = usePmtilesWidget(viewer, onError => addPmtilesVectorLayer(viewer, {
  archive,
  sourceId: 'protomaps',
  onError,
  style: {
    version: 8,
    sources: { protomaps: { type: 'vector' } },
    // source-layer 对应 PMTiles 中的 MVT 子图层。
    layers: [
      { id: 'earth', type: 'fill', source: 'protomaps', 'source-layer': 'earth', paint: { 'fill-color': '#e4e9da' } },
      { id: 'water', type: 'fill', source: 'protomaps', 'source-layer': 'water', paint: { 'fill-color': '#9ccae2' } },
      { id: 'roads', type: 'line', source: 'protomaps', 'source-layer': 'roads', minzoom: 6, paint: { 'line-color': '#9b601e', 'line-width': 1.25 } },
    ],
  },
}), () => {
  credit = new Credit(
    '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>',
    true,
  )
  viewer.creditDisplay.addStaticCredit(credit)
  viewer.camera.setView({ destination: Cartesian3.fromDegrees(121.47, 31.23, 180000) })
})

onBeforeUnmount(() => {
  if (credit && !viewer.isDestroyed()) viewer.creditDisplay.removeStaticCredit(credit)
})
</script>

<template>
  <p v-if="errorMessage" class="tile-demo-status" role="alert">PMTiles 矢量：{{ errorMessage }}</p>
  <p v-else-if="loading" class="tile-demo-status" role="status">正在加载 PMTiles 矢量…</p>
</template>
