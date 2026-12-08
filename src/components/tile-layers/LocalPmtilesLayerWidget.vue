<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { QBtn } from 'quasar'
import { Cartesian3, Credit, Rectangle } from 'mars3d-cesium'
import { Compression, type Header } from 'pmtiles'
import { addPmtilesVectorLayer, type PmtilesVectorLayerHandle, type XViewer } from 'xgis-cesium-mars3d'
import { createBrotliArchive } from '../../map/pmtilesArchive'
import { shortbreadStyle } from '../../map/shortbreadStyle'

const { viewer } = defineProps<{ viewer: XViewer }>()
const testUrl = `${import.meta.env.BASE_URL}local-pmtiles/osm-vector-china-12.pmtiles`
const fileInput = ref<HTMLInputElement>()
const loading = ref(false)
const errorMessage = ref('')
const fileName = ref('osm-vector-china-12.pmtiles')
const header = shallowRef<Header>()
let layer: PmtilesVectorLayerHandle | undefined
let credit: Credit | undefined
let active = true

function compressionName(value: Compression) {
  return ({ [Compression.None]: '无压缩', [Compression.Gzip]: 'Gzip', [Compression.Brotli]: 'Brotli', [Compression.Zstd]: 'Zstd', [Compression.Unknown]: '未知' })[value]
}

function locate() {
  const bounds = header.value
  if (bounds && !viewer.isDestroyed()) {
    viewer.camera.setView({ destination: Rectangle.fromDegrees(bounds.minLon, bounds.minLat, bounds.maxLon, bounds.maxLat) })
  }
}

function locateBeijing() {
  viewer.camera.setView({ destination: Cartesian3.fromDegrees(116.39, 39.9, 45000) })
}

function release() {
  layer?.destroy()
  layer = undefined
  if (credit && !viewer.isDestroyed()) viewer.creditDisplay.removeStaticCredit(credit)
  credit = undefined
}

async function load(input: string | File = testUrl) {
  if (!active || loading.value || viewer.isDestroyed()) return
  release()
  loading.value = true
  errorMessage.value = ''
  header.value = undefined
  fileName.value = typeof input === 'string' ? 'osm-vector-china-12.pmtiles' : input.name
  try {
    // FileSource 使用 File.slice；URL 使用 HTTP Range，均不会读取整个 GB 级档案。
    const archive = createBrotliArchive(input)
    layer = addPmtilesVectorLayer(viewer, {
      archive,
      sourceId: 'local',
      style: shortbreadStyle,
      onError(message) { if (active) errorMessage.value = message },
    })
    await layer.ready
    if (!active || viewer.isDestroyed()) return
    header.value = await archive.getHeader()
    if (!active || viewer.isDestroyed()) return
    credit = new Credit('<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>', true)
    viewer.creditDisplay.addStaticCredit(credit)
    locate()
  } catch (error) {
    if (!active) return
    errorMessage.value = `${error instanceof Error ? error.message : String(error)}。可重新加载，或选择本地 Shortbread 矢量 PMTiles 文件。`
    release()
  } finally {
    if (active) loading.value = false
  }
}

function selectFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = '' // 允许再次选择同一文件重试。
  if (file) void load(file)
}

onMounted(() => { void load() })
onBeforeUnmount(() => {
  active = false
  release()
})
</script>

<template>
  <section class="tile-demo-status local-pmtiles-panel" aria-label="本地 PMTiles 浏览" :aria-busy="loading">
    <div class="text-subtitle2">本地 PMTiles · Brotli</div>
    <p class="local-file-name">{{ fileName }}</p>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <p v-else-if="loading" role="status">正在读取档案并加载图层…</p>
    <p v-else-if="header" role="status">图层已就绪，缩放地图浏览；瓦片随视野按需解压。</p>
    <dl v-if="header" class="archive-info">
      <dt>目录 / 元数据</dt><dd>{{ compressionName(header.internalCompression) }}</dd>
      <dt>矢量瓦片</dt><dd>{{ compressionName(header.tileCompression) }}</dd>
      <dt>数据级别</dt><dd>{{ header.minZoom }}–{{ header.maxZoom }} 级</dd>
    </dl>
    <p class="text-grey-4">适用 Shortbread 图层结构，无需上传文件。</p>
    <div class="actions">
      <QBtn flat no-caps label="加载测试数据" :disable="loading" @click="load()" />
      <QBtn flat no-caps label="选择本地文件" :disable="loading" @click="fileInput?.click()" />
      <QBtn flat no-caps label="数据范围" :disable="!header || loading" @click="locate" />
      <QBtn flat no-caps label="北京街道" :disable="!header || loading" @click="locateBeijing" />
    </div>
    <input ref="fileInput" type="file" accept=".pmtiles" aria-label="选择本地 Shortbread PMTiles 文件" hidden @change="selectFile" />
  </section>
</template>

<style scoped>
.local-pmtiles-panel { width: 370px; max-width: 100%; max-height: 50dvh; overflow: auto; }
.local-pmtiles-panel p { margin: 6px 0; }
.local-file-name { overflow-wrap: anywhere; color: #c1c9d6; }
.archive-info { display: grid; grid-template-columns: 1fr auto; gap: 6px 16px; margin: 12px 0; font-variant-numeric: tabular-nums; }
.archive-info dd { margin: 0; }
.actions { gap: 4px; margin-top: 8px; }
.actions .q-btn { min-height: 40px; }
</style>
