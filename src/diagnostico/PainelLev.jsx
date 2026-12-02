import { LEV_NOTAS, LEV_PESO_DIM, LEV_TOTAL_REQ } from './levDados'
import { fmtLev, levCalc } from './levCalc'
import { daysBetween, fmtD, todayStr } from './util'

const nivel = (v) => {
  if (v === null) return ''
  const k = String(Math.max(0, Math.min(5, Math.round(v))))
  return (LEV_NOTAS.find((n) => n[0] === k) || [k, ''])[1]
}

export default function PainelLev({ lev, emp, onAbrir }) {
  const r = levCalc(lev)
  const dias = emp.prazo ? daysBetween(todayStr(), emp.prazo) : null
  const criticos = r.crits.filter((x) => x.alertas > 0)
  const fracos = r.crits.filter((x) => x.nota !== null).sort((a, b) => a.nota - b.nota).slice(0, 5)
  const maxBar = 5

  return (
    <div>
      {r.alertas > 0 && (
        <div className="dg-alerta a-critico" role="alert">
          <strong>{r.alertas} alerta(s) crítico(s)</strong>
          <span>Requisitos de peso 2 com nota abaixo de 2. Os alertas são independentes do IMT.</span>
        </div>
      )}
      <div className="dg-grid3">
        <section className="dg-card">
          <h2>IMT (0 a 5)</h2>
          {r.imt === null ? (
            <p className="dg-muted">Nenhuma nota registrada ainda. Abra o Levantamento para começar.</p>
          ) : (
            <>
              <p className="dg-big">
                <span className="dg-num">{fmtLev(r.imt)}</span>
                <span className="dg-of">{nivel(r.imt).split(':')[0]}</span>
              </p>
              <p className="dg-muted dg-small">Média ponderada das dimensões (Segurança e Continuidade e Riscos e Conformidade pesam o dobro).</p>
            </>
          )}
          <p className="dg-small"><span className="dg-tag">{r.situacao}</span> {r.pend > 0 ? `${r.pend} requisito(s) pendente(s) (sem nota ou NV)` : ''}</p>
        </section>
        <section className="dg-card">
          <h2>Andamento</h2>
          <p className="dg-big"><span className="dg-num">{r.dadas}</span><span className="dg-of">de {LEV_TOTAL_REQ} requisitos com nota</span></p>
          <p className="dg-small">{r.respondidas} de {r.crits.length} perguntas centrais respondidas</p>
          <p className="dg-small">{r.validar.length} marcada(s) para validar com a SAN</p>
          <button type="button" className="dg-btn" onClick={onAbrir}>Abrir o Levantamento</button>
        </section>
        <section className="dg-card">
          <h2>Prazo</h2>
          {dias === null ? (
            <p className="dg-muted">Sem prazo definido.</p>
          ) : (
            <p className={`dg-big${dias < 0 ? ' late' : ''}`}>
              <span className="dg-num">{Math.abs(dias)}</span>
              <span className="dg-of">{dias < 0 ? 'dias de atraso' : 'dias restantes'} · {fmtD(emp.prazo)}</span>
            </p>
          )}
        </section>
      </div>

      <section className="dg-card">
        <h2>Maturidade por dimensão</h2>
        <div className="dg-bars">
          {r.dims.map((x) => (
            <div className="dg-bar" key={x.d.id}>
              <span className="dg-bar-l">{x.d.n}{LEV_PESO_DIM[x.d.id] > 1 ? ' (peso 2)' : ''}</span>
              <span className="dg-bar-t">
                <i className={x.alertas ? 'risco' : ''} style={{ width: `${x.nota === null ? 0 : (x.nota / maxBar) * 100}%` }} />
              </span>
              <b className="dg-mono">{x.nota === null ? '—' : fmtLev(x.nota)}</b>
            </div>
          ))}
        </div>
        <div className="dg-tblwrap">
          <table>
            <thead><tr><th>Dimensão</th><th>Maturidade</th><th>Pendências</th><th>Alertas críticos</th></tr></thead>
            <tbody>
              {r.dims.map((x) => (
                <tr key={x.d.id}>
                  <td>{x.d.n}</td>
                  <td>{x.nota === null ? '—' : fmtLev(x.nota)}</td>
                  <td>{x.pend}</td>
                  <td>{x.alertas || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="dg-grid2">
        <section className="dg-card">
          <h2>Critérios mais frágeis</h2>
          {fracos.length ? (
            <ul className="dg-staff">
              {fracos.map((x) => (
                <li key={x.c.id}><span>{x.c.cod} {x.c.t}</span><b className="dg-mono">{fmtLev(x.nota)}</b></li>
              ))}
            </ul>
          ) : (
            <p className="dg-muted">Sem notas ainda.</p>
          )}
        </section>
        <section className="dg-card">
          <h2>Alertas críticos <span className="dg-tag">{criticos.length}</span></h2>
          {criticos.length ? (
            <ul className="dg-staff">
              {criticos.map((x) => (
                <li key={x.c.id}><span>{x.c.cod} {x.c.t}</span><b className="dg-mono">{x.alertas}</b></li>
              ))}
            </ul>
          ) : (
            <p className="dg-ok">Nenhum alerta crítico.</p>
          )}
        </section>
      </div>

      {r.validar.length > 0 && (
        <section className="dg-card">
          <h2>Validar com a SAN <span className="dg-tag">{r.validar.length}</span></h2>
          <ul className="dg-staff">
            {r.validar.map((c) => <li key={c.id}><span>{c.cod} {c.t}</span></li>)}
          </ul>
        </section>
      )}
    </div>
  )
}
