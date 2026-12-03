import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { PmtilesLayerHandle, XViewer } from 'xgis-cesium-mars3d'

export function usePmtilesWidget<Handle extends PmtilesLayerHandle>(
  viewer: XViewer,
  createLayer: (onError: (message: string) => void) => Handle,
  onReady: (layer: Handle) => void,
) {
  const loading = ref(true)
  const errorMessage = ref('')
  let active = true
  let layer: Handle | undefined

  onMounted(async () => {
    try {
      layer = createLayer(message => {
        if (active) errorMessage.value = message
      })
      await layer.ready
      if (active && !viewer.isDestroyed()) onReady(layer)
    } catch (error) {
      if (active) {
        errorMessage.value = error instanceof Error ? error.message : String(error)
        layer?.destroy()
      }
    } finally {
      if (active) loading.value = false
    }
  })

  onBeforeUnmount(() => {
    active = false
    layer?.destroy()
  })

  return { loading, errorMessage }
}
