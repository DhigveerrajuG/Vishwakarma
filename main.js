document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initSectionReveal();
    initProjects();
    initCopyLinks();
    void loadSyncedProfile();
});

function initTheme() {
    const THEME_KEY = 'dhigveer_portfolio_theme';
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const savedTheme = localStorage.getItem(THEME_KEY);

    const applyTheme = (isDark) => {
        document.body.classList.toggle('dark-mode', isDark);
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-pressed', String(isDark));
        }
    };

    if (savedTheme === 'dark') {
        applyTheme(true);
    } else if (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        applyTheme(true);
    } else {
        applyTheme(false);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextDark = !document.body.classList.contains('dark-mode');
            applyTheme(nextDark);
            localStorage.setItem(THEME_KEY, nextDark ? 'dark' : 'light');
        });
    }
}

function initNavigation() {
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navLinksList = document.getElementById('nav-links');

    if (mobileNavToggle && navLinksList) {
        const setOpen = (isOpen) => {
            navLinksList.classList.toggle('open', isOpen);
            mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
        };

        mobileNavToggle.addEventListener('click', () => {
            setOpen(!navLinksList.classList.contains('open'));
        });

        navLinksList.querySelectorAll('.nav-link-item').forEach(link => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('click', (e) => {
            if (
                navLinksList.classList.contains('open') &&
                !navLinksList.contains(e.target) &&
                !mobileNavToggle.contains(e.target)
            ) {
                setOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinksList.classList.contains('open')) {
                setOpen(false);
                mobileNavToggle.focus();
            }
        });
    }

    const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link-item[href^="#"]'));
    const sections = navLinks
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    const isMatch = link.getAttribute('href') === `#${id}`;
                    link.classList.toggle('active', isMatch);
                });
            });
        }, {
            rootMargin: '-35% 0px -55% 0px',
            threshold: 0
        });

        sections.forEach(section => observer.observe(section));
    }
}

function initSectionReveal() {
    const sections = document.querySelectorAll('.reveal-section');
    if (sections.length === 0) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
        sections.forEach(sec => sec.classList.add('is-visible'));
        return;
    }

    sections.forEach(sec => sec.classList.add('is-ready'));

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px'
    });

    sections.forEach(sec => observer.observe(sec));
}

