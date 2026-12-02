import { useEffect, useMemo, useState } from 'react'
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from './firebase'
import { BLOCO_BY_ID, EVID, RISK, STATUS, evKey, labelOf, rkKey } from './catalog'
import { csvDownload } from './exportCsv'
import { GEMI_QUESTOES } from './gemiDados'
import { DLP_CHAVE_POR_NOME, DLP_SECOES } from './dlpDados'
import { LEV_CRIT_POR_ID, LEV_NOTAS, levChaves } from './levDados'
import { errMsg, fmtTs } from './util'

const CAMPOS = {
  status: 'Status da coleta',
  risk: 'Nível de risco',
  owner: 'Responsável pela coleta',
  due: 'Prazo',
  findings: 'Achados',
  nota: 'Maturidade do bloco',
  evidence: 'Fonte da evidência',
  reco: 'Recomendação',
  evidStatus: 'Situação da evidência',
}

const secDlp = (id) => (DLP_SECOES.find((s) => s.id === id) || { t: id }).t

function campoLabel(blocoId, c) {
  if (c.startsWith('gemi.')) {
    const [, id, campo] = c.split('.')
    const q = GEMI_QUESTOES.find((x) => x.id === id)
    return `Fase Inicial ${id} ${q ? q.t : ''}: ${campo === 'nota' ? 'nota (0 a 4)' : campo === 'obs' ? 'observação' : campo === 'opcoes' ? 'opções marcadas' : 'resposta'}`
  }
  if (c.startsWith('lev.')) {
    const p = c.split('.')
    const cr = LEV_CRIT_POR_ID[p[1]]
    if (p[2] === 'n') {
      const rq = cr && cr.reqs.find((r) => r.k === p[3])
      return `Levantamento ${cr ? cr.cod : p[1]}: nota de ${rq ? `${rq.cod} ${rq.t}` : p[3]}`
    }
    const x = cr && levChaves(cr).find((k) => k.key === p[2])
    return `Levantamento ${x ? x.nome : p[1]}`
  }
  if (c.startsWith('dlp.')) {
    const p = c.split('.')
    if (p[1] === 'nota') return `DLP ${secDlp(p[2])}: nota interna da equipe`
    const x = DLP_CHAVE_POR_NOME[`${p[1]}.${p[2]}`]
    return `DLP ${secDlp(p[1])}: ${x ? x.nome : p[2]}`
  }
  if (c.startsWith('simulacao.')) {
    const k = c.slice(10)
    const nomes = { fat: 'Faturamento mensal', dias: 'Dias úteis', horas: 'Horas por dia', colab: 'Colaboradores dependentes de TI', custo: 'Custo médio por colaborador', pct: '% da operação afetada (fração)', emerg: 'Custo emergencial', rto: 'Tempo de parada simulado (h)', invest: 'Investimento mensal em TI preventiva' }
    return `Simulação: ${nomes[k] || k}`
  }
  if (CAMPOS[c]) return CAMPOS[c]
  if (c.startsWith('respostas.')) {
    const [, itemId, qid] = c.split('.')
    const b = BLOCO_BY_ID[blocoId]
    const qi = b ? b.q.findIndex((q) => q.i === `${itemId}` && q.id === qid) : -1
    if (qi >= 0) return `Pergunta ${qi + 1} [${itemId}] ${b.q[qi].t.split('\n')[0]}`
    return `Resposta ${itemId} ${qid}`
  }
  return c
}

function valorLabel(c, v) {
  if (v === '' || v === undefined) return '(vazio)'
  if (c.startsWith('gemi.') && c.endsWith('.nota')) return `${v} pt${v === '1' ? '' : 's'}`
  if (c.startsWith('lev.')) {
    const p = c.split('.')
    if (p[2] === 'n') return (LEV_NOTAS.find((n) => n[0] === v) || [v, v])[1]
    const cr = LEV_CRIT_POR_ID[p[1]]
    const x = cr && levChaves(cr).find((k) => k.key === p[2])
    if (x && x.flag) return v === '1' ? 'Marcado' : 'Desmarcado'
    if (x && x.opc) return (x.opc.find((q) => q[0] === v) || [v, v])[1]
  }
  if (c.startsWith('dlp.')) {
    const p = c.split('.')
    const x = DLP_CHAVE_POR_NOME[`${p[1]}.${p[2]}`]
    if (x && x.flag) return v === '1' ? 'Marcado' : 'Desmarcado'
    if (x && x.opc) return String(v).split(',').filter(Boolean).map((o) => (x.opc.find((q) => q[0] === o) || [o, o])[1]).join(', ')
  }
  if (c === 'status') return labelOf(STATUS, v)
  if (c === 'risk') return labelOf(RISK, rkKey(v))
  if (c === 'evidStatus') return labelOf(EVID, evKey(v))
  return String(v)
}

