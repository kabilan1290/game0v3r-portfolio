'use client'

import { useEffect, useRef, useState } from 'react'
import PixelRain from '@/components/pixel-rain'
import ContactSection from '@/components/contact-section'
import WorkTimeline from '@/components/work-timeline'

/* ────────────────────────────────────────────────
   Kabilan Sakthivel — Senior Product Security Engineer
   security research & vulnerability portfolio
   ──────────────────────────────────────────────── */

const NAV_ITEMS = [
  { s: 1, label: '[ profile ]' },
  { s: 2, label: '[ rce ]' },
  { s: 3, label: '[ hackie ]' },
  { s: 4, label: '[ impact ]' },
  { s: 5, label: '[ work ]' },
  { s: 6, label: '[ awards ]' },
  { s: 7, label: '[ talks ]' },
  { s: 8, label: '[ contact me ]' },
]

const IMPACT_POSTS = [
  {
    id: 1,
    title: 'PR Newswire: MCP API Security Breach in Comet Browser',
    url: 'https://www.prnewswire.com/news-releases/obscure-mcp-api-in-comet-browser-breaches-user-trust-enabling-full-device-control-via-ai-browsers-302620308.html',
    description: 'Media coverage of critical vulnerability enabling full device control via AI browsers',
    image: '/impact/prnewswire.jpg',
  },
  {
    id: 2,
    title: 'Silent Sabotage: How Hidden Prompts Can Hijack AI Summaries',
    url: 'https://blog.game0v3r.in/blog/ai-silent-sabotage',
    description: 'Research on invisible prompt injection attacks targeting AI summarization tools using CSS techniques to embed malicious instructions',
    image: '',
  },
  {
    id: 3,
    title: 'GhostPoster Never Dies: 100K+ Users Affected With New Variant',
    url: 'https://browserextensionanalyzer.com/blogs/ghost-poster-never-dies',
    description: 'Analysis of WhatsUp+ malicious Chrome extension using image-based steganography for command-and-control targeting WhatsApp Web users',
    image: '/impact/ghost-poster.webp',
  },
  {
    id: 4,
    title: 'AI Browser Vulnerabilities Research',
    url: 'https://sqrx.com/ai-browser-vulnerabilities',
    description: 'Comprehensive research on vulnerabilities in AI-enhanced browser environments',
    image: '/impact/ai-browsers.webp',
  },
  {
    id: 5,
    title: 'AI Sidebar Spoofing Attack Pattern',
    url: 'https://sqrx.com/ai-sidebar-spoofing',
    description: 'Novel browser extension attack pattern targeting AI sidebar interfaces',
    image: '/impact/sidebar-spoofing.webp',
  },
  {
    id: 6,
    title: 'Comet MCP API Vulnerability Discovery',
    url: 'https://sqrx.com/comet-mcp-api-vulnerability',
    description: 'Critical RCE vulnerability discovered in Perplexity Comet AI browser',
    image: '/impact/comet-mcp.webp',
  },
  {
    id: 7,
    title: 'SiliconANGLE: Hidden API Enables Device Takeover',
    url: 'https://siliconangle.com/2025/11/19/squarex-warns-hidden-api-perplexitys-comet-browser-enables-full-device-takeover/',
    description: 'Industry coverage of Perplexity Comet browser security vulnerability',
    image: '/impact/siliconangle.jpg',
  },
  {
    id: 8,
    title: 'CVE-2024-32838: Apache Fineract SQL Injection',
    url: 'https://app.opencve.io/cve/CVE-2024-32838',
    description: 'SQL injection vulnerability discovered in Apache Fineract',
    image: '/impact/opencve.svg',
  },
  {
    id: 9,
    title: 'CVE-2026-6339: Mattermost Server Validation Error',
    url: 'https://www.sentinelone.com/vulnerability-database/cve-2026-6339/',
    description: 'Origin validation error in Mattermost Server burn-on-read reveal endpoint',
    image: '/impact/mattermost-logo.svg',
  },
  {
    id: 10,
    title: 'CVE-2026-8683: Mattermost Desktop Insecure Permission',
    url: 'https://www.sentinelone.com/vulnerability-database/cve-2026-8683/',
    description: 'Insecure permissions vulnerability in Mattermost Desktop application',
    image: '/impact/mattermost-logo.svg',
  },
  {
    id: 11,
    title: 'CVE-2026-3471: Mattermost Desktop Authorization Issue',
    url: 'https://www.sentinelone.com/vulnerability-database/cve-2026-3471/',
    description: 'Improper authorization in Mattermost Desktop custom URL scheme handler',
    image: '/impact/mattermost-logo.svg',
  },
  {
    id: 14,
    title: 'CVE-2026-9602: Mattermost Desktop IPC Crash',
    url: 'https://mattermost.com/security-updates/',
    description: 'Invalid arguments to exposed IPC methods could crash the Mattermost Desktop app',
    image: '/impact/mattermost-logo.svg',
  },
  {
    id: 15,
    title: 'CVE-2026-75025: Mattermost Desktop Local Network Access',
    url: 'https://mattermost.com/security-updates/',
    description: 'Server-rendered content could reach local and private network resources from Mattermost Desktop',
    image: '/impact/mattermost-logo.svg',
  },
  {
    id: 16,
    title: 'CVE-2026-110941: Mattermost Desktop Access Check Bypass',
    url: 'https://mattermost.com/security-updates/',
    description: 'Local network access checks bypassed in certain Mattermost Desktop secondary windows',
    image: '/impact/mattermost-logo.svg',
  },
  {
    id: 17,
    title: 'CVE-2026-85240: Mattermost Desktop Download Crash',
    url: 'https://mattermost.com/security-updates/',
    description: 'Saving a client-generated file download could crash the whole Mattermost Desktop app',
    image: '/impact/mattermost-logo.svg',
  },
  {
    id: 12,
    title: 'QVI Streaming Identity Theft: 60 Extensions Steal 1.1M Users Data',
    url: 'https://browserextensionanalyzer.com/blogs/qvi-streaming-identity-theft',
    description: 'Investigation revealing how 60 Chrome extensions harvested sensitive information from streaming subscribers through surveillance infrastructure',
    image: '/impact/qvi.jpg',
  },
  {
    id: 13,
    title: 'Hidden in Plain Sight: Multi-Extension Malware Campaign',
    url: 'https://browserextensionanalyzer.com/blogs/multi-extension-campaign',
    description: 'Coordinated campaign uncovered involving three malicious Chrome extensions stealing authentication data from cryptocurrency trading platforms',
    image: '/impact/multi-extension.webp',
  },
]

