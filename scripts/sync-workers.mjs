import { copyFile, cp, mkdir, readdir } from 'node:fs/promises'

// xgis workers have versioned names. Always copy from the installed version.
const source = new URL('../node_modules/xgis-cesium-mars3d/dist/assets/', import.meta.url)
const destination = new URL('../public/assets/', import.meta.url)
await mkdir(destination, { recursive: true })
const workers = (await readdir(source)).filter(name => /^worker-.*\.js$/.test(name))
await Promise.all(workers.map(name => copyFile(new URL(name, source), new URL(name, destination))))
await cp(new URL('data/', source), new URL('data/', destination), { recursive: true })
