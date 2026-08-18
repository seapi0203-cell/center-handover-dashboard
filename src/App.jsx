import React, { useEffect, useMemo, useState } from 'react'
import { initialData, priorityOrder, roleOptions, timingOrder } from './sampleData'

const storageKey = 'center-handover-v1'

const navItems = [
  { id: 'dashboard', label: '운영 현황' },
  { id: 'tasks', label: '인수인계 업무' },
  { id: 'weekly', label: '주간 달성도' },
  { id: 'report', label: '보고서 출력' },
]

const priorities = [
  { index: '01', title: '회원 구조 파악', detail: '개인 · 그룹 · 충성 · 미스 고객' },
  { index: '02', title: '신규 매출 행동', detail: '재등록을 제외한 새 매출 만들기' },
  { index: '03', title: '강사 적재적소 배치', detail: '성향과 강점을 수업에 연결하기' },
]

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function numberValue(value) {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString('ko-KR')
}

function sortedTasks(tasks) {
  return [...tasks].sort((a, b) => {
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority]
    if (priorityDiff !== 0) return priorityDiff
    return timingOrder[a.timing] - timingOrder[b.timing]
  })
}

function Icon({ children }) {
  return <span className="icon" aria-hidden="true">{children}</span>
}

function PermissionNotice({ role }) {
  const current = roleOptions.find((item) => item.value === role)
  return (
    <div className={`permission-notice ${role}`}>
      <strong>{current.label} 화면</strong>
      <span>{current.description}</span>
      {role === 'teacher' && <b>수정 버튼이 비활성화됩니다.</b>}
    </div>
  )
}