const WORK = [
  {
    key: 'zscaler',
    title: 'Zscaler',
    role: 'Product Security Engineer (Security Researcher)',
    period: 'Feb 2026 – Present',
    img: '/zscaler.png',
    cves: [
      { id: 'CVE-2026-9602', url: 'https://mattermost.com/security-updates/' },
      { id: 'CVE-2026-75025', url: 'https://mattermost.com/security-updates/' },
      { id: 'CVE-2026-110941', url: 'https://mattermost.com/security-updates/' },
      { id: 'CVE-2026-85240', url: 'https://mattermost.com/security-updates/' },
      { id: 'CVE-2026-6339', url: 'https://www.sentinelone.com/vulnerability-database/cve-2026-6339/' },
      { id: 'CVE-2026-8683', url: 'https://www.sentinelone.com/vulnerability-database/cve-2026-8683/' },
      { id: 'CVE-2026-3471', url: 'https://www.sentinelone.com/vulnerability-database/cve-2026-3471/' },
    ],
    description: [
      'Leading security posture management and risk assessment for the SquareX acquisition integration, coordinating alignment of security controls and compliance frameworks across merged infrastructure',
      'Worked on "Mythos" to create an automated vulnerability reproduction and remediation harness, standardising the security assessment workflow across teams and reducing manual triage effort by 80%',
      'Develop remediation guidance and fix recommendations for vulnerabilities identified across integrated platforms, partnering directly with engineering to close gaps',
      'Lead cross-functional security initiatives during the acquisition transition, working with compliance, engineering, and product stakeholders to maintain enterprise wide security posture',
    ],
  },
  {
    key: 'squarex',
    title: 'SquareX',
    role: 'Product Security Engineer (Security Researcher)',
    period: 'Sep 2025 – Feb 2026',
    img: '/squarex.png',
    acquisition: 'Acquired by Zscaler, February 2026',
    description: [
      'Led "Year of Browser Bugs," a research initiative analyzing attack surfaces in AI-enhanced browsing environments to directly inform the product security roadmap and defensive control development',
      'Identified a critical RCE vulnerability in the Perplexity Comet AI browser\'s MCP API integration and worked with the vendor through disclosure to validate fixes and close the attack chain',
      'Designed and published "AI Sidebar Spoofing," a novel browser extension attack pattern, contributing to browser defense research (BDR) guidelines used to harden product-facing controls',
      'Partnered with cross-functional engineering teams to translate offensive research findings into detection and prevention mechanisms for browser-based AI threats',
    ],
  },
  {
    key: 'zoho',
    title: 'Zoho Corporation',
    role: 'Red Teamer',
    period: 'Jul 2022 – Sep 2025',
    img: '/zoho.png',
    cves: [
      { id: 'CVE-2024-32838', url: 'https://app.opencve.io/cve/CVE-2024-32838' },
    ],
    description: [
      'Conducted penetration testing across web applications, internal networks, and cloud environments, delivering risk-prioritized remediation guidance to engineering teams',
      'Designed and ran phishing simulation campaigns to assess organizational security awareness, informing company-wide security training programs',
      'Built and ran the internal vulnerability triage process — analyzing reported issues, prioritizing by business risk, and collaborating with development teams on remediation timelines',
      'Delivered detailed security assessment reports and risk documentation that shaped organization wide security best practices',
    ],
  },
]

