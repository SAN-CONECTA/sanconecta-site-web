import { useState } from 'react'
import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore'
import { db } from './firebase'
import { LEV_CRITS, LEV_DIMS, LEV_EVID, LEV_NOTAS, LEV_RESP, levChaves } from './levDados'
import { critCalc, levNotaRaw, levR } from './levCalc'
import { errMsg, normEmail } from './util'

const POR_LOTE = 4


export default function Lev({ empId, emp, lev, canEdit, canAnswer, user }) {
  const email = normEmail(user.email)
  const inicial = () => {
    const f = {}
    LEV_CRITS.forEach((c) => {
      levChaves(c).forEach((x) => { f[`${c.id}.${x.key}`] = levR(lev, c.id, x.key) })
      c.reqs.forEach((r) => { f[`${c.id}.n.${r.k}`] = levNotaRaw(lev, c.id, r.k) })
    })
    return f
  }
  const [form, setForm] = useState(inicial)
  const [dimAberta, setDimAberta] = useState(['D01'])
  const [critAberto, setCritAberto] = useState([])
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState({ kind: '', text: '' })
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const alterna = (arr, setArr, id) => setArr(arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id])
  const f = (cid, k) => form[`${cid}.${k}`] || ''
  const nota = (cid, rk) => form[`${cid}.n.${rk}`] || ''

  async function save() {
    setMsg({ kind: '', text: '' })
    // Regras da planilha: nota de 1 a 5 só com evidência; NA exige justificativa.
    const problemas = []
    if (canEdit) {
      LEV_CRITS.forEach((c) => c.reqs.forEach((r) => {
        const n = nota(c.id, r.k)
        const ev = f(c.id, `${r.k}_e`)
        const just = f(c.id, `${r.k}_j`).trim()
        if (/^[1-5]$/.test(n) && !(ev === 'tem' || ev === 'parcial') && !just) problemas.push(`${r.cod}: nota ${n} sem evidência marcada nem justificativa.`)
        if (n === 'NA' && !just) problemas.push(`${r.cod}: NA exige justificativa.`)
      }))
    }
    if (problemas.length) {
      setMsg({ kind: 'err', text: `Ajuste antes de salvar. ${problemas.slice(0, 4).join(' ')}${problemas.length > 4 ? ` (e mais ${problemas.length - 4})` : ''}` })
      return
    }
    setBusy(true)
    try {
      const ts = serverTimestamp()
      const ops = []
      LEV_CRITS.forEach((c) => {
        const r = {}
        const n = {}
        const mud = []
        levChaves(c).forEach((x) => {
          const a = levR(lev, c.id, x.key).trim()
          const b = f(c.id, x.key).trim()
          if (a !== b) {
            r[x.key] = b
            mud.push({ c: `lev.${c.id}.${x.key}`, de: a, para: b })
          }
        })
        if (canEdit) {
          c.reqs.forEach((q) => {
            const a = levNotaRaw(lev, c.id, q.k)
            const b = nota(c.id, q.k)
            if (a !== b) {
              n[q.k] = b
              mud.push({ c: `lev.${c.id}.n.${q.k}`, de: a, para: b })
            }
          })
        }
        if (mud.length) {
          const campos = {}
          if (Object.keys(r).length) campos.r = r
          if (Object.keys(n).length) campos.n = n
          ops.push({ ref: doc(db, 'empresas', empId, 'lev', c.id), campos, mud })
        }
      })
      if (!ops.length) {
        setMsg({ kind: 'ok', text: 'Nada mudou desde a última gravação.' })
        setBusy(false)
        return
      }
      for (let i = 0; i < ops.length; i += POR_LOTE) {
        const parte = ops.slice(i, i + POR_LOTE)
        const logRef = doc(collection(db, 'empresas', empId, 'log'))
        const batch = writeBatch(db)
        parte.forEach((op) => batch.set(op.ref, { ...op.campos, logId: logRef.id, updatedAt: ts, updatedBy: email }, { merge: true }))
        batch.set(logRef, { item: 'LEV', email, papel: canEdit ? 'equipe' : 'cliente', quando: ts, mudancas: parte.flatMap((op) => op.mud).slice(0, 120) })
        await batch.commit()
      }
      setMsg({ kind: 'ok', text: 'Levantamento salvo e registrado no log. O Painel já reflete as notas.' })
    } catch (er) {
      setMsg({ kind: 'err', text: errMsg(er) })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <p className="dg-muted">
        Fase de Levantamento de {emp.nome}. A SAN e o cliente respondem juntos: a pergunta central e a existência de evidência podem ser marcadas pelos dois; a nota de maturidade (0 a 5) é registrada só pela equipe SAN, com base na evidência.
        {!canAnswer && ' Você acompanha as respostas e as notas.'}
      </p>
      <p className="dg-note dg-small">
        Regras da planilha: nota sem evidência não vale (marque a evidência ou justifique); use NA com justificativa e NV quando não foi possível verificar. NA e NV ficam fora do cálculo e o resultado segue “Preliminar” enquanto houver pendência.
      </p>

      {LEV_DIMS.map((d) => {
        const cs = LEV_CRITS.filter((c) => c.d === d.id)
        const dAberta = dimAberta.includes(d.id)
        const feitas = cs.reduce((a, c) => a + c.reqs.filter((r) => nota(c.id, r.k) !== '').length, 0)
        const totalR = cs.reduce((a, c) => a + c.reqs.length, 0)
        return (
          <div className={`dg-gq${dAberta ? ' aberta' : ''}`} key={d.id}>
            <button type="button" className="dg-gq-h" aria-expanded={dAberta} onClick={() => alterna(dimAberta, setDimAberta, d.id)}>
              <span className="dg-gq-seta" aria-hidden="true">{dAberta ? '▾' : '▸'}</span>
              <span className="dg-gq-t">{d.id.replace('D0', '')}. {d.n}</span>
              <span className={`dg-gq-st${feitas === totalR ? ' ok' : ''}`}>{feitas}/{totalR} requisitos com nota</span>
            </button>
            {dAberta && (
              <div className="dg-gq-corpo">
                {cs.map((c) => {
                  const aberto = critAberto.includes(c.id)
                  const calc = critCalc({ [c.id]: { n: Object.fromEntries(c.reqs.map((r) => [r.k, nota(c.id, r.k)])) } }, c)
                  return (
                    <div className="dg-lev-crit" key={c.id} id={`lev-${c.id}`}>
                      <button type="button" className="dg-lev-crit-h" aria-expanded={aberto} onClick={() => alterna(critAberto, setCritAberto, c.id)}>
                        <span aria-hidden="true">{aberto ? '▾' : '▸'}</span>
                        <span className="dg-lev-cod">{c.cod}</span>
                        <span className="dg-lev-q">{c.t}</span>
                        {calc.alertas > 0 && <span className="dg-lev-alerta">crítico</span>}
                        <span className="dg-muted dg-small">{calc.nota === null ? 'sem nota' : `nota ${calc.nota.toFixed(1).replace('.', ',')}`}</span>
                      </button>
                      {aberto && (
                        <div className="dg-lev-corpo">
                          <div className="dg-dlp-q">
                            <div className="dg-dlp-qt">
                              <span className="dg-dlp-qtit">{c.q}</span>
                              <div className="dg-dlp-opcs" role="radiogroup" aria-label={c.q}>
                                {LEV_RESP.map(([k, l]) => (
                                  <label className="dg-chk" key={k}>
                                    <input type="radio" name={`${c.id}-resp`} checked={f(c.id, 'c_resp') === k} disabled={!canAnswer} onChange={() => set(`${c.id}.c_resp`, k)} />
                                    <span>{l}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                            <label className="dg-fld dg-dlp-obs">
                              <span>Observação (opcional)</span>
                              <textarea value={f(c.id, 'c_obs')} onChange={(e) => set(`${c.id}.c_obs`, e.target.value)} disabled={!canAnswer} maxLength={2000} />
                            </label>
                            <label className="dg-chk dg-dlp-vs">
                              <input type="checkbox" checked={f(c.id, 'c_val') === '1'} disabled={!canAnswer} onChange={(e) => set(`${c.id}.c_val`, e.target.checked ? '1' : '')} />
                              <span>Validar com a SAN</span>
                            </label>
                          </div>

                          {c.reqs.map((r) => {
                            const n = nota(c.id, r.k)
                            const alerta = r.p === 2 && /^[0-5]$/.test(n) && Number(n) < 2
                            return (
                              <div className="dg-lev-req" key={r.k}>
                                <p className="dg-lev-reqt">
                                  <b>{r.cod}</b> {r.t}
                                  {canEdit && <span className="dg-tag">peso {r.p}</span>}
                                  {alerta && <span className="dg-lev-alerta">CRÍTICO</span>}
                                </p>
                                {canEdit && (
                                  <p className="dg-muted dg-small">Só equipe — evidência esperada: {r.ev}. Referência preliminar: {r.ref}.</p>
                                )}
                                <div className="dg-lev-grid">
                                  <div>
                                    <span className="dg-small dg-muted">Evidência</span>
                                    <div className="dg-dlp-opcs" role="radiogroup" aria-label={`${r.cod}: evidência`}>
                                      {LEV_EVID.map(([k, l]) => (
                                        <label className="dg-chk" key={k}>
                                          <input type="radio" name={`${c.id}-${r.k}-e`} checked={f(c.id, `${r.k}_e`) === k} disabled={!canAnswer} onChange={() => set(`${c.id}.${r.k}_e`, k)} />
                                          <span>{l}</span>
                                        </label>
                                      ))}
                                    </div>
                                  </div>
                                  <label className="dg-fld">
                                    <span>Nota de maturidade{canEdit ? '' : ' (registrada pela SAN)'}</span>
                                    <select value={n} onChange={(e) => set(`${c.id}.n.${r.k}`, e.target.value)} disabled={!canEdit}>
                                      <option value="">Sem nota</option>
                                      {LEV_NOTAS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                                    </select>
                                  </label>
                                </div>
                                <label className="dg-fld dg-dlp-obs">
                                  <span>Evidência observada / justificativa</span>
                                  <textarea value={f(c.id, `${r.k}_j`)} onChange={(e) => set(`${c.id}.${r.k}_j`, e.target.value)} disabled={!canAnswer} maxLength={2000} />
                                </label>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}

      {canAnswer && (
        <div className="dg-actions">
          <button className="dg-btn dg-primary" type="button" onClick={save} disabled={busy}>{busy ? 'Salvando…' : 'Salvar levantamento'}</button>
        </div>
      )}
      {msg.text && <p className={msg.kind === 'ok' ? 'dg-ok' : 'dg-err'} role="alert">{msg.text}</p>}
    </div>
  )
}
