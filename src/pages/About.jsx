import { useRef, useState } from 'react'
import StatusBanner from '../components/StatusBanner'
import { exportCollection, validateBackupText } from '../utils/backup'

const cardClass =
  'rounded-2xl border border-white/10 bg-pokedex-surface p-6 shadow-xl shadow-black/30 backdrop-blur-md'

export default function About({ items, isLoading, error, onRetry, onReset, onImport }) {
  const fileInputRef = useRef(null)
  const [backupNotice, setBackupNotice] = useState(null)

  const handleReset = () => {
    const confirmed = window.confirm(
      'Kembalikan ke 20 data awal dari PokéAPI? Semua perubahan, Pokémon buatanmu, dan anggota tim akan hilang.',
    )
    if (confirmed) {
      setBackupNotice(null)
      onReset()
    }
  }

  const handleExport = () => {
    exportCollection(items)
    setBackupNotice({
      type: 'success',
      text: `Berhasil mengekspor ${items.length} Pokémon ke file JSON.`,
    })
  }

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const text = await file.text()
      const result = validateBackupText(text, file.size)

      if (!result.ok) {
        setBackupNotice({ type: 'error', text: result.error })
        return
      }

      const confirmed = window.confirm(
        `Impor ${result.items.length} Pokémon dari "${file.name}"? Koleksi saat ini akan ditimpa.`,
      )
      if (!confirmed) return

      onImport(result.items)

      const extra =
        result.trimmedTeamCount > 0
          ? ` (${result.trimmedTeamCount} anggota tim berlebih dilepas agar maksimal 6 anggota).`
          : ''
      setBackupNotice({
        type: 'success',
        text: `Berhasil mengimpor ${result.items.length} Pokémon.${extra}`,
      })
    } catch {
      setBackupNotice({
        type: 'error',
        text: 'Gagal membaca file cadangan. Pastikan file dapat diakses.',
      })
    }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-slate-100">About PokéDex Manager</h1>

      <StatusBanner isLoading={isLoading} error={error} onRetry={onRetry} />

      <div className={cardClass}>
        <h2 className="text-lg font-semibold text-slate-100">Tujuan aplikasi</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          PokéDex Manager membantu penggemar Pokémon, kolektor, dan pemain kasual
          mencatat koleksi, mengelompokkannya, serta melihat ringkasan tipe dan
          status tangkapan dalam satu tempat. Semua data tersimpan di browser
          kamu (localStorage), tanpa akun dan tanpa server.
        </p>
      </div>

      <div className={cardClass}>
        <h2 className="text-lg font-semibold text-slate-100">Panduan Team Power & Type Synergy</h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-slate-300">
          <li>
            Di halaman Explore, klik <strong className="text-slate-100">Tambah ke tim</strong> pada Pokémon
            pilihanmu (maksimal 6 anggota).
          </li>
          <li>
            Buka Dashboard. Kartu <strong className="text-slate-100">Active Team</strong> menampilkan
            anggota dan <strong className="text-slate-100">Total Team Power</strong>, yaitu jumlah HP,
            Attack, Defense, dan Speed semua anggota.
          </li>
          <li>
            <strong className="text-slate-100">Kelemahan tim</strong> dan{' '}
            <strong className="text-slate-100">Ketahanan tim</strong> menunjukkan tipe serangan lawan.
            Angka "lemah 2 / tahan 1" berarti 2 anggota lemah dan 1 anggota tahan terhadap tipe itu.
            Tipe tampil jika salah satu sisi lebih banyak.
          </li>
          <li>Ganti anggota tim untuk mencoba kombinasi yang lebih seimbang.</li>
        </ol>
      </div>

      <div className={cardClass}>
        <h2 className="text-lg font-semibold text-slate-100">Sumber data dan kredit</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Data awal diambil dari{' '}
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-300 underline hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue"
          >
            PokéAPI
          </a>
          . Pokémon dan nama terkait adalah merek dagang milik Nintendo, Game
          Freak, dan The Pokémon Company. Proyek ini dibuat untuk belajar dan
          tidak berafiliasi dengan mereka.
        </p>
      </div>

      <div className={cardClass}>
        <h2 className="text-lg font-semibold text-slate-100">Cadangan data (Ekspor / Impor JSON)</h2>
        <p className="mt-2 text-sm text-slate-300">
          Unduh koleksi kamu sebagai file <code className="text-slate-100">.json</code> untuk cadangan,
          atau pulihkan koleksi dari file cadangan sebelumnya (menimpa koleksi
          saat ini).
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[44px] w-full rounded-full bg-pokedex-blue px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue sm:w-auto"
          >
            Ekspor Koleksi (JSON)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] w-full rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-slate-200 transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue sm:w-auto"
          >
            Impor Koleksi (JSON)
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Pilih file cadangan JSON"
          />
        </div>

        {backupNotice && (
          <p
            role="status"
            className={`mt-3 rounded-xl border px-3.5 py-2.5 text-sm ${
              backupNotice.type === 'error'
                ? 'border-red-400/30 bg-red-500/15 text-red-200'
                : 'border-emerald-400/30 bg-emerald-500/15 text-emerald-200'
            }`}
          >
            {backupNotice.text}
          </p>
        )}
      </div>

      <div className={cardClass}>
        <h2 className="text-lg font-semibold text-slate-100">Reset data</h2>
        <p className="mt-2 text-sm text-slate-300">
          Mengambil ulang 20 data awal dari PokéAPI. Prosesnya beberapa detik,
          statusnya tampil di bagian atas halaman ini.
        </p>
        <button
          type="button"
          onClick={handleReset}
          disabled={isLoading}
          className="mt-4 min-h-[44px] w-full rounded-full bg-pokedex-red px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-red disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          Reset to Default API Data
        </button>
      </div>
    </section>
  )
}
