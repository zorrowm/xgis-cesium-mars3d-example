import type { VectorTileStyle } from 'xgis-cesium-mars3d'

/** Shortbread 1.1 示例样式，不依赖在线字体或精灵。 */
export const shortbreadStyle: VectorTileStyle = {
  version: 8,
  sources: { local: { type: 'vector' } },
  layers: [
    { id: 'background', type: 'background', paint: { 'background-color': '#e8e5dc' } },
    { id: 'ocean', type: 'fill', source: 'local', 'source-layer': 'ocean', paint: { 'fill-color': '#9ccae2' } },
    {
      id: 'land', type: 'fill', source: 'local', 'source-layer': 'land',
      paint: { 'fill-color': ['match', ['get', 'kind'], 'forest', '#b5cea4', 'wood', '#b5cea4', 'grass', '#c8d9b0', 'park', '#c8d9b0', '#ddd9c9'] },
    },
    { id: 'water', type: 'fill', source: 'local', 'source-layer': 'water_polygons', paint: { 'fill-color': '#9ccae2' } },
    { id: 'waterways', type: 'line', source: 'local', 'source-layer': 'water_lines', paint: { 'line-color': '#79b5d4', 'line-width': 1.2 } },
    { id: 'buildings', type: 'fill', source: 'local', 'source-layer': 'buildings', paint: { 'fill-color': '#c0b6aa', 'fill-outline-color': '#a69c91' } },
    {
      id: 'streets', type: 'line', source: 'local', 'source-layer': 'streets', minzoom: 5,
      paint: {
        'line-color': ['match', ['get', 'kind'], 'motorway', '#d58f51', 'trunk', '#d58f51', 'primary', '#e5b879', '#ffffff'],
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 0.5, 10, 1.2, 14, 3],
      },
    },
    { id: 'boundaries', type: 'line', source: 'local', 'source-layer': 'boundaries', paint: { 'line-color': '#8b7891', 'line-width': 1, 'line-dasharray': [3, 2] } },
  ],
}
