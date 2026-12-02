import { LEV_CRITS, LEV_DIMS, LEV_PESO_DIM } from './levDados'

const valOf = (lev, cid, k) => (lev && lev[cid] && lev[cid].r && typeof lev[cid].r[k] === 'string' ? lev[cid].r[k] : '')
export const levR = valOf
export const levNotaRaw = (lev, cid, rk) => {
  const n = lev && lev[cid] && lev[cid].n
  return n && typeof n[rk] === 'string' ? n[rk] : ''
}

export const fmtLev = (v) => (v === null || v === undefined ? '' : (Math.round(v * 10) / 10).toFixed(1).replace('.', ','))

// Mesmas regras da planilha: NA, NV e vazio saem do denominador; pendência = vazio ou NV; alerta crítico = peso 2 com nota abaixo de 2.
export function critCalc(lev, c) {
  let soma = 0
  let pesos = 0
  let pend = 0
  let alertas = 0
  let dadas = 0
  c.reqs.forEach((r) => {
    const raw = levNotaRaw(lev, c.id, r.k)
    if (raw === '' || raw === 'NV') pend += 1
    if (raw !== '') dadas += 1
    if (/^[0-5]$/.test(raw)) {
      const n = Number(raw)
      soma += n * r.p
      pesos += r.p
      if (r.p === 2 && n < 2) alertas += 1
    }
  })
  return { nota: pesos ? soma / pesos : null, pend, alertas, dadas, total: c.reqs.length }
}

export function levCalc(lev) {
  const crits = LEV_CRITS.map((c) => ({ c, ...critCalc(lev, c) }))
  const dims = LEV_DIMS.map((d) => {
    const cs = crits.filter((x) => x.c.d === d.id)
    const notas = cs.filter((x) => x.nota !== null).map((x) => x.nota)
    return {
      d,
      peso: LEV_PESO_DIM[d.id] || 1,
      nota: notas.length ? notas.reduce((a, b) => a + b, 0) / notas.length : null,
      pend: cs.reduce((a, x) => a + x.pend, 0),
      alertas: cs.reduce((a, x) => a + x.alertas, 0),
      crits: cs,
    }
  })
  const comNota = dims.filter((x) => x.nota !== null)
  const pesoTot = comNota.reduce((a, x) => a + x.peso, 0)
  const imt = pesoTot ? comNota.reduce((a, x) => a + x.nota * x.peso, 0) / pesoTot : null
  const pend = dims.reduce((a, x) => a + x.pend, 0)
  const alertas = dims.reduce((a, x) => a + x.alertas, 0)
  const dadas = crits.reduce((a, x) => a + x.dadas, 0)
  const total = crits.reduce((a, x) => a + x.total, 0)
  const situacao = imt === null ? 'Sem notas' : pend > 0 ? 'Preliminar' : 'Consolidado'
  const respondidas = LEV_CRITS.filter((c) => valOf(lev, c.id, 'c_resp')).length
  const validar = LEV_CRITS.filter((c) => valOf(lev, c.id, 'c_val') === '1')
  return { crits, dims, imt, pend, alertas, dadas, total, situacao, respondidas, validar }
}
