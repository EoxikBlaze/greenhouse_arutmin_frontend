import { describe, expect, it } from 'vitest'
import { bacaButir, tanggalLaporan } from './analisisHarian'

describe('analisis harian', () => {
  it('merapikan baris alert dan memberi nada', () => {
    expect(bacaButir('• sensor_ph (pH 6,62 di atas target semai 5,80–6,50) — warning'))
      .toEqual({ teks: 'pH 6,62 di atas target semai 5,80–6,50', nada: 'perhatian' })
    expect(bacaButir('• estop_fisik (Tombol E-STOP fisik ditekan) — critical')).toEqual({ teks: 'Tombol E-STOP fisik ditekan', nada: 'kritis' })
    expect(bacaButir('• estop_fisik (E-STOP fisik sudah dilepas) — info').nada).toBe('biasa')
    expect(bacaButir('• alat_offline').teks).toBe('Alat offline')
  })

  it('sensor di luar target = perhatian; dalam target dan tidak terkunci = biasa', () => {
    expect(bacaButir('pH: 6.62 — DI ATAS target 5–6.').nada).toBe('perhatian')
    expect(bacaButir('TDS: 413 ppm — dalam target 50–2400.').nada).toBe('biasa')
    expect(bacaButir('Meja 2: tidak terkunci.')).toEqual({ teks: 'Meja 2: tidak terkunci.', nada: 'biasa' })
  })

  it('tanggal laporan dalam bahasa Indonesia', () => {
    expect(tanggalLaporan('2026-12-05')).toBe('Sab, 5 Des 2026')
  })
})
