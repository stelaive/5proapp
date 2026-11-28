#!/usr/bin/env node
// 동 단위 페이지 발행 게이트 — npm run check:dong
// 정본: 5prosky-vault 08-데이터-스키마-설계 §10-1, 10-경쟁사비교 §6-4
// 목적: 동 이름만 바꾼 도어웨이 페이지·가격 복제·없는 장비명/도시가 발행되는 것을 빌드 전에 막는다.
//
// 실패(exit 1): status 'ready' 인 동이 아래 규칙을 어기면 실패한다.
// 경고: status 'draft' 인 동은 라우트·사이트맵에서 자동 제외되므로 경고만 출력한다.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DONG_DIR = join(ROOT, 'src/content/dong')
const PRICE_FILE = join(ROOT, 'src/lib/priceData.ts')
const REGISTRY_FILE = join(ROOT, 'src/lib/dongData.ts')

const errors = []
const warnings = []
const fail = (where, msg) => errors.push(`✗ ${where}: ${msg}`)
const warn = (where, msg) => warnings.push(`! ${where}: ${msg}`)

// --- 단일 소스에서 조인 키 읽기 -------------------------------------------
// defaultPriceData 의 equipment 문자열 (가격표와 다른 장비명 노출 방지)
const priceSrc = readFileSync(PRICE_FILE, 'utf8')
// 'export const defaultPriceData: PriceItem[] = [' 의 배열 리터럴(= [ … \n]) 구간만 잘라낸다
const declAt = priceSrc.indexOf('export const defaultPriceData')
const arrStart = priceSrc.indexOf('= [', declAt)
const defaultBlock = priceSrc.slice(arrStart, priceSrc.indexOf('\n]', arrStart))
const EQUIPMENT = new Set([...defaultBlock.matchAll(/equipment:\s*'([^']+)'/g)].map((m) => m[1]))
if (EQUIPMENT.size === 0) fail('priceData.ts', 'defaultPriceData 의 equipment 를 읽지 못했습니다')

// 라이브 도시 = 전용 페이지 폴더가 있는 도시 (LIVE_CITY_SLUGS 와 같은 집합)
const isLiveCity = (slug) => existsSync(join(ROOT, 'src/app/locations', slug, 'page.tsx'))
const registrySrc = readFileSync(REGISTRY_FILE, 'utf8')

// --- 유사도 (문자 bigram Dice) -------------------------------------------
const bigrams = (s) => {
  const t = s.replace(/\s+/g, '')
  const out = new Map()
  for (let i = 0; i < t.length - 1; i++) {
    const g = t.slice(i, i + 2)
    out.set(g, (out.get(g) ?? 0) + 1)
  }
  return out
}
const dice = (a, b) => {
  const A = bigrams(a), B = bigrams(b)
  let inter = 0, total = 0
  for (const [g, n] of A) { inter += Math.min(n, B.get(g) ?? 0); total += n }
  for (const n of B.values()) total += n
  return total === 0 ? 0 : (2 * inter) / total
}
// 동 이름·별칭을 지운 뒤 비교해야 "골격 복붙"이 드러난다
const skeleton = (text, d) => [d.name, ...(d.aliases ?? [])].reduce((t, n) => t.split(n).join(''), text)

// 요금 리터럴 (요금은 priceData 단일 소스 — 동 JSON 에 복사 금지)
const PRICE_LITERAL = /\d{1,3}(,\d{3})+\s*원|\d+\s*만\s*원/
const ABSTRACT_LANDMARK = /^(인근|주변|근처|일대)/
const DATE = /^\d{4}-\d{2}-\d{2}$/

const files = existsSync(DONG_DIR) ? readdirSync(DONG_DIR).filter((f) => f.endsWith('.json')) : []
if (files.length === 0) warn('src/content/dong', '동 데이터 파일이 없습니다')

let readyCount = 0
let draftCount = 0

for (const file of files) {
  const where = `dong/${file}`
  let data
  try {
    data = JSON.parse(readFileSync(join(DONG_DIR, file), 'utf8'))
  } catch (e) {
    fail(where, `JSON 파싱 실패: ${e.message}`)
    continue
  }
  const raw = readFileSync(join(DONG_DIR, file), 'utf8')

  if (file !== `${data.citySlug}.json`) fail(where, `파일명은 {citySlug}.json 이어야 합니다 (citySlug=${data.citySlug})`)
  if (!isLiveCity(data.citySlug)) fail(where, `citySlug '${data.citySlug}' 는 라이브 도시가 아닙니다 (src/app/locations/${data.citySlug}/page.tsx 없음)`)
  if (!registrySrc.includes(`@/content/dong/${data.citySlug}.json`)) fail(where, `src/lib/dongData.ts 의 DONG_FILES 에 등록되지 않았습니다`)
  if (!DATE.test(data.updatedAt ?? '')) fail(where, `updatedAt 형식(YYYY-MM-DD) 오류: ${data.updatedAt}`)
  if (PRICE_LITERAL.test(raw)) fail(where, '요금 숫자가 들어 있습니다 — 요금은 priceData.ts 에서만 조회하세요')
  if (!Array.isArray(data.dongs)) { fail(where, 'dongs 배열이 없습니다'); continue }

  const slugs = new Set()
  const ready = []
  for (const d of data.dongs) {
    const at = `${where} > ${d.name ?? d.slug ?? '?'}`
    const report = d.status === 'ready' ? fail : warn
    if (d.status === 'ready') { readyCount++; ready.push(d) } else if (d.status === 'draft') { draftCount++ } else fail(at, `status 는 'draft' | 'ready' 여야 합니다: ${d.status}`)

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug ?? '')) fail(at, `slug 형식 오류: ${d.slug}`)
    if (slugs.has(d.slug)) fail(at, `같은 도시 안에서 slug 중복: ${d.slug}`)
    slugs.add(d.slug)

    if (!d.name) report(at, 'name 없음')
    if (!/^\d{10}$/.test(d.legalDongCode ?? '')) report(at, `legalDongCode 10자리 아님: ${d.legalDongCode}`)
    if (!Array.isArray(d.adminDongs) || d.adminDongs.length === 0) report(at, 'adminDongs 비어 있음')
    if ((d.uniqueFact ?? '').length < 30) report(at, `uniqueFact ${String(d.uniqueFact ?? '').length}자 — 30자 이상 필요`)

    const landmarks = d.landmarks ?? []
    if (landmarks.length < 2) report(at, `landmarks ${landmarks.length}개 — 최소 2개 필요`)
    for (const l of landmarks) {
      if (!l.name || ABSTRACT_LANDMARK.test(l.name)) report(at, `랜드마크는 실명만: '${l.name}'`)
      if (l.note && l.note.length > 20) report(at, `랜드마크 note 20자 초과: '${l.note}'`)
    }

    const tons = d.recommendedTonnage ?? []
    if (tons.length === 0) report(at, 'recommendedTonnage 비어 있음')
    for (const t of tons) if (!EQUIPMENT.has(t)) report(at, `recommendedTonnage '${t}' 가 defaultPriceData.equipment 에 없음 (${[...EQUIPMENT].join(' | ')})`)

    const work = d.specialWork ?? []
    if (work.length < 2 || work.length > 4) report(at, `specialWork ${work.length}개 — 2~4개 필요`)

    const faq = d.localFaq ?? []
    if (faq.length < 1 || faq.length > 2) report(at, `localFaq ${faq.length}개 — 1~2개 필요`)
    for (const f of faq) if (!`${f.q}${f.a}`.includes(d.name)) report(at, `localFaq 문장에 동 이름이 없습니다: '${f.q}'`)

    if (!DATE.test(d.updatedAt ?? '')) report(at, `updatedAt 형식 오류: ${d.updatedAt}`)
    if (d.status === 'ready' && !(d.sources?.length)) warn(at, '사실 확인 출처(sources)가 없습니다')
  }

  // 같은 시 안에서 골격 복붙 감지 (ready 끼리)
  for (let i = 0; i < ready.length; i++) {
    for (let j = i + 1; j < ready.length; j++) {
      const a = ready[i], b = ready[j]
      const qa = a.localFaq?.[0]?.q, qb = b.localFaq?.[0]?.q
      if (qa && qb) {
        const s = dice(skeleton(qa, a), skeleton(qb, b))
        if (s >= 0.8) fail(`${where}`, `${a.name}·${b.name} localFaq[0].q 유사도 ${(s * 100).toFixed(0)}% (80% 이상 = 골격 복붙)`)
      }
      const s2 = dice(skeleton(a.uniqueFact, a), skeleton(b.uniqueFact, b))
      if (s2 >= 0.8) fail(`${where}`, `${a.name}·${b.name} uniqueFact 유사도 ${(s2 * 100).toFixed(0)}% (80% 이상)`)
    }
  }
}

for (const w of warnings) console.warn(w)
for (const e of errors) console.error(e)
console.log(`\ncheck:dong — 파일 ${files.length}개, ready ${readyCount}동, draft ${draftCount}동, 경고 ${warnings.length}, 오류 ${errors.length}`)
process.exit(errors.length > 0 ? 1 : 0)