const RESEARCH_ACHIEVEMENTS = [
  {
    id: 0,
    title: 'Parsewave Starlight Arena - 2nd in Wave 1, 3rd in Wave 2, 10th in Wave 10 (2026)',
    url: '',
    description: 'Placed in the top 10 across three waves of the Parsewave Starlight Arena competition'
  },
  {
    id: 1,
    title: 'Groww Live Hacking Event - Most Valuable Hacker (2024)',
    url: 'https://www.linkedin.com/posts/kabilan-s-4b8a90173_livehacking-bugbounty-bugbase-activity-7323215328765759489-3qE4',
    description: 'Recognized as the Most Valuable Hacker at Groww\'s live hacking event, demonstrating critical vulnerability discovery skills in a competitive setting'
  },
  {
    id: 2,
    title: 'TCS HackQuest Season 6 - Title Winner (2022)',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:6912621009028206592/',
    description: 'Secured first place as Title Winner in TCS HackQuest Season 6, a national-level cybersecurity competition'
  },
  {
    id: 3,
    title: 'CCoE Hyderabad Great AppSec Hackathon - Top 10 (2022)',
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:6874677941771620352/',
    description: 'Placed in Top 10 at the Center for Cyber Security\'s Application Security Hackathon in Hyderabad'
  },
  {
    id: 4,
    title: 'OPPO Security Response Center - Top 20 Most Valuable Researcher (2021)',
    url: 'https://www.linkedin.com/posts/kabilan-s-4b8a90173_oppo-bughunting-securityresearch-activity-6700095376403382272-QyV1',
    description: 'Ranked among Top 20 Most Valuable Security Researchers in OPPO\'s Security Response Center for high-impact vulnerability discoveries'
  },
  {
    id: 5,
    title: 'OWASP Las Vegas CTF - Winner (2021)',
    url: 'https://www.linkedin.com/posts/kabilan-s-4b8a90173_hacking-cybersecurity-bughunting-activity-6704721263308369920-tTql',
    description: 'First place winner at OWASP Las Vegas Capture The Flag competition'
  },
  {
    id: 6,
    title: 'OPPO Security Response Center - Yearly Leaderboard Top 9 (2021)',
    url: 'https://security.oppo.com/en/charts',
    description: 'Secured 9th position on OPPO\'s yearly security researcher leaderboard'
  },
  {
    id: 7,
    title: 'NOVA CTF - Winner (2020-21)',
    url: 'https://www.linkedin.com/posts/kabilan-s-4b8a90173_cybersecurity-event-technology-activity-6784495285969276928-Ze6W',
    description: 'Winner of NOVA CTF cybersecurity competition across 2020 and 2021 seasons'
  },
  {
    id: 8,
    title: 'OPPO Security Response Center - Yearly Leaderboard Top 10 (2020)',
    url: 'https://security.oppo.com/en/charts',
    description: 'Achieved Top 10 ranking on OPPO\'s yearly security researcher leaderboard'
  },
  {
    id: 9,
    title: 'Tamil Nadu Police Hackathon - Winner (2019)',
    url: 'https://www.linkedin.com/posts/kabilan-s-4b8a90173_bugbounty-bounty-penetrationtesting-activity-6604713886455291904-2vyS',
    description: 'First place winner at Tamil Nadu Police Department\'s cybersecurity hackathon'
  },
]

