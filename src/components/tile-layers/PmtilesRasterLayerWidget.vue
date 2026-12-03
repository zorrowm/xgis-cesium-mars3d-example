<script setup lang="ts">
import { addPmtilesRasterLayer, type XViewer } from 'xgis-cesium-mars3d'
import { usePmtilesWidget } from './usePmtilesWidget'

const { viewer } = defineProps<{ viewer: XViewer }>()
const archive = import.meta.env.DEV
  ? `${import.meta.env.BASE_URL}pmtiles-air/flowers.pmtiles`
  : 'https://air.mtn.tw/flowers.pmtiles'

const { loading, errorMessage } = usePmtilesWidget(viewer, onError => addPmtilesRasterLayer(viewer, {
  archive,
  tileSize: 512,
  onError,
}), layer => {
  const rectangle = layer.provider?.rectangle
  if (rectangle) viewer.camera.setView({ destination: rectangle })
})
</script>

<template>
  <p v-if="errorMessage" class="tile-demo-status" role="alert">PMTiles 栅格：{{ errorMessage }}</p>
  <p v-else-if="loading" class="tile-demo-status" role="status">正在加载 PMTiles 栅格…</p>
</template>
