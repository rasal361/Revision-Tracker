import React, { useState } from 'react'
import styles from './AddTopicForm.module.css'

const SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'History', 'Geography', 'Economics', 'English', 'Computer Science', 'Other']

export default function AddTopicForm({ onAdd }) {
  const today = new Date().toISOString().split('T')[0]
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [studyDate, setStudyDate] = useState(today)
  const [open, setOpen] = useState(false)
  const [shake, setShake] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !subject.trim()) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }
    onAdd({ name: name.trim(), subject: subject.trim(), studyDate })
    setName('')
    setSubject('')
    setStudyDate(today)
    setOpen(false)
  }

  return (
    <div className={styles.wrapper}>
      {!open ? (
        <button className={styles.trigger} onClick={() => setOpen(true)}>
          <span className={styles.plus}>+</span>
          <span>Add New Topic</span>
        </button>
      ) : (
        <form className={`${styles.form} ${shake ? styles.shake : ''}`} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Topic Name</label>
              <input
                className={styles.input}
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Newton's Laws"
                autoFocus
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Subject</label>
              <input
                className={styles.input}
                value={subject}
                onChange={e => setSubject(e.target.value)}
                list="subjects"
                placeholder="e.g. Physics"
              />
              <datalist id="subjects">
                {SUBJECTS.map(s => <option key={s} value={s} />)}
              </datalist>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Study Date</label>
              <input
                className={styles.input}
                type="date"
                value={studyDate}
                onChange={e => setStudyDate(e.target.value)}
                max={today}
              />
            </div>
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.cancel} onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" className={styles.submit}>
              Add Topic →
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