const PROJECT_DETAILS = {
    'aqua-sentry': {
        title: 'Aqua-Sentry',
        subtitle: 'Autonomous Surface Vessel (ASV) Catamaran',
        badge: 'Robotics / ASV',
        summary: 'A WasteShark-inspired autonomous catamaran floating waste collector prototype combining passive hydrodynamic flow-through mesh capture, OpenCV webcam debris tracking with live HSV calibration, Arduino thruster control, and non-blocking ultrasonic avoidance.',
        architecture: [
            '<strong>Vision-Guided Debris Tracking:</strong> Real-time OpenCV webcam segmentation with live HSV calibration identifying floating surface waste and computing target bearing offsets.',
            '<strong>Differential Dual-Thruster Control:</strong> Arduino-based motor mixing for catamaran steering, station-keeping, and passive hydrodynamic flow-through collection sweeps.',
            '<strong>Non-Blocking Ultrasonic Avoidance:</strong> Waterproof ultrasonic sensor array triggering autonomous avoidance maneuvers around shoreline and dock obstacles.'
        ],
        tech: ['Python', 'OpenCV', 'Arduino', 'C++', 'Ultrasonic Sensors', 'Differential Thrusters'],
        github: 'https://github.com/DhigveerrajuG/Aqua-Sentry',
        schematics: {
            label: 'ASV Catamaran Control & Sensor Specifications',
            specs: [
                { key: 'Hull Configuration', value: 'Twin-hull catamaran with passive flow-through collection bay' },
                { key: 'Primary Controller', value: 'Arduino microcontroller + dual motor driver' },
                { key: 'Perception', value: 'OpenCV webcam debris tracking (live HSV) + ultrasonic array' },
                { key: 'Propulsion', value: 'Differential dual underwater thrusters' }
            ]
        }
    },
    'conveyor-sentinel': {
        title: 'Conveyor Sentinel AI',
        subtitle: 'Industrial Conveyor Belt Inspection Prototype',
        badge: 'Computer Vision',
        summary: 'Python and OpenCV computer vision prototype exploring conveyor belt surface defect detection (tears, punctures, and cracks) with YOLOv8 object detection and contour analysis.',
        architecture: [
            '<strong>Vision Prototype:</strong> Combines YOLOv8 object detection with OpenCV contour analysis to flag surface tears, punctures, and debris on conveyor belt footage.',
            '<strong>Frame Processing:</strong> Converts frames to grayscale, applies Gaussian blur and thresholding, and draws bounding overlays on detected regions.'
        ],
        tech: ['Python', 'OpenCV', 'YOLOv8'],
        github: 'https://github.com/DhigveerrajuG/Autonomous-Industrial-Conveyor-Belt-Inspection-System',
        codeSnippet: {
            language: 'python',
            filename: 'detect_conveyor_tears.py',
            code: `import cv2
import numpy as np
from ultralytics import YOLO

class ConveyorSentinelAI:
    def __init__(self, model_path="weights/yolov8n_conveyor_v2.pt"):
        self.model = YOLO(model_path)

    def process_frame(self, frame: np.ndarray):
        results = self.model.predict(source=frame, conf=0.72, verbose=False)[0]
        critical_anomaly = False
        for box in results.boxes:
            cls_id = int(box.cls[0])
            conf = float(box.conf[0])
            if cls_id in (0, 1) and conf >= 0.85:
                critical_anomaly = True
        if not critical_anomaly:
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            blurred = cv2.GaussianBlur(gray, (5, 5), 0)
            _, thresh = cv2.threshold(blurred, 45, 255, cv2.THRESH_BINARY_INV)
            contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            for cnt in contours:
                if cv2.contourArea(cnt) > 850:
                    critical_anomaly = True
        return results, critical_anomaly`
        },
        schematics: {
            label: 'Prototype Configuration',
            specs: [
                { key: 'Input Resolution', value: '640x640 frame input' },
                { key: 'Detection', value: 'YOLOv8 + OpenCV contour fallback' },
                { key: 'Target Defects', value: 'Tears, punctures, cracks, and debris' }
            ]
        }
    },
    'sih-ops': {
        title: 'SIH Operations Engine (GBlr26sIh)',
        subtitle: 'Hackathon Floor Issue-Resolution Portal',
        badge: 'Hackathon Build',
        summary: 'Issue-resolution portal and organizer coordination tool built during Smart India Hackathon at GITAM Bengaluru to track floor requests and live updates.',
        architecture: [
            '<strong>Issue Tracking:</strong> Tracks participant queries, mentor dispatches, and floor logistics during the 24-hour hackathon.',
            '<strong>Live Updates:</strong> Pushes issue status updates to organizer dashboards.'
        ],
        tech: ['Python', 'JavaScript', 'HTML / CSS'],
        github: 'https://github.com/DhigveerrajuG/GBlr26sIh'
    },
    'gitam-sih-portal': {
        title: 'GITAM Bengaluru SIH Portal',
        subtitle: 'Official Portal & 24-Hour Support Desk',
        badge: 'Web Portal',
        summary: 'Official portal, team registration, and 24-hour support desk for Smart India Hackathon at Venture Development Centre (VDC), GITAM Bengaluru.',
        architecture: [
            '<strong>Event Registration & Information:</strong> Streamlined team onboarding, problem statement references, and schedule access for SIH participants.',
            '<strong>24-Hour Support Desk:</strong> Direct coordination interface connecting competing teams with organizers and mentors during the hackathon.'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript'],
        github: 'https://github.com/DhigveerrajuG/GITAMBlrSIH'
    }
};

function initProjects() {
    initFiltersAndSearch();
    initModals();
}

function initFiltersAndSearch() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = Array.from(document.querySelectorAll('.project-card'));
    const searchInput = document.getElementById('project-search');
    const clearBtn = document.getElementById('project-search-clear');
    const countEl = document.getElementById('projects-count');
    const emptyStateEl = document.getElementById('projects-empty-state');
    const resetBtn = document.getElementById('btn-reset-filters');

    let activeCategory = 'all';
    let searchQuery = '';

    const applyFilters = () => {
        let visibleCount = 0;
        const normalizedQuery = searchQuery.trim().toLowerCase();

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category') || '';
            const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
            const text = (card.textContent || '').toLowerCase();

            const matchesCategory = activeCategory === 'all' || category === activeCategory;
            const matchesQuery = !normalizedQuery || keywords.includes(normalizedQuery) || text.includes(normalizedQuery);
            const show = matchesCategory && matchesQuery;

            card.style.display = show ? 'flex' : 'none';
            if (show) visibleCount++;
        });

        if (countEl) {
            countEl.textContent = `Showing ${visibleCount} of ${projectCards.length} projects`;
        }
        if (emptyStateEl) {
            emptyStateEl.hidden = visibleCount > 0;
        }
        if (clearBtn) {
            clearBtn.hidden = normalizedQuery.length === 0;
        }
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activeCategory = btn.getAttribute('data-filter') || 'all';
            filterBtns.forEach(b => {
                const isSelected = b === btn;
                b.classList.toggle('active', isSelected);
                b.setAttribute('aria-pressed', String(isSelected));
            });
            applyFilters();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            searchQuery = searchInput.value;
            applyFilters();
        });
    }

    if (clearBtn && searchInput) {
        clearBtn.addEventListener('click', () => {
            searchQuery = '';
            searchInput.value = '';
            applyFilters();
            searchInput.focus();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            activeCategory = 'all';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            filterBtns.forEach(b => {
                const isAll = b.getAttribute('data-filter') === 'all';
                b.classList.toggle('active', isAll);
                b.setAttribute('aria-pressed', String(isAll));
            });
            applyFilters();
        });
    }

    applyFilters();
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

