/** Tampilan Analisis AI harian: baris laporan server dirapikan untuk dibaca petani (teks dari backend aiAnalisisHarian). */
export type Nada = 'kritis' | 'perhatian' | 'biasa'

const NAMA_KUNCI: Record<string, string> = {
  estop_fisik: 'E-STOP fisik', alat_offline: 'Alat offline', data_tidak_masuk: 'Data sensor', ph_tanpa_efek: 'pH tanpa efek',
}

/** Satu baris laporan → teks tanpa kode mentah (sensor_ph, — warning) + nadanya untuk titik warna. */
export function bacaButir(t: string): { teks: string; nada: Nada } {
  const nada: Nada = /—\s*critical\s*$/i.test(t) ? 'kritis'
    : /—\s*warning\s*$/i.test(t) || /\bdi (atas|bawah) (target|batas)/i.test(t) ? 'perhatian' : 'biasa'
  const teks = t
    .replace(/^•\s*/, '')
    .replace(/\s*—\s*(critical|warning|info)\s*$/i, '')
    // 'sensor_ph (pH 6,62 di atas …)' → isi kurungnya saja; kode tanpa kurung → nama yang bisa dibaca
    .replace(/^[a-z]+(?:_[a-zA-Z]+)+\s*\((.*)\)$/, '$1')
    .replace(/^[a-z]+(?:_[a-zA-Z]+)+$/, (k) => NAMA_KUNCI[k] ?? k.replace(/_/g, ' '))
  return { teks, nada }
}

/** '2026-12-05' → 'Sab, 5 Des 2026' (tanggal kalender, tanpa geser zona waktu). */
export const tanggalLaporan = (iso: string): string =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
