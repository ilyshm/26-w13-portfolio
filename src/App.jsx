import { useMemo, useRef, useState } from 'react'
import { ProjectCard, isValidExternalUrl } from './components/ProjectCard.jsx'
import { profile, projects } from './data/projects.js'

const SECURITY_TOOLS = new Set(['Web Crypto API', 'HIBP API'])
const WEBAPP_TOOLS = new Set(['React', 'Supabase', 'Open-Meteo API', 'Tailwind', 'PRD'])

function isSecurityProject(project) {
  const tools = Array.isArray(project.tools) ? project.tools : []
  if (tools.some((tool) => SECURITY_TOOLS.has(tool))) return true

  const combinedText = `${project.title} ${project.summary} ${project.learned}`.toLowerCase()
  return /보안|otp|비밀번호|암호|익명성/.test(combinedText)
}

function isWebAppOrGameProject(project) {
  const tools = Array.isArray(project.tools) ? project.tools : []
  if (tools.some((tool) => WEBAPP_TOOLS.has(tool))) return true

  const combinedText = `${project.title} ${project.summary} ${project.learned}`
  return /게임|대시보드|일기|투두|웹앱/.test(combinedText)
}

function isFoundationProject(project) {
  return Number(project.week) <= 5
}

const CATEGORY_TABS = [
  { id: 'all', label: '전체 보기', match: () => true },
  { id: 'security', label: '보안 실습', match: isSecurityProject },
  { id: 'webapp', label: '웹 앱·게임', match: isWebAppOrGameProject },
  { id: 'foundation', label: '기초 웹·UI', match: isFoundationProject },
]

