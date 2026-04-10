import { useState, useEffect, useCallback } from 'react'

const INTERVALS = [1, 3, 7, 14, 30, 60]
const STORAGE_KEY = 'revision_topics_v2'

function addDays(dateStr, days) {
  const d = new Date(dateStr)
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

function todayStr() {
  return new Date().toISOString().split('T')[0]
}

export function calcRevisions(studyDate) {
  return INTERVALS.map((days, i) => ({
    id: i,
    label: `Day ${days}`,
    dueDate: addDays(studyDate, days),
    done: false,
  }))
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function save(topics) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics))
}

export function useTopics() {
  const [topics, setTopics] = useState(load)

  useEffect(() => { save(topics) }, [topics])

  const addTopic = useCallback(({ name, subject, studyDate }) => {
    const topic = {
      id: crypto.randomUUID(),
      name,
      subject,
      studyDate,
      revisions: calcRevisions(studyDate),
      createdAt: new Date().toISOString(),
    }
    setTopics(prev => [topic, ...prev])
  }, [])

  const toggleRevision = useCallback((topicId, revId) => {
    setTopics(prev => prev.map(t =>
      t.id !== topicId ? t : {
        ...t,
        revisions: t.revisions.map(r =>
          r.id !== revId ? r : { ...r, done: !r.done }
        )
      }
    ))
  }, [])

  const deleteTopic = useCallback((topicId) => {
    setTopics(prev => prev.filter(t => t.id !== topicId))
  }, [])

  return { topics, addTopic, toggleRevision, deleteTopic }
}

export function getRevisionStatus(rev) {
  if (rev.done) return 'done'
  const today = todayStr()
  if (rev.dueDate < today) return 'overdue'
  if (rev.dueDate === today) return 'today'
  return 'upcoming'
}

export function getTopicProgress(topic) {
  const done = topic.revisions.filter(r => r.done).length
  return { done, total: topic.revisions.length, pct: Math.round((done / topic.revisions.length) * 100) }
}

export function getStats(topics) {
  const today = todayStr()
  let dueToday = 0, overdue = 0, completed = 0
  topics.forEach(t => t.revisions.forEach(r => {
    if (r.done) { completed++; return }
    if (r.dueDate === today) dueToday++
    else if (r.dueDate < today) overdue++
  }))
  return { total: topics.length, dueToday, overdue, completed }
}

export function filterTopics(topics, filter) {
  const today = todayStr()
  if (filter === 'all') return topics
  return topics.filter(t => {
    const statuses = t.revisions.map(r => getRevisionStatus(r))
    if (filter === 'today') return statuses.includes('today')
    if (filter === 'overdue') return statuses.includes('overdue')
    if (filter === 'completed') return t.revisions.every(r => r.done)
    return true
  })
}

export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