const PASSO = 200

export default function Log({ empId, emp }) {
  const [n, setN] = useState(PASSO)
  const [docs, setDocs] = useState(null)
  const [err, setErr] = useState('')
  const [fU, setFU] = useState('')
  const [fI, setFI] = useState('')

  useEffect(
    () =>
      onSnapshot(
        query(collection(db, 'empresas', empId, 'log'), orderBy('quando', 'desc'), limit(n)),
        (s) => {
          setErr('')
          setDocs(s.docs.map((d) => ({ id: d.id, ...d.data() })))
        },
        (e) => setErr(errMsg(e)),
      ),
    [empId, n],
  )

  const linhas = useMemo(() => {
    const out = []
    ;(docs || []).forEach((d) => {
      ;(Array.isArray(d.mudancas) ? d.mudancas : []).forEach((m, i) => {
        out.push({ k: `${d.id}-${i}`, quando: fmtTs(d.quando), email: d.email, papel: d.papel, item: d.item, c: m.c, de: m.de, para: m.para })
      })
    })
    return out
  }, [docs])

  const usuarios = [...new Set(linhas.map((l) => l.email))].sort()
  const blocosLog = [...new Set(linhas.map((l) => l.item))].sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }))
  const vis = linhas.filter((l) => (!fU || l.email === fU) && (!fI || l.item === fI))

  function baixar() {
    const head = ['Data e hora', 'Usuário', 'Perfil', 'Bloco', 'Campo', 'Antes', 'Depois']
    const rows = vis.map((l) => [l.quando, l.email, l.papel === 'equipe' ? 'Equipe SAN' : 'Cliente', l.item, campoLabel(l.item, l.c), valorLabel(l.c, l.de), valorLabel(l.c, l.para)])
    csvDownload(`log-diagnostico-360-${emp.nome}`, head, rows)
  }

  if (err) return <p className="dg-err" role="alert">{err}</p>
  if (docs === null) return <p className="dg-muted">Carregando log…</p>

  return (
    <div>
      <p className="dg-muted">
        Cada gravação em um bloco registra quem fez, quando e o que mudou (antes e depois). Os registros não podem ser editados.
        Só a equipe SAN vê esta tela.
      </p>
      <div className="dg-filters">
        <select aria-label="Filtrar por usuário" value={fU} onChange={(e) => setFU(e.target.value)}>
          <option value="">Todos os usuários</option>
          {usuarios.map((u) => (
            <option key={u} value={u}>{u}</option>
          ))}
        </select>
        <select aria-label="Filtrar por bloco" value={fI} onChange={(e) => setFI(e.target.value)}>
          <option value="">Todos os blocos</option>
          {blocosLog.map((i) => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>
        <button className="dg-btn" type="button" onClick={baixar} disabled={!vis.length}>Baixar log (CSV)</button>
      </div>
      {!vis.length && <div className="dg-empty">Nenhuma alteração registrada com esses filtros.</div>}
      {!!vis.length && (
        <div className="dg-tblwrap">
          <table className="dg-log">
            <thead>
              <tr>
                <th>Data e hora</th>
                <th>Usuário</th>
                <th>Bloco</th>
                <th>Campo</th>
                <th>Antes</th>
                <th>Depois</th>
              </tr>
            </thead>
            <tbody>
              {vis.map((l) => (
                <tr key={l.k}>
                  <td className="dg-mono">{l.quando}</td>
                  <td>
                    {l.email}
                    <span className="dg-tag">{l.papel === 'equipe' ? 'SAN' : 'Cliente'}</span>
                  </td>
                  <td className="dg-mono">{l.item}</td>
                  <td>{campoLabel(l.item, l.c)}</td>
                  <td className="dg-logv">{valorLabel(l.c, l.de)}</td>
                  <td className="dg-logv">{valorLabel(l.c, l.para)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {docs.length >= n && (
        <p>
          <button className="dg-btn" type="button" onClick={() => setN(n + PASSO)}>Carregar registros mais antigos</button>
        </p>
      )}
    </div>
  )
}
