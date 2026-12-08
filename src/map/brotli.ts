import init, { decompress } from 'brotli-dec-wasm/web'
import wasmUrl from 'brotli-dec-wasm/web/bg.wasm?url&inline'

// 懒加载模块并内联 WASM，本地浏览无需 CDN 或额外解压服务。
let ready: ReturnType<typeof init> | undefined

export async function decompressBrotli(data: ArrayBuffer): Promise<ArrayBuffer> {
  await (ready ??= init({ module_or_path: wasmUrl }))
  // WASM 内存会复用，返回独立缓冲区供瓦片缓存和 Worker 使用。
  return decompress(new Uint8Array(data)).slice().buffer
}
