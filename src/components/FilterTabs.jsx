import React from 'react'
import styles from './FilterTabs.module.css'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'today', label: 'Due Today' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'completed', label: 'Completed' },
]

export default function FilterTabs({ active, onChange, counts }) {
  return (
    <div className={styles.tabs}>
      {TABS.map(tab => (
        <button
          key={tab.id}
          className={`${styles.tab} ${active === tab.id ? styles.active : ''} ${styles[tab.id]}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
          {counts[tab.id] !== undefined && (
            <span className={styles.count}>{counts[tab.id]}</span>
          )}
        </button>
      ))}
    </div>
  )
}