function Dashboard({ data, setData, canEditOperations }) {
  const target = data.revenue.total - data.revenue.confirmed - data.revenue.renewal
  const [marketDraft, setMarketDraft] = useState({ type: '신규 오픈', title: '', detail: '', date: new Date().toISOString().slice(0, 10) })
  const [marketError, setMarketError] = useState('')

  const updateRevenue = (key, value) => {
    setData((current) => ({ ...current, revenue: { ...current.revenue, [key]: key === 'strategy' ? value : numberValue(value) } }))
  }

  const updateMember = (id, value) => {
    setData((current) => ({
      ...current,
      members: current.members.map((item) => item.id === id ? { ...item, value: numberValue(value) } : item),
    }))
  }

  const updateTeacher = (id, key, value) => {
    setData((current) => ({
      ...current,
      teachers: current.teachers.map((item) => item.id === id ? { ...item, [key]: value } : item),
    }))
  }

  const addMarketSignal = (event) => {
    event.preventDefault()
    if (!marketDraft.title.trim() || !marketDraft.detail.trim()) {
      setMarketError('변화 내용과 조사 결과를 모두 입력해주세요.')
      return
    }
    const badge = marketDraft.type === '영업 종료' ? '기회' : marketDraft.type === '프로모션' ? '확인' : '주의'
    setData((current) => ({
      ...current,
      marketSignals: [{ ...marketDraft, id: makeId('market'), badge }, ...current.marketSignals],
    }))
    setMarketDraft({ type: '신규 오픈', title: '', detail: '', date: new Date().toISOString().slice(0, 10) })
    setMarketError('')
  }

  return (
    <>
      <section className="priority-board" data-reveal>
        <div className="priority-intro">
          <p className="eyebrow">NEW DIRECTOR · FIRST WEEK</p>
          <h1>원장 첫 주<br /><em>운영 보드</em></h1>
          <p className="priority-description">회원 구조를 먼저 파악하고, 재등록 예정분을 제외한 신규 매출 목표와 강사 배치 계획을 한 화면에서 확인하세요.</p>
        </div>

        <aside className={`priority-target ${target <= 0 ? 'is-complete' : ''}`} aria-label="순수 신규 매출 목표">
          <span className="result-label">{target > 0 ? '이번 달 순수 신규 매출 목표' : '현재 입력 기준 목표 달성 가능'}</span>
          <strong>{formatNumber(Math.max(target, 0))}<small>만 원</small></strong>
          <div className="formula" aria-label="신규 매출 목표 계산식">
            <span><small>전체 목표</small><b>{formatNumber(data.revenue.total)}</b></span><i>−</i>
            <span><small>확정 매출</small><b>{formatNumber(data.revenue.confirmed)}</b></span><i>−</i>
            <span><small>재등록 예정</small><b>{formatNumber(data.revenue.renewal)}</b></span>
          </div>
          <p>{target > 0 ? '재등록 파이를 제외하고 새로 만들어야 하는 매출입니다.' : '입력값이 정확한지 한 번 더 확인해주세요.'}</p>
        </aside>

        <aside className="priority-rail" aria-label="첫 주 우선순위">
          <span className="rail-label">첫 주 우선순위</span>
          <div className="rail-list">
            {priorities.map((item) => (
              <div className="rail-item" key={item.index}>
                <span>{item.index}</span>
                <div><strong>{item.title}</strong><p>{item.detail}</p></div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="section input-section reveal no-print" data-reveal aria-labelledby="operation-input-title">
        <div className="section-heading">
          <div><span className="step-number">INPUT</span><h2 id="operation-input-title">운영 수치 입력</h2></div>
          <p>{canEditOperations ? '입력하면 위 결과와 아래 현황이 바로 바뀌고 자동 저장됩니다.' : '원장만 운영 수치를 수정할 수 있습니다.'}</p>
        </div>
        <div className="input-grid revenue-inputs">
          {[
            ['total', '전체 매출 목표'],
            ['confirmed', '확정 매출'],
            ['renewal', '재등록 예정'],
          ].map(([key, label]) => (
            <label key={key}><span>{label} <small>만원</small></span><input type="number" min="0" value={data.revenue[key]} disabled={!canEditOperations} onChange={(event) => updateRevenue(key, event.target.value)} /></label>
          ))}
        </div>
        <div className="input-grid member-inputs">
          {data.members.map((item) => (
            <label key={item.id}><span>{item.label} <small>명</small></span><input type="number" min="0" value={item.value} disabled={!canEditOperations} onChange={(event) => updateMember(item.id, event.target.value)} /></label>
          ))}
        </div>
        <label className="field-wide"><span>이번 주 신규 매출 전략</span><textarea rows="3" value={data.revenue.strategy} disabled={!canEditOperations} onChange={(event) => updateRevenue('strategy', event.target.value)} /></label>
      </section>

      <section className="section member-section reveal" aria-labelledby="member-title" data-reveal>
        <div className="section-heading">
          <div><span className="step-number">01</span><h2 id="member-title">회원과 매출 구조부터 파악하기</h2></div>
          <p>실제 화면에서는 개인정보 없이 인원수와 상태만 표시합니다.</p>
        </div>
        <div className="stat-grid">
          {data.members.map((item) => <article className="stat-card" key={item.id}><span>{item.label}</span><strong>{item.value}명</strong><small>{item.note}</small></article>)}
        </div>
        <div className="definition-note"><Icon>i</Icon><p><strong>미스 고객이란?</strong> 상담을 진행했지만 최종 등록하지 않은 모든 상담자입니다. 단순 문의자와 기존 휴면·만료 회원은 포함하지 않습니다.</p></div>
      </section>

      <div className="content-grid">
        <section className="section action-panel reveal" aria-labelledby="action-title" data-reveal>
          <div className="section-heading compact"><div><span className="step-number">02</span><h2 id="action-title">이번 주 신규 매출 행동</h2></div></div>
          <ol className="action-list">
            <li><span className="action-index">1</span><div><strong>개인레슨 파이 확보</strong><p>원장이 직접 담당할 회원과 적합한 강사에게 배정할 회원을 구분합니다.</p></div></li>
            <li><span className="action-index">2</span><div><strong>미스 고객 후속 전략</strong><p>미등록 이유와 마지막 상담일을 보고 다시 연락할 우선순위를 정합니다.</p></div></li>
            <li><span className="action-index">3</span><div><strong>시장 변화 대응</strong><p>주변 센터의 오픈·폐업·프로모션을 매주 확인하고 대응안을 씁니다.</p></div></li>
          </ol>
          <div className="strategy-note"><strong>현재 전략</strong><p>{data.revenue.strategy || '아직 작성된 전략이 없습니다.'}</p></div>
        </section>
        <aside className="hq-panel reveal" aria-labelledby="hq-title" data-reveal>
          <div className="hq-icon">₩</div><p className="eyebrow">DECISION BOUNDARY</p>
          <h2 id="hq-title">돈과 관련된 결정은<br />본사 지침이 먼저입니다.</h2>
          <ul><li>회원권 가격·할인·무료 제공</li><li>환불·양도·기간 연장·홀딩</li><li>급여·인센티브·비용 지출</li></ul>
          <div className="hq-rule">애매하면 임의 결정하지 않고 <b>본사 확인 필요</b>로 표시</div>
        </aside>
      </div>

      <section className="section teacher-section reveal" aria-labelledby="teacher-title" data-reveal>
        <div className="section-heading"><div><span className="step-number">03</span><h2 id="teacher-title">강사 면담 후 적재적소에 배치하기</h2></div><span className="privacy-chip">익명 샘플</span></div>
        <div className="teacher-list">
          {data.teachers.map((teacher) => (
            <article className="teacher-row" key={teacher.id}>
              <div className="avatar">{teacher.code}</div>
              <label><span>강점과 성향</span>{canEditOperations ? <input value={teacher.strength} onChange={(event) => updateTeacher(teacher.id, 'strength', event.target.value)} /> : <strong>{teacher.strength}</strong>}</label>
              <div className="arrow">→</div>
              <label><span>우선 배치</span>{canEditOperations ? <input value={teacher.placement} onChange={(event) => updateTeacher(teacher.id, 'placement', event.target.value)} /> : <strong>{teacher.placement}</strong>}</label>
            </article>
          ))}
        </div>
      </section>

      <section className="section market-section reveal" aria-labelledby="market-title" data-reveal>
        <div className="section-heading"><div><span className="step-number">04</span><h2 id="market-title">주변 시장 변화 놓치지 않기</h2></div><span className="last-checked">최근 조사 · {data.marketSignals[0]?.date || '기록 없음'}</span></div>
        {canEditOperations && (
          <form className="market-form no-print" onSubmit={addMarketSignal}>
            <label><span>변화 유형</span><select value={marketDraft.type} onChange={(event) => setMarketDraft({ ...marketDraft, type: event.target.value })}><option>신규 오픈</option><option>프로모션</option><option>영업 종료</option></select></label>
            <label><span>확인일</span><input type="date" value={marketDraft.date} onChange={(event) => setMarketDraft({ ...marketDraft, date: event.target.value })} /></label>
            <label className="field-grow"><span>관찰한 변화</span><input value={marketDraft.title} onChange={(event) => setMarketDraft({ ...marketDraft, title: event.target.value })} placeholder="예: 인근 센터 신규 오픈" /></label>
            <label className="field-grow"><span>가격·영향·대응 메모</span><input value={marketDraft.detail} onChange={(event) => setMarketDraft({ ...marketDraft, detail: event.target.value })} placeholder="공개 정보와 예상 영향을 기록" /></label>
            <button className="button secondary" type="submit">조사 기록 추가</button>
            {marketError && <p className="form-error" role="alert">{marketError}</p>}
          </form>
        )}
        <div className="market-grid">
          {data.marketSignals.map((signal) => <article className="market-card" key={signal.id}><div><span className="market-type">{signal.type} · {signal.date}</span><span className={`signal-badge ${signal.badge}`}>{signal.badge}</span></div><strong>{signal.title}</strong><p>{signal.detail}</p></article>)}
        </div>
        <p className="market-footnote">공개된 정보만 조사하며, 시장 가격은 참고자료로만 사용합니다. 가격 변경은 본사 승인 후 진행합니다.</p>
      </section>
    </>
  )
}

function TaskGuide({ tasks, setData, canEditGuide }) {
  const emptyDraft = { category: '운영', priority: '필수', timing: '즉시', title: '', details: '', completion: '', report: '', requiresApproval: false }
  const [draft, setDraft] = useState(emptyDraft)
  const [error, setError] = useState('')
  const ordered = useMemo(() => sortedTasks(tasks), [tasks])

  const addTask = (event) => {
    event.preventDefault()
    if (!draft.title.trim() || !draft.details.trim()) {
      setError('업무명과 세부 작업은 반드시 입력해주세요.')
      return
    }
    const task = { ...draft, id: makeId('task'), details: draft.details.split('\n').map((item) => item.trim()).filter(Boolean), completion: draft.completion.trim() || '세부 작업을 모두 완료함', report: draft.report.trim() || '특이사항 발생 시 본부장 보고' }
    setData((current) => ({ ...current, tasks: [...current.tasks, task] }))
    setDraft(emptyDraft)
    setError('')
  }

  const removeTask = (id) => setData((current) => ({ ...current, tasks: current.tasks.filter((item) => item.id !== id) }))

  return (
    <>
      <section className="page-title reveal" data-reveal><p className="eyebrow">HANDOVER GUIDE</p><h1>중요한 순서대로<br /><em>인수인계 업무</em></h1><p>업무를 입력하면 중요도와 실행 시점에 따라 자동으로 정렬되고, 세부 작업은 체크리스트 형태로 변환됩니다.</p></section>
      <section className="section task-editor reveal no-print" data-reveal>
        <div className="section-heading"><div><span className="step-number">ADD</span><h2>인수인계 업무 추가</h2></div><p>{canEditGuide ? '본부장과 원장이 작성할 수 있습니다.' : '강사는 내용을 확인만 할 수 있습니다.'}</p></div>
        <form onSubmit={addTask}>
          <div className="input-grid task-meta-inputs">
            <label><span>업무 분류</span><select disabled={!canEditGuide} value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}><option>매출</option><option>회원</option><option>강사</option><option>운영</option><option>마케팅</option><option>시장 조사</option><option>예외 상황</option></select></label>
            <label><span>중요도</span><select disabled={!canEditGuide} value={draft.priority} onChange={(event) => setDraft({ ...draft, priority: event.target.value })}><option>필수</option><option>중요</option><option>일반</option></select></label>
            <label><span>실행 시점</span><select disabled={!canEditGuide} value={draft.timing} onChange={(event) => setDraft({ ...draft, timing: event.target.value })}>{Object.keys(timingOrder).map((item) => <option key={item}>{item}</option>)}</select></label>
          </div>
          <label className="field-wide"><span>업무명</span><input disabled={!canEditGuide} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="예: 월말 재등록 대상 확인" /></label>
          <label className="field-wide"><span>세부 작업 <small>한 줄에 한 단계씩</small></span><textarea disabled={!canEditGuide} rows="4" value={draft.details} onChange={(event) => setDraft({ ...draft, details: event.target.value })} placeholder={'만료 예정 회원을 확인한다\n담당 강사와 상담 일정을 정한다'} /></label>
          <div className="input-grid">
            <label><span>완료 기준</span><input disabled={!canEditGuide} value={draft.completion} onChange={(event) => setDraft({ ...draft, completion: event.target.value })} placeholder="무엇이 보이면 완료인지" /></label>
            <label><span>보고 조건</span><input disabled={!canEditGuide} value={draft.report} onChange={(event) => setDraft({ ...draft, report: event.target.value })} placeholder="언제 누구에게 보고하는지" /></label>
          </div>
          <label className="check-field"><input type="checkbox" disabled={!canEditGuide} checked={draft.requiresApproval} onChange={(event) => setDraft({ ...draft, requiresApproval: event.target.checked })} /><span>본사 또는 본부장 확인이 필요한 업무</span></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button primary" disabled={!canEditGuide} type="submit">업무 추가하기</button>
        </form>
      </section>

      <section className="task-results reveal" data-reveal>
        <div className="result-header"><div><span className="step-number">RESULT</span><h2>정리된 업무 {ordered.length}개</h2></div><p>필수 → 중요 → 일반 / 즉시 → 반복 업무 순서</p></div>
        <div className="task-list">
          {ordered.map((task, index) => (
            <article className="task-card" key={task.id}>
              <div className="task-card-top"><span className="task-order">{String(index + 1).padStart(2, '0')}</span><div><div className="tag-row"><span className={`tag priority-${task.priority}`}>{task.priority}</span><span className="tag">{task.timing}</span><span className="tag">{task.category}</span>{task.requiresApproval && <span className="tag approval">확인 필요</span>}</div><h3>{task.title}</h3></div>{canEditGuide && <button className="text-button danger no-print" type="button" onClick={() => removeTask(task.id)}>삭제</button>}</div>
              <ol className="detail-checklist">{task.details.map((detail, detailIndex) => <li key={`${task.id}-${detailIndex}`}><span>{detailIndex + 1}</span>{detail}</li>)}</ol>
              <div className="task-foot"><p><strong>완료 기준</strong>{task.completion}</p><p><strong>보고 조건</strong>{task.report}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function WeeklyScore({ weekly, setData, role }) {
  const canEdit = role === 'director'
  const score = weekly.items.reduce((sum, item) => sum + (item.done ? Number(item.points) : 0), 0)
  const achieved = score >= weekly.threshold
  const [newItem, setNewItem] = useState({ label: '', points: 10 })
  const [reason, setReason] = useState('')
  const [financialImpact, setFinancialImpact] = useState(false)
  const [error, setError] = useState('')

  const updateWeekly = (nextWeekly) => setData((current) => ({ ...current, weekly: nextWeekly }))
  const updateItem = (id, key, value) => updateWeekly({ ...weekly, items: weekly.items.map((item) => item.id === id ? { ...item, [key]: key === 'points' ? numberValue(value) : value } : item) })

  const addItem = (event) => {
    event.preventDefault()
    if (!newItem.label.trim()) { setError('추가할 주간 업무명을 입력해주세요.'); return }
    updateWeekly({ ...weekly, items: [...weekly.items, { id: makeId('weekly'), label: newItem.label.trim(), points: numberValue(newItem.points), done: false }] })
    setNewItem({ label: '', points: 10 }); setError('')
  }

  const saveChangeReport = () => {
    if (!reason.trim()) { setError('배점을 바꾼 이유를 입력해야 변경 보고를 저장할 수 있습니다.'); return }
    const entry = {
      id: makeId('history'),
      date: new Date().toISOString().slice(0, 10),
      week: weekly.week,
      reason: reason.trim(),
      financialImpact,
      status: financialImpact ? '적용 전 승인 필요' : '본부장 보고 기록',
      summary: weekly.items.map((item) => `${item.label} ${item.points}점`).join(' · '),
    }
    updateWeekly({ ...weekly, history: [entry, ...weekly.history] })
    setReason(''); setFinancialImpact(false); setError('')
  }

  return (
    <>
      <section className="weekly-hero reveal" data-reveal>
        <div><p className="eyebrow">WEEKLY ACHIEVEMENT</p><h1>전임 강사<br /><em>주간 달성도</em></h1><p>원장이 지점 상황에 맞게 항목과 배점을 수정하고, 65점 기준 결과와 미완료 업무를 확인합니다.</p></div>
        <div className={`score-ring ${achieved ? 'achieved' : 'missed'}`}><strong>{score}</strong><span>/ {weekly.threshold}점</span><b>{achieved ? '목표 달성' : `${weekly.threshold - score}점 부족`}</b></div>
      </section>

      <section className="section weekly-board reveal" data-reveal>
        <div className="section-heading"><div><span className="step-number">WEEK</span><h2>주간 업무 항목</h2></div><label className="inline-date"><span>적용 주차</span><input type="date" disabled={!canEdit} value={weekly.week} onChange={(event) => updateWeekly({ ...weekly, week: event.target.value })} /></label></div>
        {!canEdit && <div className="readonly-banner">주간 달성도는 원장 역할에서만 수정할 수 있습니다.</div>}
        <div className="weekly-list">
          {weekly.items.map((item) => (
            <article className={`weekly-item ${item.done ? 'done' : ''}`} key={item.id}>
              <label className="weekly-check"><input type="checkbox" disabled={!canEdit} checked={item.done} onChange={(event) => updateItem(item.id, 'done', event.target.checked)} /><span aria-hidden="true">✓</span></label>
              {canEdit ? <input className="weekly-label-input" value={item.label} onChange={(event) => updateItem(item.id, 'label', event.target.value)} /> : <strong>{item.label}</strong>}
              <label className="point-input"><input type="number" min="0" disabled={!canEdit} value={item.points} onChange={(event) => updateItem(item.id, 'points', event.target.value)} /><span>점</span></label>
            </article>
          ))}
        </div>
        {canEdit && <form className="weekly-add no-print" onSubmit={addItem}><input value={newItem.label} onChange={(event) => setNewItem({ ...newItem, label: event.target.value })} placeholder="새 주간 업무" /><label><input type="number" min="0" value={newItem.points} onChange={(event) => setNewItem({ ...newItem, points: event.target.value })} /><span>점</span></label><button className="button secondary" type="submit">항목 추가</button></form>}
        <div className={`score-summary ${achieved ? 'achieved' : 'missed'}`}><div><span>현재 총점</span><strong>{score}점</strong></div><div><span>판정</span><strong>{achieved ? '목표 달성' : '미달성'}</strong></div><div><span>다음 행동</span><strong>{achieved ? '현재 기준 유지·검토' : weekly.items.filter((item) => !item.done).map((item) => item.label).join(', ') || '미완료 항목 확인'}</strong></div></div>
      </section>

      <section className="section change-report reveal" data-reveal>
        <div className="section-heading"><div><span className="step-number">REPORT</span><h2>배점 변경 보고</h2></div><p>금전 영향이 있으면 적용 전에 본사 또는 본부장 승인이 필요합니다.</p></div>
        {canEdit && <div className="report-form no-print"><label className="field-wide"><span>변경 이유와 기대 효과</span><textarea rows="3" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="기존 기준에서 무엇을 왜 바꿨는지 기록" /></label><label className="check-field warning"><input type="checkbox" checked={financialImpact} onChange={(event) => setFinancialImpact(event.target.checked)} /><span>급여·인센티브·감점 등 금전 영향이 있음</span></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button primary" type="button" onClick={saveChangeReport}>변경 보고 저장</button></div>}
        <div className="history-list">
          {weekly.history.length === 0 ? <div className="empty-state"><strong>저장된 변경 보고가 없습니다.</strong><p>배점을 바꿨다면 이유와 적용 주차를 남겨주세요.</p></div> : weekly.history.map((entry) => <article key={entry.id}><div><strong>{entry.week} 적용</strong><span className={`status-chip ${entry.financialImpact ? 'approval' : ''}`}>{entry.status}</span></div><p>{entry.reason}</p><small>{entry.summary}</small></article>)}
        </div>
      </section>
    </>
  )
}

function Report({ data }) {
  const tasks = sortedTasks(data.tasks)
  const score = data.weekly.items.reduce((sum, item) => sum + (item.done ? Number(item.points) : 0), 0)
  const target = Math.max(data.revenue.total - data.revenue.confirmed - data.revenue.renewal, 0)
  return (
    <>
      <section className="report-toolbar no-print reveal" data-reveal><div><p className="eyebrow">PRINT & SAVE PDF</p><h1>인수인계<br /><em>최종 보고서</em></h1><p>아래 내용을 확인한 뒤 인쇄 창에서 PDF로 저장하세요.</p></div><button className="button print-button" type="button" onClick={() => window.print()}>인수인계 파일 출력</button></section>
      <article className="print-report reveal" data-reveal>
        <header><div><span className="brand-mark">19</span><div><strong>센터 운영 인수인계</strong><p>{data.center} · 신규 원장용</p></div></div><span>작성 기준일 {new Date().toISOString().slice(0, 10)}</span></header>
        <section className="report-summary"><div><span>순수 신규 매출 목표</span><strong>{formatNumber(target)}만 원</strong></div><div><span>회원 현황 합계</span><strong>{formatNumber(data.members.reduce((sum, item) => sum + item.value, 0))}명</strong></div><div><span>주간 달성도</span><strong>{score}점 · {score >= data.weekly.threshold ? '달성' : '미달성'}</strong></div></section>
        <section><h2>1. 이번 주 신규 매출 전략</h2><p className="report-paragraph">{data.revenue.strategy || '작성된 전략 없음'}</p></section>
        <section><h2>2. 회원 구조</h2><div className="report-member-grid">{data.members.map((item) => <div key={item.id}><span>{item.label}</span><strong>{item.value}명</strong><small>{item.note}</small></div>)}</div></section>
        <section><h2>3. 인수인계 업무</h2><div className="report-task-list">{tasks.map((task, index) => <article key={task.id}><div><b>{String(index + 1).padStart(2, '0')}</b><strong>{task.title}</strong><span>{task.priority} · {task.timing}</span></div><ol>{task.details.map((detail, detailIndex) => <li key={detailIndex}>{detail}</li>)}</ol><p>완료: {task.completion} / 보고: {task.report}</p></article>)}</div></section>
        <section><h2>4. 강사 배치</h2><div className="report-teachers">{data.teachers.map((teacher) => <div key={teacher.id}><b>강사 {teacher.code}</b><span>{teacher.strength}</span><strong>→ {teacher.placement}</strong></div>)}</div></section>
        <section><h2>5. 주간 달성도</h2><div className="report-weekly">{data.weekly.items.map((item) => <div key={item.id}><span>{item.done ? '완료' : '미완료'}</span><strong>{item.label}</strong><b>{item.done ? item.points : 0} / {item.points}점</b></div>)}</div><p className="report-paragraph">총점 {score}점 / 기준 {data.weekly.threshold}점 — {score >= data.weekly.threshold ? '목표 달성' : `${data.weekly.threshold - score}점 부족`}</p></section>
        <section className="report-warning"><h2>본사 확인 경계</h2><p>회원권 가격·할인·환불·급여·인센티브·비용 등 돈과 관련된 모든 결정은 본사 지침과 승인을 우선합니다.</p></section>
        <footer><span>실제 개인정보 미포함</span><span>브라우저 로컬 저장 초안</span></footer>
      </article>
    </>
  )
}

export default function App() {
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem(storageKey)) || initialData } catch { return initialData }
  })
  const [role, setRole] = useState('director')
  const [activeView, setActiveView] = useState('dashboard')
  const [saveStatus, setSaveStatus] = useState('저장됨')

  useEffect(() => {
    setSaveStatus('저장 중…')
    localStorage.setItem(storageKey, JSON.stringify(data))
    const timer = setTimeout(() => setSaveStatus('이 브라우저에 저장됨'), 250)
    return () => clearTimeout(timer)
  }, [data])

  useEffect(() => {
    const sections = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.06 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [activeView])

  const canEditOperations = role === 'director'
  const canEditGuide = role === 'director' || role === 'head'

  const resetSample = () => {
    if (window.confirm('현재 입력 내용을 지우고 익명 샘플 데이터로 되돌릴까요?')) setData(initialData)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand brand-button" type="button" onClick={() => { setActiveView('dashboard'); window.scrollTo(0, 0) }}><span className="brand-mark">19</span><span>센터 운영 인수인계</span></button>
        <div className="topbar-meta"><span className="save-status">● {saveStatus}</span><label className="role-select"><span>보기 역할</span><select value={role} onChange={(event) => setRole(event.target.value)}>{roleOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}</select></label><span className="location">{data.center}</span></div>
      </header>
      <nav className="app-nav" aria-label="주요 화면">{navItems.map((item) => <button key={item.id} className={activeView === item.id ? 'active' : ''} type="button" onClick={() => { setActiveView(item.id); window.scrollTo(0, 0) }}>{item.label}</button>)}</nav>
      <div className="permission-wrap no-print"><PermissionNotice role={role} /></div>

      <main id="top" className={`view-${activeView}`}>
        {activeView === 'dashboard' && <Dashboard data={data} setData={setData} canEditOperations={canEditOperations} />}
        {activeView === 'tasks' && <TaskGuide tasks={data.tasks} setData={setData} canEditGuide={canEditGuide} />}
        {activeView === 'weekly' && <WeeklyScore weekly={data.weekly} setData={setData} role={role} />}
        {activeView === 'report' && <Report data={data} />}
      </main>

      <footer className="site-footer no-print"><span>센터 운영 인수인계 · local-first prototype</span><div><button className="text-button" type="button" onClick={resetSample}>샘플 데이터로 초기화</button><span>실제 회원 정보 입력 금지</span></div></footer>
    </div>
  )
}