let lastModalTrigger = null;

function closeProjectModal() {
    const modalBackdrop = document.getElementById('project-modal-backdrop');
    if (!modalBackdrop || !modalBackdrop.classList.contains('open')) return;

    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
        lastModalTrigger.focus();
        lastModalTrigger = null;
    }
}

function openProjectModal(projectId, triggerEl) {
    const details = PROJECT_DETAILS[projectId];
    const modalBackdrop = document.getElementById('project-modal-backdrop');
    const modalBox = document.getElementById('project-modal-box');
    const modalContentArea = document.getElementById('modal-content-area');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    if (!details || !modalContentArea || !modalBackdrop || !modalBox) return;

    lastModalTrigger = triggerEl || document.activeElement;

    modalContentArea.innerHTML = `
        <div class="modal-header">
            <span class="mono-tag">${details.badge}</span>
            <h2 class="modal-title" id="modal-title">${details.title}</h2>
            <h4 class="modal-subtitle">${details.subtitle}</h4>
        </div>
        <p class="modal-summary">${details.summary}</p>
        <div class="project-modal-tabs" role="tablist" aria-label="Project details">
            <button type="button" class="proj-tab-btn active" role="tab" aria-selected="true" aria-controls="tab-pane-arch" data-tab="arch">Architecture</button>
            ${details.codeSnippet ? '<button type="button" class="proj-tab-btn" role="tab" aria-selected="false" aria-controls="tab-pane-code" data-tab="code">Source Code</button>' : ''}
            ${details.schematics ? '<button type="button" class="proj-tab-btn" role="tab" aria-selected="false" aria-controls="tab-pane-specs" data-tab="specs">Specs &amp; Pins</button>' : ''}
        </div>
        <div class="proj-tab-pane active" id="tab-pane-arch" role="tabpanel">
            <h4 class="modal-section-heading">Key Engineering Architecture</h4>
            <ul class="modal-arch-list">
                ${details.architecture.map(item => `
                    <li>
                        <span class="modal-arch-bullet" aria-hidden="true">▸</span>
                        <div>${item}</div>
                    </li>
                `).join('')}
            </ul>
            <h4 class="modal-tech-heading">Technologies Utilized</h4>
            <div class="modal-tech-tags">
                ${details.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
        </div>
        ${details.codeSnippet ? `
        <div class="proj-tab-pane" id="tab-pane-code" role="tabpanel" hidden>
            <div class="code-snippet-header">
                <span class="code-filename">${details.codeSnippet.filename}</span>
                <button type="button" class="btn-copy-code" id="btn-copy-modal-code" title="Copy code snippet">
                    <span>Copy</span>
                </button>
            </div>
            <pre class="code-snippet-pre"><code class="language-${details.codeSnippet.language}" id="code-snippet-target">${escapeHtml(details.codeSnippet.code)}</code></pre>
        </div>
        ` : ''}
        ${details.schematics ? `
        <div class="proj-tab-pane" id="tab-pane-specs" role="tabpanel" hidden>
            <h4 class="modal-section-heading">${details.schematics.label}</h4>
            <div class="specs-table-container">
                <table class="specs-table">
                    <tbody>
                        ${details.schematics.specs.map(s => `
                            <tr>
                                <th>${s.key}</th>
                                <td>${s.value}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        ` : ''}
        <div class="modal-footer-actions">
            <a href="${details.github}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                <span>View Full GitHub Source ↗</span>
            </a>
        </div>
    `;

    const tabBtns = modalContentArea.querySelectorAll('.proj-tab-btn');
    const panes = modalContentArea.querySelectorAll('.proj-tab-pane');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            panes.forEach(p => {
                p.hidden = true;
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            const activePane = modalContentArea.querySelector(`#tab-pane-${target}`);
            if (activePane) activePane.hidden = false;
        });
    });

    const copyBtn = modalContentArea.querySelector('#btn-copy-modal-code');
    const codeTarget = modalContentArea.querySelector('#code-snippet-target');
    if (copyBtn && codeTarget) {
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(codeTarget.textContent || '');
                copyBtn.innerHTML = '<span>Copied!</span>';
            } catch {
                copyBtn.innerHTML = '<span>Copy failed</span>';
            }
            setTimeout(() => {
                copyBtn.innerHTML = '<span>Copy</span>';
            }, 2000);
        });
    }

    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (modalCloseBtn) {
        modalCloseBtn.focus();
    }
}

