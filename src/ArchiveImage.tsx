import { useState } from 'react'
import { assetUrl, type Asset } from './archiveData'

export function ArchiveImage({ asset, className, fallback }: { asset: Asset; className?: string; fallback?: React.ReactNode }) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  if (state === 'failed') return fallback
  return (
    <>
      {state === 'loading' && fallback}
      <img className={className} src={assetUrl(asset.path)} alt={asset.alt} loading="lazy" data-loading={state === 'loading'} onLoad={() => setState('ready')} onError={() => setState('failed')} />
    </>
  )
}
