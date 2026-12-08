import { Compression, FileSource, PMTiles, SharedPromiseCache, type Source } from 'pmtiles'

/** 按需读取本地文件或 Range 服务，兼容 Brotli、Gzip 和无压缩的 PMTiles v3。 */
export function createBrotliArchive(input: File | string | Source): PMTiles {
  const source = typeof File !== 'undefined' && input instanceof File ? new FileSource(input) : input as string | Source
  const archive = new PMTiles(source)
  const defaultDecompress = archive.decompress
  archive.decompress = async (data, compression) => {
    if (compression === Compression.Brotli) {
      const { decompressBrotli } = await import('./brotli')
      return decompressBrotli(data)
    }
    return defaultDecompress(data, compression)
  }
  // PMTiles 的目录缓存单独持有解压器，只替换 archive.decompress 无法解压 Brotli 目录。
  archive.cache = new SharedPromiseCache(100, true, archive.decompress)
  return archive
}