function initModals() {
    const modalBackdrop = document.getElementById('project-modal-backdrop');
    const modalBox = document.getElementById('project-modal-box');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    document.querySelectorAll('.btn-inspect-project').forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            if (projectId) openProjectModal(projectId, btn);
        });
    });

    if (modalCloseBtn && modalBackdrop) {
        modalCloseBtn.addEventListener('click', closeProjectModal);
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeProjectModal();
        });
        document.addEventListener('keydown', (e) => {
            if (!modalBackdrop.classList.contains('open')) return;
            if (e.key === 'Escape') {
                closeProjectModal();
                return;
            }
            if (e.key === 'Tab' && modalBox) {
                const focusables = Array.from(
                    modalBox.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
                ).filter(el => !el.closest('[hidden]'));
                if (focusables.length === 0) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }
}

function initCopyLinks() {
    const feedbackEl = document.getElementById('copy-feedback');
    const copyBtns = document.querySelectorAll('.copy-link-btn');
    if (!feedbackEl || copyBtns.length === 0) return;

    let timer = null;
    copyBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy') || '';
            if (!value) return;

            feedbackEl.hidden = false;
            feedbackEl.classList.remove('is-success', 'is-error');
            try {
                await navigator.clipboard.writeText(value);
                feedbackEl.classList.add('is-success');
                feedbackEl.textContent = `Copied to clipboard: ${value}`;
            } catch {
                feedbackEl.classList.add('is-error');
                feedbackEl.textContent = `Could not copy automatically. Link: ${value}`;
            }

            if (timer) clearTimeout(timer);
            timer = setTimeout(() => {
                feedbackEl.hidden = true;
            }, 3500);
        });
    });
}

async function loadSyncedProfile() {
    const badgeEl = document.getElementById('sync-status-badge');
    const detailEl = document.getElementById('sync-status-detail');
    const retryBtn = document.getElementById('sync-retry-btn');
    const highlightsStateEl = document.getElementById('highlights-sync-state');
    const highlightsList = document.getElementById('synced-highlights-list');

    if (retryBtn && !retryBtn.dataset.bound) {
        retryBtn.dataset.bound = 'true';
        retryBtn.addEventListener('click', () => {
            void loadSyncedProfile();
        });
    }

    if (badgeEl) {
        badgeEl.className = 'sync-badge is-loading';
        badgeEl.textContent = 'Syncing…';
    }
    if (retryBtn) retryBtn.hidden = true;

    try {
        const res = await fetch('./data/profile.json', { cache: 'no-cache' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        const syncDate = data.syncedAt
            ? new Date(data.syncedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
            : 'Recently';

        if (badgeEl) {
            badgeEl.className = 'sync-badge is-success';
            badgeEl.textContent = `Synced ${syncDate}`;
        }
        if (detailEl && data.user) {
            detailEl.textContent = `${data.user.publicRepos} public repositories on @${data.user.login}.`;
        }
        if (highlightsStateEl) {
            highlightsStateEl.textContent = `SYNCED ${syncDate.toUpperCase()}`;
        }
        if (highlightsList && Array.isArray(data.highlights) && data.highlights.length > 0) {
            highlightsList.innerHTML = data.highlights
                .map(item => `<li>${escapeHtml(item)}</li>`)
                .join('');
        }
    } catch {
        if (badgeEl) {
            badgeEl.className = 'sync-badge is-error';
            badgeEl.textContent = 'Offline / Cached';
        }
        if (detailEl) {
            detailEl.textContent = 'Could not load live sync snapshot; showing built-in portfolio data.';
        }
        if (retryBtn) retryBtn.hidden = false;
    }
}
