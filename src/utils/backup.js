import { POKEMON_TYPES } from './pokemonTypes.js'
import { MAX_TEAM_SIZE } from './team.js'

const MAX_FILE_SIZE_BYTES = 1024 * 1024 // 1 MB
const MAX_ITEMS_COUNT = 500
const VALID_STATUSES = new Set(['caught', 'wishlist'])
const STAT_KEYS = ['hp', 'attack', 'defense', 'speed']

function formatDateStamp(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function exportCollection(items) {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    items,
  }

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `pokedex-backup-${formatDateStamp()}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

function isNonNegativeNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

function sanitizePokemonItem(raw, index) {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return { error: `Item ke-${index + 1} bukan objek yang valid.` }
  }

  if (!Number.isInteger(raw.id) || raw.id < 0) {
    return { error: `Item ke-${index + 1} memiliki id yang tidak valid.` }
  }

  if (typeof raw.name !== 'string' || raw.name.trim() === '') {
    return { error: `Item ke-${index + 1} harus memiliki nama yang tidak kosong.` }
  }

  if (
    !Array.isArray(raw.types) ||
    raw.types.length === 0 ||
    raw.types.length > 2 ||
    !raw.types.every((type) => typeof type === 'string' && POKEMON_TYPES.includes(type))
  ) {
    return { error: `Item "${raw.name}" memiliki tipe Pokémon yang tidak valid.` }
  }

  const uniqueTypes = [...new Set(raw.types)]

  if (typeof raw.stats !== 'object' || raw.stats === null || Array.isArray(raw.stats)) {
    return { error: `Item "${raw.name}" tidak memiliki objek stats yang valid.` }
  }

  const stats = {}
  for (const key of STAT_KEYS) {
    if (!isNonNegativeNumber(raw.stats[key])) {
      return { error: `Stat "${key}" pada "${raw.name}" harus berupa angka 0 atau lebih.` }
    }
    stats[key] = raw.stats[key]
  }

  if (!VALID_STATUSES.has(raw.status)) {
    return { error: `Status pada "${raw.name}" harus "caught" atau "wishlist".` }
  }

  const sprite = raw.sprite ?? ''
  if (typeof sprite !== 'string' || (sprite !== '' && !sprite.startsWith('https://'))) {
    return { error: `Sprite pada "${raw.name}" harus kosong atau diawali https://.` }
  }

  const height = raw.height ?? 1
  const weight = raw.weight ?? 1
  const baseExperience = raw.baseExperience ?? 0

  if (
    !isNonNegativeNumber(height) ||
    !isNonNegativeNumber(weight) ||
    !isNonNegativeNumber(baseExperience)
  ) {
    return { error: `Nilai tinggi, berat, atau baseExperience pada "${raw.name}" tidak valid.` }
  }

  const abilities = Array.isArray(raw.abilities)
    ? raw.abilities
        .filter((ability) => typeof ability === 'string')
        .map((ability) => ability.trim())
        .filter(Boolean)
    : []

  const notes = typeof raw.notes === 'string' ? raw.notes : ''

  return {
    item: {
      id: raw.id,
      name: raw.name.trim(),
      types: uniqueTypes,
      sprite,
      height,
      weight,
      baseExperience,
      abilities,
      stats,
      status: raw.status,
      isTeamMember: Boolean(raw.isTeamMember),
      notes,
    },
  }
}

export function validateBackupText(text, fileSize = text.length) {
  if (fileSize > MAX_FILE_SIZE_BYTES) {
    return { ok: false, error: 'Ukuran file terlalu besar (maksimal 1 MB).' }
  }

  if (typeof text !== 'string' || text.trim() === '') {
    return { ok: false, error: 'File cadangan kosong.' }
  }

  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    return { ok: false, error: 'File bukan JSON yang valid.' }
  }

  if (typeof parsed !== 'object' || parsed === null || !Array.isArray(parsed.items)) {
    return { ok: false, error: 'Format file tidak sesuai: properti "items" berupa array tidak ditemukan.' }
  }

  if (parsed.items.length > MAX_ITEMS_COUNT) {
    return { ok: false, error: `Jumlah item melebihi batas maksimal (${MAX_ITEMS_COUNT}).` }
  }

  const seenIds = new Set()
  const sanitizedItems = []
  let teamCount = 0
  let trimmedTeamCount = 0

  for (let i = 0; i < parsed.items.length; i += 1) {
    const result = sanitizePokemonItem(parsed.items[i], i)
    if (result.error) {
      return { ok: false, error: result.error }
    }

    const { item } = result
    if (seenIds.has(item.id)) {
      return { ok: false, error: `Terdapat id ganda (${item.id}) di dalam file cadangan.` }
    }
    seenIds.add(item.id)

    if (item.isTeamMember) {
      if (teamCount < MAX_TEAM_SIZE) {
        teamCount += 1
      } else {
        item.isTeamMember = false
        trimmedTeamCount += 1
      }
    }

    sanitizedItems.push(item)
  }

  return {
    ok: true,
    items: sanitizedItems,
    trimmedTeamCount,
  }
}