const TALKS = [
  {
    id: 1,
    title: 'Breaking AI Browsers: Hidden APIs, Agentic Chaos, and the Race Toward Secure Architecture',
    url: 'https://nullcon.net/talk/breaking-ai-browsers-hidden-apis-agentic-chaos-and-the-race-toward-secure-architecture/',
    description: 'Conference talk at Nullcon on AI browser security vulnerabilities and architectural security challenges',
  },
  {
    id: 2,
    title: 'Breaking AI Browsers',
    url: 'https://bsideskerala.in/speakers/2026/kabilan-sakthivel/',
    description: 'Conference talk at BSides Kerala 2026 on AI browser security vulnerabilities',
  },
  {
    id: 3,
    title: 'HTML Parsers, Mutation & the Road to mXSS',
    url: 'https://www.linkedin.com/posts/rootecstak_websecurity-mxss-htmlparsers-activity-7290020863049940992--oi8',
    description: 'Talk at IIT Madras on HTML parser mutation vulnerabilities and mutation-based XSS attacks',
  },
]

const HACKIE = {
  title: 'hackie',
  url: 'https://game0v3r.in/hackie',
  image: '/impact/hackie.jpg',
  description: 'A self-updating context and harness layer for bug bounty hunting. It turns the reports you have read and the hunts you have run into a sharper brief for the next one. Findings are mortal, patterns are immortal.',
}

const RCES = [
  { target: 'GitKraken', kind: 'git client' },
  { target: 'Meta Manus', kind: 'ai agent' },
  { target: 'Axis Pro camera', kind: 'ip camera' },
  { target: 'Obsidian', kind: 'notes app' },
  { target: 'Sourcetree', kind: 'git client' },
  { target: 'Trello', kind: 'work management' },
]

const TAGLINE = 'senior security researcher.'


