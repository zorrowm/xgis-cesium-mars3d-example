<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { QBanner, QBtn, QCard, QCardSection, QSelect, QToggle } from 'quasar'
import { Cartesian3 } from 'mars3d-cesium'
import { VectorTileStyleLayer, type XViewer } from 'xgis-cesium-mars3d'

const { viewer } = defineProps<{ viewer: XViewer }>()
const styleUrl = 'https://demotiles.maplibre.org/style.json'
const loading = ref(false)
const errorMessage = ref('')
const resourceError = ref('')
const visible = ref(true)
const layerIds = ref<string[]>([])
const selectedLayerId = ref('')
const hiddenLayerIds = ref<string[]>([])
const selectedLayerVisible = computed(() => !hiddenLayerIds.value.includes(selectedLayerId.value))
let layer: VectorTileStyleLayer | undefined
let active = true

function locate() {
  viewer.camera.setView({ destination: Cartesian3.fromDegrees(10, 35, 18000000) })
}

async function loadStyle() {
  if (!active || loading.value || viewer.isDestroyed()) return
  loading.value = true
  errorMessage.value = ''
  resourceError.value = ''

  try {
    // 保存实例后再等待样式，关闭时可以取消初始化并释放 primitive。
    layer ??= new VectorTileStyleLayer(viewer, {
      onResourceError(event) {
        if (!active) return
        resourceError.value = '部分瓦片、字体或精灵加载失败，可重新加载。'
        console.error('矢量瓦片资源加载失败', event.error ?? event)
      },
    })
    await layer.setStyle(styleUrl)
    if (!active) return
    layer.show = visible.value
    layerIds.value = [...layer.layerIds.keys()]
    if (!layerIds.value.includes(selectedLayerId.value)) selectedLayerId.value = layerIds.value[0] ?? ''
    hiddenLayerIds.value = hiddenLayerIds.value.filter(id => layerIds.value.includes(id))
    for (const id of hiddenLayerIds.value) layer.setLayerVisibility(id, false)
  } catch (error) {
    if (!active) return
    errorMessage.value = '样式加载失败，可重新加载。'
    console.error('矢量瓦片样式加载失败', error)
  } finally {
    if (active) loading.value = false
  }
}

function setVisible(show: boolean) {
  if (!layer) return
  layer.show = show
  visible.value = show
}

function setSelectedLayerVisible(show: boolean) {
  if (!layer || !selectedLayerId.value) return
  layer.setLayerVisibility(selectedLayerId.value, show)
  hiddenLayerIds.value = show
    ? hiddenLayerIds.value.filter(id => id !== selectedLayerId.value)
    : [...hiddenLayerIds.value, selectedLayerId.value]
}

onMounted(() => {
  locate()
  void loadStyle()
})
onBeforeUnmount(() => {
  active = false
  layer?.destroy()
})
</script>

<template>
  <QCard flat dark class="style-panel">
    <QCardSection class="q-pb-sm">
      <div class="text-subtitle1">Style v8 矢量瓦片图层</div>
      <a :href="styleUrl" target="_blank" rel="noopener noreferrer" class="text-grey-4 style-url">{{ styleUrl }}</a>
    </QCardSection>
    <QCardSection class="q-pt-sm q-gutter-y-sm">
      <div class="text-caption text-grey-4" role="status">
        <template v-if="loading">正在加载矢量瓦片样式…</template>
        <template v-else-if="layerIds.length">已加载 {{ layerIds.length }} 个子图层</template>
      </div>
      <QToggle
        :model-value="visible"
        label="显示矢量瓦片"
        :disable="loading || !layerIds.length"
        @update:model-value="setVisible"
      />
      <template v-if="layerIds.length">
        <QSelect
          v-model="selectedLayerId"
          outlined
          dense
          label="样式子图层"
          :options="layerIds"
          :disable="loading"
        />
        <QToggle
          :model-value="selectedLayerVisible"
          label="显示所选子图层"
          :disable="loading || !visible"
          @update:model-value="setSelectedLayerVisible"
        />
      </template>
      <div class="actions">
        <QBtn color="primary" label="重新加载" :loading="loading" @click="loadStyle" />
        <QBtn flat label="全球视图" @click="locate" />
      </div>
      <QBanner v-if="errorMessage || resourceError" dense class="bg-red-10 text-white" role="alert">
        {{ errorMessage || resourceError }}
      </QBanner>
      <div class="text-caption text-grey-4">
        地图数据 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" class="text-grey-4">OpenStreetMap</a>
        · 样式与服务 <a href="https://maplibre.org/" target="_blank" rel="noopener noreferrer" class="text-grey-4">MapLibre</a>
      </div>
    </QCardSection>
  </QCard>
</template>

<style scoped>
.style-panel {
  width: 100%;
  max-height: 52dvh;
  overflow: auto;
  background: rgba(37, 42, 51, .96);
  box-shadow: 0 3px 12px #0005;
}

.style-url {
  overflow-wrap: anywhere;
}
</style>
