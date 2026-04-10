import React, { useState } from 'react'
import { getRevisionStatus, getTopicProgress, formatDate } from '../useTopics.js'
import styles from './TopicCard.module.css'

const STATUS_LABEL = { done: 'Done', overdue: 'Late', today: 'Today', upcoming: '' }

export default function TopicCard({ topic, onToggle, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const { done, total, pct } = getTopicProgress(topic)

  const allDone = done === total

  return (
    <div className={`${styles.card} ${allDone ? styles.allDone : ''}`}>
      <div className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.subject}>{topic.subject}</span>
          <span className={styles.dot}>·</span>
          <span className={styles.date}>Studied {formatDate(topic.studyDate)}</span>
        </div>
        {!confirmDelete ? (
          <button className={styles.deleteBtn} onClick={() => setConfirmDelete(true)} title="Delete topic">
            ✕
          </button>
        ) : (
          <div className={styles.confirmRow}>
            <span className={styles.confirmText}>Delete?</span>
            <button className={styles.confirmYes} onClick={() => onDelete(topic.id)}>Yes</button>
            <button className={styles.confirmNo} onClick={() => setConfirmDelete(false)}>No</button>
          </div>
        )}
      </div>

      <div className={styles.titleRow}>
        <h3 className={styles.title}>{topic.name}</h3>
        {allDone && <span className={styles.badge}>✓ Complete</span>}
      </div>

      <div className={styles.pills}>
        {topic.revisions.map(rev => {
          const status = getRevisionStatus(rev)
          return (
            <button
              key={rev.id}
              className={`${styles.pill} ${styles[status]}`}
              onClick={() => onToggle(topic.id, rev.id)}
              title={`${rev.label} — Due ${formatDate(rev.dueDate)}${rev.done ? ' (Done)' : ''}`}
            >
              <span className={styles.pillLabel}>{rev.label}</span>
              {STATUS_LABEL[status] && (
                <span className={styles.pillStatus}>{STATUS_LABEL[status]}</span>
              )}
              {status === 'done' && <span className={styles.check}>✓</span>}
            </button>
          )
        })}
      </div>

      <div className={styles.progressRow}>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${pct}%` }} />
        </div>
        <span className={styles.progressLabel}>{done}/{total}</span>
      </div>
    </div>
  )
}
