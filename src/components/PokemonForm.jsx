import { useState } from 'react'
import { POKEMON_TYPES } from '../utils/pokemonTypes'
import PokemonCard from './PokemonCard'
import { capitalize } from '../utils/format'

const STAT_FIELDS = [
  ['hp', 'HP'],
  ['attack', 'Attack'],
  ['defense', 'Defense'],
  ['speed', 'Speed'],
]

const EMPTY_VALUES = {
  name: '',
  type1: '',
  type2: '',
  height: '',
  weight: '',
  baseExperience: '',
  abilities: '',
  hp: '',
  attack: '',
  defense: '',
  speed: '',
  status: 'wishlist',
  notes: '',
}

const isWholeNumber = (value) => /^\d+$/.test(value.trim())
const toNumber = (value) => (value.trim() === '' ? 0 : Number(value))

// PokemonItem -> nilai form (semua berupa string, karena input selalu string)
function toFormValues(pokemon) {
  if (!pokemon) return EMPTY_VALUES
  return {
    name: pokemon.name,
    type1: pokemon.types[0] ?? '',
    type2: pokemon.types[1] ?? '',
    height: String(pokemon.height / 10),
    weight: String(pokemon.weight / 10),
    baseExperience: String(pokemon.baseExperience),
    abilities: pokemon.abilities.join(', '),
    hp: String(pokemon.stats.hp),
    attack: String(pokemon.stats.attack),
    defense: String(pokemon.stats.defense),
    speed: String(pokemon.stats.speed),
    status: pokemon.status,
    notes: pokemon.notes,
  }
}

// Mengembalikan objek error. Objek kosong = semua valid.
function validate(values) {
  const errors = {}

  const name = values.name.trim()
  if (name === '') {
    errors.name = 'Nama Pokémon wajib diisi.'
  } else if (name.length < 3) {
    errors.name = 'Nama Pokémon minimal 3 karakter.'
  }

  if (values.type1 === '') {
    errors.type1 = 'Pilih tipe utama.'
  }
  if (values.type2 !== '' && values.type2 === values.type1) {
    errors.type2 = 'Tipe kedua tidak boleh sama dengan tipe utama.'
  }

  for (const [field, label] of [
    ['height', 'Tinggi'],
    ['weight', 'Berat'],
  ]) {
    const raw = values[field].trim()
    if (raw === '') {
      errors[field] = `${label} wajib diisi.`
    } else if (!Number.isFinite(Number(raw)) || Number(raw) <= 0) {
      errors[field] = `${label} harus berupa angka lebih dari 0.`
    }
  }

  if (values.baseExperience.trim() !== '' && !isWholeNumber(values.baseExperience)) {
    errors.baseExperience = 'Base experience harus bilangan bulat 0 atau lebih.'
  }

  for (const [field, label] of STAT_FIELDS) {
    const raw = values[field]
    if (raw.trim() !== '' && (!isWholeNumber(raw) || Number(raw) > 255)) {
      errors[field] = `${label} harus bilangan bulat 0-255.`
    }
  }

  return errors
}

function fieldClass(hasError) {
  return (
    'min-h-[44px] w-full rounded-xl border bg-slate-900/80 px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 ' +
    (hasError
      ? 'border-red-400 focus:ring-red-400/40'
      : 'border-white/15 focus:border-pokedex-blue focus:ring-pokedex-blue/40')
  )
}

function Field({ label, htmlFor, error, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-200">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-300">{error}</p>}
    </div>
  )
}