export default function Page() {
  const [entered, setEntered] = useState(true)
  const [activeSec, setActiveSec] = useState(1)
  const [typed, setTyped] = useState('')

  const scrollerRef = useRef<HTMLDivElement>(null)

  /* ── typewriter tagline after entering ── */
  useEffect(() => {
    if (!entered) return
    let i = 0
    const t = setInterval(() => {
      i++
      setTyped(TAGLINE.slice(0, i))
      if (i >= TAGLINE.length) clearInterval(t)
    }, 42)
    return () => clearInterval(t)
  }, [entered])

  /* ── scroll-driven fade + active nav ── */
  useEffect(() => {
    if (!entered) return
    const scroller = scrollerRef.current
    if (!scroller) return

    function updateFade() {
      const vh = scroller!.clientHeight
      const center = vh * 0.45
      const range = vh * 0.55
      const items = scroller!.querySelectorAll<HTMLElement>('.fade-row')
      for (let i = 0; i < items.length; i++) {
        const el = items[i]
        const r = el.getBoundingClientRect()
        const ey = r.top + r.height / 2
        const dist = Math.abs(ey - center)
        const t = 1 - Math.min(dist / range, 1)
        const fade = 0.08 + t * 0.92
        el.style.setProperty('--fade', fade.toFixed(3))
      }
    }

    function updateActiveNav() {
      const vh = scroller!.clientHeight
      const mid = vh / 2
      let closestIdx = 1
      let closestDist = Infinity
      scroller!.querySelectorAll<HTMLElement>('.sec').forEach((sec) => {
        const r = sec.getBoundingClientRect()
        const secMid = r.top + r.height / 2
        const dist = Math.abs(secMid - mid)
        if (dist < closestDist) {
          closestDist = dist
          closestIdx = Number(sec.dataset.idx)
        }
      })
      setActiveSec(closestIdx)
    }

    let ticking = false
    function onScroll() {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          updateFade()
          updateActiveNav()
          ticking = false
        })
      }
    }

    updateFade()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [entered])

  const scrollToSec = (s: number) => {
    const sec = document.getElementById('sec' + s)
    if (sec) sec.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <PixelRain />

      {/* ═══ PORTFOLIO ═══ */}
      <div id="portfolio" className={`portfolio${entered ? ' show' : ''}`}>
        <nav className="sidenav" aria-label="section navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.s}
              type="button"
              className={`nav-link${activeSec === item.s ? ' active' : ''}`}
              onClick={() => scrollToSec(item.s)}
            >
              <span className="nav-label">{item.label}</span>
              <span className="nav-pip">{activeSec === item.s ? '■' : '□'}</span>
            </button>
          ))}
        </nav>

        <div className="scroller" ref={scrollerRef}>
          {/* 1 — profile / hero */}
          <section className="sec" id="sec1" data-idx="1">
            <div className="sec-inner sec-hero">
              <pre className="ascii-header fade-row">{`┌──────────────────────────────────┐
│  PROFILE - KABILAN SAKTHIVEL     │
└──────────────────────────────────┘`}</pre>
              <div className="profile-head fade-row">
                <img src="/profile.jpeg" alt="Kabilan Sakthivel avatar" className="profile-av" />
                <div>
                  <div className="profile-name-wrapper">
                    <h1 className="profile-name">KABILAN SAKTHIVEL</h1>
                    <span className="profile-badge">game0v3r</span>
                  </div>
                  <p className="profile-tagline" aria-label={TAGLINE}>
                    {typed}
                    <span className="blink-cursor">_</span>
                  </p>
                  <p className="profile-status">
                    <span className="status-dot" />
                    Open to Opportunities
                  </p>
                </div>
              </div>
              <p className="hero-bio fade-row text-pretty">
                Senior security researcher with 8+ years experience in information security and 4+ years of work experience spanning red teaming, vulnerability research, and enterprise security operations. Focused on building secure-by-design product architecture and vulnerability management programs. Deep expertise in browser security, AI application security, and client-side attack surfaces.
              </p>
              <div className="hero-ctas fade-row">
                <button type="button" className="hero-btn hero-btn-primary" onClick={() => scrollToSec(5)}>
                  [ view work ]
                </button>
                <a href="https://blog.game0v3r.in" target="_blank" rel="noopener noreferrer" className="hero-btn">
                  [ blog ]
                </a>
                <button type="button" className="hero-btn" onClick={() => scrollToSec(8)}>
                  [ contact me ]
                </button>
              </div>
              <pre className="ascii-footer fade-row">
                ════════════════════════════════════
              </pre>
            </div>
          </section>

          {/* 2 — rce */}
          <section className="sec" id="sec2" data-idx="2">
            <div className="sec-inner">
              <pre className="ascii-header fade-row">{`┌──────────────────────────────────┐
│  RCE  //  remote code execution  │
└──────────────────────────────────┘`}</pre>
              <div className="rce-grid">
                {RCES.map((r) => (
                  <div key={r.target} className="rce-card fade-row">
                    <div className="win-bar">
                      <span>{r.target.toLowerCase().replace(/ /g, '_')}.exe</span>
                      <span className="win-btns" aria-hidden="true">_ □ ×</span>
                    </div>
                    <div className="rce-body">
                      <span className="rce-tag">&gt; remote code execution</span>
                      <span className="rce-target">{r.target}</span>
                      <span className="rce-kind">{r.kind}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3 — hackie */}
          <section className="sec" id="sec3" data-idx="3">
            <div className="sec-inner">
              <pre className="ascii-header fade-row">{`┌──────────────────────────────────┐
│  HACKIE  //  project             │
└──────────────────────────────────┘`}</pre>
              <a href={HACKIE.url} target="_blank" rel="noopener noreferrer" className="hackie-win fade-row">
                <div className="win-bar">
                  <span>hackie.exe  —  field manual</span>
                  <span className="win-btns" aria-hidden="true">_ □ ×</span>
                </div>
                <div className="hackie-body">
                  <img src={HACKIE.image} alt="hackie" className="hackie-img" loading="lazy" />
                  <div className="hackie-text">
                    <h3 className="hackie-title">{HACKIE.title}</h3>
                    <p className="impact-desc">{HACKIE.description}</p>
                    <p className="hackie-tiers">
                      <span>tier 01 · mortal — a finding</span>
                      <span>tier 02 · immortal — a pattern</span>
                    </p>
                    <span className="hackie-btn">[ open hackie ]</span>
                  </div>
                </div>
              </a>
            </div>
          </section>

          {/* 4 — impact */}
          <section className="sec" id="sec4" data-idx="4">
            <div className="sec-inner">
              <pre className="ascii-header fade-row">{`┌──────────────────────────────────┐
│  IMPACT  //  research & writing  │
└──────────────────────────────────┘`}</pre>
              <div className="impact-grid impact-grid-2">
                {IMPACT_POSTS.map((post) => (
                  <a
                    key={post.id}
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="impact-card fade-row"
                  >
                    {post.image ? (
                      <div className={`impact-thumb${post.image.endsWith('.svg') ? ' impact-thumb-logo' : ''}`}>
                        <img src={post.image} alt="" loading="lazy" />
                      </div>
                    ) : (
                      <div className="impact-thumb impact-thumb-ascii" aria-hidden="true">
                        <pre>{`<span style="font-size:0">\n  ignore previous\n  instructions…\n</span>`}</pre>
                      </div>
                    )}
                    <div className="impact-card-inner">
                      <h3 className="impact-title">{post.title}</h3>
                      {post.description && (
                        <p className="impact-desc">{post.description}</p>
                      )}
                      <div className="impact-footer">
                        <span className="impact-link-text">[ read more ]</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 3 — work */}
          <section className="sec" id="sec5" data-idx="5">
            <div className="sec-inner">
              <pre className="ascii-header fade-row">{`┌──────────────────────────────────┐
│  WORK EXPERIENCE  //  timeline   │
└──────────────────────────────────┘`}</pre>
              <WorkTimeline work={WORK} />
            </div>
          </section>

          {/* 4 — research achievements */}
          <section className="sec" id="sec6" data-idx="6">
            <div className="sec-inner">
              <pre className="ascii-header fade-row">{`┌──────────────────────────────────┐
│  AWARDS  //  recognition         │
└──────────────────────────────────┘`}</pre>
              <ol className="board">
                {RESEARCH_ACHIEVEMENTS.map((a) => {
                  const m = a.title.match(/^(.*?) - (.*) \(([\d-]+)\)$/)
                  const [org, result, year] = m ? [m[1], m[2], m[3]] : [a.title, '', '']
                  const row = (
                    <>
                      <span className="board-year">{year}</span>
                      <span className="board-org">{org}</span>
                      <span className="board-dots" aria-hidden="true" />
                      <span className="board-result">{result}</span>
                    </>
                  )
                  return (
                    <li key={a.id} className="fade-row">
                      {a.url ? (
                        <a href={a.url} target="_blank" rel="noopener noreferrer">{row}</a>
                      ) : (
                        <div>{row}</div>
                      )}
                    </li>
                  )
                })}
              </ol>
            </div>
          </section>

          {/* 5 — talks */}
          <section className="sec" id="sec7" data-idx="7">
            <div className="sec-inner">
              <pre className="ascii-header fade-row">{`┌──────────────────────────────────┐
│  TALKS  //  conference & events  │
└──────────────────────────────────┘`}</pre>
              <div className="impact-grid">
                {TALKS.map((talk) => (
                  <a
                    key={talk.id}
                    href={talk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="impact-card fade-row"
                  >
                    <div className="impact-card-inner">
                      <h3 className="impact-title">{talk.title}</h3>
                      {talk.description && (
                        <p className="impact-desc">{talk.description}</p>
                      )}
                      <div className="impact-footer">
                        <span className="impact-link-text">[ view details ]</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 6 — contact */}
          <section className="sec" id="sec8" data-idx="8">
            <div className="sec-inner">
              <pre className="ascii-header fade-row">{`┌──────────────────────────────────┐
│  CONTACT ME  //  channels        │
└──────────────────────────────────┘`}</pre>
              <ContactSection />
              <pre className="ascii-footer fade-row">
                ════════════════════════════════════
              </pre>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
