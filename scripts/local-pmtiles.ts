import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { pipeline } from 'node:stream'
import type { Connect, Plugin } from 'vite'

export const defaultPmtilesFile = 'D:/工作空间/2026项目/长光项目/长光数据/osm-vector-china-12.pmtiles'

/** 仅发布配置的单个档案，不接受请求参数指定磁盘路径。 */
export function localPmtilesPlugin(filePath: string): Plugin {
  let route = '/local-pmtiles/osm-vector-china-12.pmtiles'
  const serve: Connect.NextHandleFunction = async (req, res, next) => {
    if (req.url?.split('?')[0] !== route) return next()
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end()
      return
    }
    try {
      const info = await stat(filePath)
      if (!info.isFile()) throw new Error('Not a file')
      res.setHeader('Accept-Ranges', 'bytes')
      res.setHeader('Content-Type', 'application/vnd.pmtiles')
      res.setHeader('Cache-Control', 'no-cache')
      res.setHeader('ETag', `"${info.size}-${info.mtimeMs}"`)
      let start = 0
      let end = info.size - 1
      const range = req.headers.range
      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range)
        if (match && (match[1] || match[2])) {
          start = match[1] ? Number(match[1]) : Math.max(0, info.size - Number(match[2]))
          end = match[1] && match[2] ? Math.min(Number(match[2]), end) : end
        }
        if (!match || (!match[1] && !match[2]) || !Number.isSafeInteger(start) ||
            !Number.isSafeInteger(end) || start > end || start >= info.size ||
            (!match[1] && Number(match[2]) === 0)) {
          res.writeHead(416, { 'Content-Range': `bytes */${info.size}` }).end()
          return
        }
        res.statusCode = 206
        res.setHeader('Content-Range', `bytes ${start}-${end}/${info.size}`)
      }
      res.setHeader('Content-Length', end - start + 1)
      if (req.method === 'HEAD') res.end()
      else pipeline(createReadStream(filePath, { start, end }), res, () => {})
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
        .end('测试档案不可用，请配置 PMTILES_FILE 或使用“选择本地文件”。')
    }
  }
  return {
    name: 'local-pmtiles',
    configResolved(config) { route = `${config.base}local-pmtiles/osm-vector-china-12.pmtiles` },
    configureServer(server) { server.middlewares.use(serve) },
    configurePreviewServer(server) { server.middlewares.use(serve) },
  }
}
