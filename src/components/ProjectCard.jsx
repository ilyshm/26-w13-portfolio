import { useState } from 'react'

/**
 * http/https 스킴을 가진 안전한 외부 URL인지 검증합니다.
 * '준비 중'이나 빈 값, 비정상 스킴(javascript: 등)을 걸러냅니다.
 * @param {unknown} value
 * @returns {boolean}
 */
export function isValidExternalUrl(value) {
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  if (!trimmed || trimmed === '준비 중') return false

  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

/**
 * 단일 포트폴리오 결과물 카드를 렌더링합니다.
 * @param {{ project: object, isLcpCandidate?: boolean, isAboveFold?: boolean }} props
 */
export function ProjectCard({ project, isLcpCandidate = false, isAboveFold = false }) {
  const [hasImgError, setHasImgError] = useState(false)

  const hasImageFile = typeof project.image === 'string' && project.image.trim().length > 0
  const showFallback = !hasImageFile || hasImgError
  const screenshotSrc = hasImageFile ? `./screenshots/${project.image.trim()}` : ''

  const hasValidLiveUrl = isValidExternalUrl(project.url)
  const hasValidCodeUrl = isValidExternalUrl(project.code)
  const tools = Array.isArray(project.tools) ? project.tools : []

  return (
    <article className="project-card">
      <div className="card-media">
        {showFallback ? (
          <div
            className="card-media-fallback"
            role="img"
            aria-label={`${project.title} 스크린샷 준비 중`}
          >
            <span className="fallback-week">{project.week}주차 결과물</span>
            <strong className="fallback-title">{project.title}</strong>
            <span className="fallback-hint">미리보기 이미지를 준비 중입니다</span>
          </div>
        ) : (
          <img
            src={screenshotSrc}
            alt={`${project.title} 실행 화면 스크린샷`}
            width="1600"
            height="1000"
            loading={isAboveFold ? 'eager' : 'lazy'}
            fetchPriority={isLcpCandidate ? 'high' : undefined}
            decoding="async"
            onError={() => setHasImgError(true)}
          />
        )}
        <span className="week-badge">{project.week}주차</span>
      </div>

      <div className="card-body">
        <div className="card-header-group">
          <h3 className="card-title">{project.title}</h3>
          {project.repo && <p className="card-repo">{project.repo}</p>}
        </div>

        {tools.length > 0 && (
          <ul className="tool-list" aria-label={`${project.title} 사용 도구`}>
            {tools.map((tool) => (
              <li key={tool} className="tool-badge">
                {tool}
              </li>
            ))}
          </ul>
        )}

        <p className="card-summary">{project.summary}</p>

        <div className="card-learned">
          <span className="learned-label">배운 점</span>
          <p className="learned-text">{project.learned}</p>
        </div>
      </div>

      <div className="card-actions">
        {hasValidLiveUrl ? (
          <a
            className="btn btn-primary"
            href={project.url.trim()}
            target="_blank"
            rel="noopener noreferrer"
          >
            사이트 열기
            <span className="visually-hidden"> — {project.title} (새 창에서 열림)</span>
          </a>
        ) : (
          <span className="btn btn-disabled" aria-disabled="true">
            준비 중
            <span className="visually-hidden"> — {project.title} 배포 링크</span>
          </span>
        )}

        {hasValidCodeUrl ? (
          <a
            className="btn btn-secondary"
            href={project.code.trim()}
            target="_blank"
            rel="noopener noreferrer"
          >
            코드 보기
            <span className="visually-hidden"> — {project.title} 저장소 (새 창에서 열림)</span>
          </a>
        ) : (
          <span className="btn btn-disabled" aria-disabled="true">
            준비 중
            <span className="visually-hidden"> — {project.title} 코드 저장소</span>
          </span>
        )}
      </div>
    </article>
  )
}