function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedTool, setSelectedTool] = useState('all')
  const [selectedWeek, setSelectedWeek] = useState('all')
  const tabRefs = useRef([])

  const allTools = useMemo(() => {
    const toolSet = new Set()
    for (const project of projects) {
      if (Array.isArray(project.tools)) {
        for (const tool of project.tools) {
          toolSet.add(tool)
        }
      }
    }
    return Array.from(toolSet)
  }, [])

  const allWeeks = useMemo(() => {
    const weekSet = new Set(projects.map((p) => p.week).filter((w) => w !== undefined))
    return Array.from(weekSet).sort((a, b) => a - b)
  }, [])

  const categoryCounts = useMemo(() => {
    const counts = {}
    for (const tab of CATEGORY_TABS) {
      counts[tab.id] = projects.filter(tab.match).length
    }
    return counts
  }, [])

  const filteredProjects = useMemo(() => {
    const activeTab = CATEGORY_TABS.find((t) => t.id === activeCategory) || CATEGORY_TABS[0]
    return projects.filter((project) => {
      if (!activeTab.match(project)) return false
      if (selectedTool !== 'all') {
        const tools = Array.isArray(project.tools) ? project.tools : []
        if (!tools.includes(selectedTool)) return false
      }
      if (selectedWeek !== 'all' && String(project.week) !== selectedWeek) {
        return false
      }
      return true
    })
  }, [activeCategory, selectedTool, selectedWeek])

  const securityCount = categoryCounts.security || 0
  const hasGithubUrl = isValidExternalUrl(profile.github)
  const displayName = profile.name || '이름을 입력하세요'
  const displayIntro =
    profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력해 주세요.'

  const selectCategory = (tabId, index) => {
    setActiveCategory(tabId)
    const tabEl = tabRefs.current[index]
    if (tabEl) {
      tabEl.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex = null
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % CATEGORY_TABS.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + CATEGORY_TABS.length) % CATEGORY_TABS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = CATEGORY_TABS.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextTab = CATEGORY_TABS[nextIndex]
      selectCategory(nextTab.id, nextIndex)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  const handleResetFilters = () => {
    setActiveCategory('all')
    setSelectedTool('all')
    setSelectedWeek('all')
  }

  const isFiltered =
    activeCategory !== 'all' || selectedTool !== 'all' || selectedWeek !== 'all'

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        본문으로 건너뛰기
      </a>

      <header className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">사이버보안 전공 · 웹콘텐츠 제작 포트폴리오</p>
            <h1 className="hero-title">{displayName}</h1>
            <p className="hero-intro">{displayIntro}</p>

            <div className="hero-actions">
              {hasGithubUrl ? (
                <a
                  className="btn btn-primary hero-github-btn"
                  href={profile.github.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className="btn-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      fill="currentColor"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
                    />
                  </svg>
                  GitHub 프로필 보기
                  <span className="visually-hidden"> (새 창에서 열림)</span>
                </a>
              ) : (
                <span className="btn btn-disabled" aria-disabled="true">
                  GitHub 준비 중
                </span>
              )}

              <a className="btn btn-secondary" href="#projects-section">
                결과물 {projects.length}개 살펴보기
              </a>
            </div>
          </div>

          <dl className="hero-stats" aria-label="한 학기 학습 요약">
            <div className="stat-item">
              <dt>전체 결과물</dt>
              <dd>{projects.length}개</dd>
            </div>
            <div className="stat-item">
              <dt>보안 실습</dt>
              <dd>{securityCount}개</dd>
            </div>
            <div className="stat-item">
              <dt>학습 기간</dt>
              <dd>
                {allWeeks.length > 0 ? `${allWeeks[0]}~${allWeeks[allWeeks.length - 1]}주차` : '-'}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <main id="main-content" className="main-content" tabIndex={-1}>
        <section id="projects-section" aria-labelledby="projects-heading" className="projects-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 id="projects-heading" className="section-title">
                  한 학기 웹콘텐츠 결과물
                </h2>
                <p className="section-subtitle">
                  기초 레이아웃부터 Web Crypto API·k-익명성 보안 도구까지 단계별로 직접 구현하고 배포한 프로젝트입니다.
                </p>
              </div>
            </div>

            <search className="filter-bar" aria-label="프로젝트 필터">
              <div
                className="filter-tablist"
                role="tablist"
                aria-label="프로젝트 분류 필터"
              >
                {CATEGORY_TABS.map((tab, index) => {
                  const isSelected = activeCategory === tab.id
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[index] = el
                      }}
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      className="filter-tab"
                      aria-selected={isSelected}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => selectCategory(tab.id, index)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                    >
                      <span className="tab-label">{tab.label}</span>
                      <span className="tab-count">{categoryCounts[tab.id]}</span>
                    </button>
                  )
                })}
              </div>

              <div className="filter-controls">
                <div className="select-group">
                  <label htmlFor="week-filter" className="select-label">
                    주차
                  </label>
                  <select
                    id="week-filter"
                    className="filter-select"
                    value={selectedWeek}
                    onChange={(e) => setSelectedWeek(e.target.value)}
                  >
                    <option value="all">전체 주차</option>
                    {allWeeks.map((week) => (
                      <option key={week} value={String(week)}>
                        {week}주차
                      </option>
                    ))}
                  </select>
                </div>

                <div className="select-group">
                  <label htmlFor="tool-filter" className="select-label">
                    사용 도구
                  </label>
                  <select
                    id="tool-filter"
                    className="filter-select"
                    value={selectedTool}
                    onChange={(e) => setSelectedTool(e.target.value)}
                  >
                    <option value="all">전체 도구</option>
                    {allTools.map((tool) => (
                      <option key={tool} value={tool}>
                        {tool}
                      </option>
                    ))}
                  </select>
                </div>

                {isFiltered && (
                  <button
                    type="button"
                    className="btn-reset"
                    onClick={handleResetFilters}
                  >
                    필터 초기화
                  </button>
                )}
              </div>
            </search>

            <p className="filter-status" aria-live="polite">
              총 {projects.length}개 중 <strong>{filteredProjects.length}개</strong> 결과물 표시 중
            </p>

            <div
              id="projects-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeCategory}`}
            >
              {filteredProjects.length > 0 ? (
                <ul className="project-grid">
                  {filteredProjects.map((project, index) => (
                    <li key={project.repo} className="project-item">
                      <ProjectCard
                        project={project}
                        isLcpCandidate={index === 0}
                        isAboveFold={index < 2}
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="empty-state">
                  <p>선택한 조건에 일치하는 결과물이 없습니다.</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleResetFilters}
                  >
                    전체 결과물 보기
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            <strong>{displayName}</strong> · 한국폴리텍대학 강서캠퍼스 사이버보안과 웹콘텐츠 제작 포트폴리오
          </p>
          <p className="footer-note">
            React · Vite · Vanilla CSS · Modern Web Guidance 표준 적용
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
