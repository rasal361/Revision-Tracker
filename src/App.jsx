import React, { useState, useMemo } from 'react'
import { useTopics, getStats, filterTopics } from './useTopics.js'
import StatsBar from './components/StatsBar.jsx'
import AddTopicForm from './components/AddTopicForm.jsx'
import FilterTabs from './components/FilterTabs.jsx'
import TopicCard from './components/TopicCard.jsx'
import styles from './App.module.css'

export default function App() {
  const { topics, addTopic, toggleRevision, deleteTopic } = useTopics()
  const [filter, setFilter] = useState('all')

  const stats = useMemo(() => getStats(topics), [topics])
  const filtered = useMemo(() => filterTopics(topics, filter), [topics, filter])

  const counts = useMemo(() => ({
    all: topics.length,
    today: filterTopics(topics, 'today').length,
    overdue: filterTopics(topics, 'overdue').length,
    completed: filterTopics(topics, 'completed').length,
  }), [topics])

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>⟳</span>
            <div>
              <h1 className={styles.title}>RevTrack</h1>
              <p className={styles.subtitle}>Spaced Repetition · Ebbinghaus Method</p>
            </div>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <StatsBar stats={stats} />

        <AddTopicForm onAdd={addTopic} />

        <div className={styles.listSection}>
          <div className={styles.listHeader}>
            <FilterTabs active={filter} onChange={setFilter} counts={counts} />
            <span className={styles.showing}>
              {filtered.length} topic{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.empty}>
              {topics.length === 0 ? (
                <>
                  <div className={styles.emptyIcon}>📚</div>
                  <p className={styles.emptyTitle}>No topics yet</p>
                  <p className={styles.emptyText}>Add your first topic above to start tracking revisions</p>
                </>
              ) : (
                <>
                  <div className={styles.emptyIcon}>✓</div>
                  <p className={styles.emptyTitle}>Nothing here</p>
                  <p className={styles.emptyText}>No topics match this filter</p>
                </>
              )}
            </div>
          ) : (
            <div className={styles.list}>
              {filtered.map((topic, i) => (
                <div key={topic.id} style={{ animationDelay: `${i * 40}ms` }}>
                  <TopicCard
                    topic={topic}
                    onToggle={toggleRevision}
                    onDelete={deleteTopic}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className={styles.footer}>
        <p>Built on the Ebbinghaus Forgetting Curve · Revise at Day 1, 3, 7, 14, 30, 60</p>
      </footer>
    </div>
  )
}
