'use client'

import { useState } from 'react'
import { cashbackFor, won } from '@/app/pricing/pricing-data'
import { PAYBACK_PRESETS } from './homeContent'
import styles from './main.module.css'

const MIN = 200000
const MAX = 3000000
const STEP = 50000

export default function PaybackCalculator() {
  const [fee, setFee] = useState(PAYBACK_PRESETS[1].amount)

  return (
    <div className={styles.wallet}>
      <label htmlFor="payback-fee" className={styles.walletLabel}>이번 작업 이용료</label>
      <output htmlFor="payback-fee" className={`${styles.walletFee} ${styles.num}`}>{won(fee)}</output>
      <input
        id="payback-fee"
        type="range"
        min={MIN}
        max={MAX}
        step={STEP}
        value={fee}
        onChange={(e) => setFee(Number(e.target.value))}
        className={styles.range}
      />
      <div className={styles.presets} role="group" aria-label="자주 쓰는 요금">
        {PAYBACK_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={p.amount === fee}
            onClick={() => setFee(p.amount)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className={styles.back}>
        <div>
          <small>돌려받는 금액</small>
          <strong className={styles.num} aria-live="polite">+{won(cashbackFor(fee))}</strong>
        </div>
        <span className={styles.pill}>현금 5%</span>
      </div>
    </div>
  )
}
