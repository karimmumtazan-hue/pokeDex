import { useState } from 'react'

export default function PokemonImage({ src, alt, className = '' }) {
  const [status, setStatus] = useState('loading')

  if (!src || status === 'error') {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80 text-xs text-slate-300`}
      >
        Tidak ada gambar
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {status === 'loading' && (
        <div className="absolute inset-0 animate-pulse rounded-2xl bg-slate-800/80" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`h-full w-full object-contain transition-opacity duration-200 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
