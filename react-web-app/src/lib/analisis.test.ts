import { describe, expect, it } from 'vitest'
import { nilaiAman } from './analisis'

describe('nilaiAman', () => {
  it('memberi label awam dari persen waktu aman', () => {
    expect(nilaiAman(80)).toEqual({ label: 'Stabil', nada: 'baik' })
    expect(nilaiAman(79.9)?.nada).toBe('sedang')
    expect(nilaiAman(50)?.label).toBe('Kadang keluar batas')
    expect(nilaiAman(14)).toEqual({ label: 'Sering keluar batas', nada: 'buruk' })
    expect(nilaiAman(null)).toBeNull()
  })
})
