<script setup lang="ts">
import { ref } from 'vue'
import { QBtn } from 'quasar'
import type { XViewer } from 'xgis-cesium-mars3d'
import PmtilesVectorLayerWidget from './PmtilesVectorLayerWidget.vue'
import VectorTileStyleLayerWidget from './VectorTileStyleLayerWidget.vue'
import PmtilesRasterLayerWidget from './PmtilesRasterLayerWidget.vue'
import LandcoverLayerWidget from './LandcoverLayerWidget.vue'
import LocalPmtilesLayerWidget from './LocalPmtilesLayerWidget.vue'

defineProps<{ viewer: XViewer }>()

const demos = [
  { id: 'vector', label: 'PMTiles 矢量', widget: PmtilesVectorLayerWidget },
  { id: 'style', label: 'Style v8 矢量', widget: VectorTileStyleLayerWidget },
  { id: 'raster', label: 'PMTiles 栅格', widget: PmtilesRasterLayerWidget },
  { id: 'landcover', label: '地表覆盖', widget: LandcoverLayerWidget },
  { id: 'local', label: '本地 PMTiles · Brotli', widget: LocalPmtilesLayerWidget },
] as const
const enabled = ref({ vector: false, style: false, raster: false, landcover: false, local: false })
</script>

<template>
  <section class="tile-demos" aria-label="瓦片图层示例">
    <template v-for="demo in demos" :key="demo.id">
      <component v-if="enabled[demo.id]" :is="demo.widget" :viewer="viewer" />
    </template>
    <div class="tile-demo-buttons" role="group" aria-label="加载或卸载瓦片图层">
      <QBtn
        v-for="demo in demos"
        :key="demo.id"
        :label="demo.label"
        :aria-pressed="enabled[demo.id]"
        :color="enabled[demo.id] ? 'primary' : undefined"
        flat
        no-caps
        @click="enabled[demo.id] = !enabled[demo.id]"
      />
    </div>
  </section>
</template>

<style scoped>
.tile-demos {
  position: absolute;
  right: 12px;
  bottom: 64px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: max-content;
  max-width: calc(100% - 24px);
}

.tile-demo-buttons, .tile-demos :deep(.tile-demo-status) {
  background: rgba(37, 42, 51, .96);
  border-radius: 3px;
  box-shadow: 0 3px 12px #0005;
  color: #fff;
}

.tile-demo-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 6px;
}

.tile-demo-buttons .q-btn {
  min-height: 40px;
  padding-inline: 10px;
}

.tile-demo-buttons .q-btn[aria-pressed='true'] {
  background: #ffffff16;
}

.tile-demos :deep(.tile-demo-status) {
  margin: 0;
  padding: 8px 12px;
  font-size: 13px;
  overflow-wrap: anywhere;
}
</style>