export default function PokemonForm({ initialData, onSave, onCancel }) {
  const [values, setValues] = useState(() => toFormValues(initialData))
  const [errors, setErrors] = useState({})
  const isEditing = Boolean(initialData)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const foundErrors = validate(values)
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors)
      return
    }

    const base = initialData ?? {
      id: Date.now(),
      sprite: '',
      isTeamMember: false,
    }

    onSave({
      ...base,
      name: values.name.trim(),
      types: [values.type1, values.type2].filter(Boolean),
      height: Math.max(1, Math.round(Number(values.height) * 10)),
      weight: Math.max(1, Math.round(Number(values.weight) * 10)),
      baseExperience: toNumber(values.baseExperience),
      abilities: values.abilities
        .split(',')
        .map((ability) => ability.trim())
        .filter(Boolean),
      stats: {
        hp: toNumber(values.hp),
        attack: toNumber(values.attack),
        defense: toNumber(values.defense),
        speed: toNumber(values.speed),
      },
      status: values.status,
      notes: values.notes.trim(),
    })
  }

  // Data turunan untuk pratinjau: dihitung ulang tiap render, bukan state baru
  const previewPokemon = {
    id: initialData?.id ?? 0,
    name: values.name.trim(),
    types: [values.type1, values.type2].filter(Boolean),
    sprite: initialData?.sprite ?? '',
    status: values.status,
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-white/10 bg-pokedex-surface p-6 shadow-xl shadow-black/30 backdrop-blur-md lg:col-span-2"
      >
        <h2 className="mb-4 text-xl font-semibold text-slate-100">
          {isEditing ? 'Edit Pokémon' : 'Tambah Pokémon'}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Nama" htmlFor="name" error={errors.name}>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                className={fieldClass(errors.name)}
              />
            </Field>
          </div>

          <Field label="Tipe utama" htmlFor="type1" error={errors.type1}>
            <select
              id="type1"
              name="type1"
              value={values.type1}
              onChange={handleChange}
              aria-invalid={Boolean(errors.type1)}
              className={fieldClass(errors.type1)}
            >
              <option value="">Pilih tipe…</option>
              {POKEMON_TYPES.map((type) => (
                <option key={type} value={type}>
                  {capitalize(type)}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Tipe kedua (opsional)" htmlFor="type2" error={errors.type2}>
            <select
              id="type2"
              name="type2"
              value={values.type2}
              onChange={handleChange}
              aria-invalid={Boolean(errors.type2)}
              className={fieldClass(errors.type2)}
            >
              <option value="">Tidak ada</option>
              {POKEMON_TYPES.map((type) => (
                <option key={type} value={type}>
                  {capitalize(type)}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Tinggi (m)" htmlFor="height" error={errors.height}>
            <input
              id="height"
              name="height"
              type="number"
              step="any"
              value={values.height}
              onChange={handleChange}
              aria-invalid={Boolean(errors.height)}
              className={fieldClass(errors.height)}
            />
          </Field>

          <Field label="Berat (kg)" htmlFor="weight" error={errors.weight}>
            <input
              id="weight"
              name="weight"
              type="number"
              step="any"
              value={values.weight}
              onChange={handleChange}
              aria-invalid={Boolean(errors.weight)}
              className={fieldClass(errors.weight)}
            />
          </Field>

          <Field
            label="Base Experience (opsional)"
            htmlFor="baseExperience"
            error={errors.baseExperience}
          >
            <input
              id="baseExperience"
              name="baseExperience"
              type="number"
              value={values.baseExperience}
              onChange={handleChange}
              aria-invalid={Boolean(errors.baseExperience)}
              className={fieldClass(errors.baseExperience)}
            />
          </Field>

          <Field label="Status" htmlFor="status">
            <select
              id="status"
              name="status"
              value={values.status}
              onChange={handleChange}
              className={fieldClass(false)}
            >
              <option value="wishlist">Wishlist</option>
              <option value="caught">Caught</option>
            </select>
          </Field>

          <div className="sm:col-span-2">
            <Field
              label="Abilities (pisahkan dengan koma, opsional)"
              htmlFor="abilities"
            >
              <input
                id="abilities"
                name="abilities"
                type="text"
                value={values.abilities}
                onChange={handleChange}
                className={fieldClass(false)}
              />
            </Field>
          </div>

          {STAT_FIELDS.map(([key, label]) => (
            <Field
              key={key}
              label={`${label} (0-255, opsional)`}
              htmlFor={key}
              error={errors[key]}
            >
              <input
                id={key}
                name={key}
                type="number"
                value={values[key]}
                onChange={handleChange}
                aria-invalid={Boolean(errors[key])}
                className={fieldClass(errors[key])}
              />
            </Field>
          ))}

          <div className="sm:col-span-2">
            <Field label="Catatan (opsional)" htmlFor="notes">
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={values.notes}
                onChange={handleChange}
                className={fieldClass(false)}
              />
            </Field>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="min-h-[44px] w-full rounded-full bg-pokedex-red px-5 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-red sm:w-auto"
          >
            {isEditing ? 'Simpan perubahan' : 'Tambah Pokémon'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] w-full rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-slate-200 transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pokedex-blue sm:w-auto"
          >
            Batal
          </button>
        </div>
      </form>

      <aside>
        <h2 className="mb-2 text-sm font-medium text-slate-300">Pratinjau kartu</h2>
        <div className="pt-14">
          <PokemonCard pokemon={previewPokemon} isPreview />
        </div>
      </aside>
    </div>
  )
}