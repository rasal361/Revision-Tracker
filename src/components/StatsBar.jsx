import React from 'react'
import styles from './StatsBar.module.css'

export default function StatsBar({ stats }) {
  const items = [
    { label: 'Topics', value: stats.total, color: 'accent' },
    { label: 'Due Today', value: stats.dueToday, color: 'yellow' },
    { label: 'Overdue', value: stats.overdue, color: 'red' },
    { label: 'Completed', value: stats.completed, color: 'green' },
  ]
  return (
    <div className={styles.bar}>
      {items.map(item => (
        <div key={item.label} className={`${styles.card} ${styles[item.color]}`}>
          <span className={styles.value}>{item.value}</span>
          <span className={styles.label}>{item.label}</span>
        </div>
      ))}
    </div>
  )
}
