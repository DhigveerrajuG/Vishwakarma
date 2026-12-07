document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initProjects();
});

function initTheme() {
    const THEME_KEY = 'dhigveer_portfolio_theme';
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    } else if (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.classList.add('dark-mode');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
        });
    }
}

function initMobileNav() {
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const navLinksList = document.getElementById('nav-links');
    if (mobileNavToggle && navLinksList) {
        mobileNavToggle.addEventListener('click', () => {
            navLinksList.classList.toggle('open');
        });
        navLinksList.querySelectorAll('.nav-link-item').forEach(link => {
            link.addEventListener('click', () => {
                navLinksList.classList.remove('open');
            });
        });
    }
}

const PROJECT_DETAILS = {
    'aqua-sentry': {
        title: 'Aqua-Sentry',
        subtitle: 'Autonomous Surface Vessel (ASV) Catamaran',
        badge: 'Autonomous Marine Robotics',
        summary: 'A WasteShark-inspired autonomous catamaran floating waste collector prototype combining passive hydrodynamic flow-through mesh capture, OpenCV webcam debris tracking with live HSV calibration, Arduino thruster control, and non-blocking ultrasonic avoidance.',
        architecture: [
            '<strong>Vision-Guided Debris Tracking:</strong> Real-time OpenCV webcam segmentation with live HSV calibration identifying floating surface waste and computing target bearing offsets.',
            '<strong>Differential Dual-Thruster Control:</strong> Arduino-based closed-loop motor mixing for catamaran steering, station-keeping, and passive hydrodynamic flow-through collection sweeps.',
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
        subtitle: 'Autonomous Industrial Conveyor Belt Inspection System',
        badge: 'Computer Vision & Edge AI',
        summary: 'A production-grade vision inspection system engineered to run high-throughput surface anomaly classification on moving conveyor belts at 42+ FPS.',
        architecture: [
            '<strong>Dual-Stage Vision Pipeline:</strong> Primary lightweight YOLOv8 object detector fine-tuned on tear and puncture patterns, coupled with an OpenCV morphological contour tracker for high-speed anomaly boundaries.',
            '<strong>Real-Time Reticle HUD:</strong> Dynamic coordinate overlays marking detected cracks with bounding box confidence percentages at 42+ FPS.',
            '<strong>Safety Interlock Protocol:</strong> 5-point automated safety routine that communicates defect criticality thresholds to opto-isolated safety stop relays in <22ms.'
        ],
        tech: ['YOLOv8', 'OpenCV', 'Python', 'PyTorch', 'Edge TPU / NVIDIA Jetson'],
        github: 'https://github.com/DhigveerrajuG/Autonomous-Industrial-Conveyor-Belt-Inspection-System',
        codeSnippet: {
            language: 'python',
            filename: 'detect_conveyor_tears.py',
            code: `import cv2
import numpy as np
from ultralytics import YOLO

class ConveyorSentinelAI:
    def __init__(self, model_path="weights/yolov8n_conveyor_v2.pt", relay_pin=18):
        self.model = YOLO(model_path)
        self.relay_pin = relay_pin

    def process_frame(self, frame: np.ndarray):
        results = self.model.predict(source=frame, conf=0.72, verbose=False)[0]
        critical_anomaly = False
        for box in results.boxes:
            cls_id = int(box.cls[0])
            conf = float(box.conf[0])
            if cls_id in (0, 1) and conf >= 0.85:
                critical_anomaly = True
                self.trigger_safety_interlock(box.xyxy[0].tolist(), conf)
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
            label: 'Vision Pipeline & Relay Interlock Specifications',
            specs: [
                { key: 'Inference Resolution', value: '640x640 letterboxed input' },
                { key: 'Target Frame Rate', value: '42.4 FPS on Edge TPU (TensorRT FP16)' },
                { key: 'Classification Classes', value: 'Longitudinal Tear, Deep Puncture, Edge Fray, Foreign Object' },
                { key: 'Interlock Relay Response', value: '< 22ms active-low GPIO cutoff' }
            ]
        }
    },
    'dual-motor': {
        title: 'Dual-Motor Actuation & Kinematics',
        subtitle: 'Timer1 PWM Soft-Start & TETRIX PRIZM Sync',
        badge: 'Embedded Robotics Firmware',
        summary: 'Arduino C++ firmware utilizing Timer1 31.37 kHz phase-correct PWM and soft-start ramping to reduce inrush current spikes by 56%, alongside TETRIX PRIZM closed-loop encoder synchronization.',
        architecture: [
            '<strong>Timer1 31.37 kHz PWM Soft-Start:</strong> Register-level phase-correct PWM ramping written in C++ to eliminate belt slippage, reduce inrush current spikes by 56%, and protect mechanical gearboxes.',
            '<strong>Inrush Current Damping:</strong> Dampens spike currents through L298N, L293D, and BTS7960 H-Bridge drivers, preventing thermal shutdowns and inductive back-EMF feedback.',
            '<strong>Closed-Loop Synchronization:</strong> Emergency stop interrupt routines and TETRIX PRIZM encoder synchronization (±2 ticks) under variable mechanical loads.'
        ],
        tech: ['C++', 'Arduino', 'TETRIX PRIZM', 'PWM Timers', 'L298N / BTS7960'],
        github: 'https://github.com/DhigveerrajuG/Vishwakarma',
        schematics: {
            label: 'Electrical & Actuation Specifications',
            specs: [
                { key: 'Microcontroller', value: 'Arduino Uno / Nano / Mega (Timer1 31.37 kHz PWM)' },
                { key: 'Driver Stage', value: 'L298N, L293D & BTS7960 Motor Drivers' },
                { key: 'Inrush Reduction', value: '56% peak current reduction via soft-start ramping' },
                { key: 'Encoder Sync', value: 'TETRIX PRIZM closed-loop (±2 ticks tolerance)' }
            ]
        }
    },
    'sih-ops': {
        title: 'SIH Operations Engine (GBlr26sIh)',
        subtitle: 'Real-Time Hackathon Floor Issue-Resolution & Command Center',
        badge: 'Backend & Real-Time Systems',
        summary: 'Real-time floor issue-resolution portal and organizer command center built for Smart India Hackathon at GITAM Bengaluru.',
        architecture: [
            '<strong>FastAPI & SQLAlchemy Core:</strong> Structured REST APIs backed by SQLite persistence for tracking participant queries, mentor dispatches, and floor logistics.',
            '<strong>Server-Sent Events (SSE):</strong> Live push updates streaming issue state transitions to organizer dashboards without polling overhead.',
            '<strong>24-Hour Build Reliability:</strong> Built and operated for live hackathon floor coordination at GITAM Bengaluru VDC.'
        ],
        tech: ['FastAPI', 'SQLAlchemy', 'SQLite', 'JavaScript', 'Server-Sent Events (SSE)'],
        github: 'https://github.com/DhigveerrajuG/GBlr26sIh'
    },
    'gitam-sih-portal': {
        title: 'GITAM Bengaluru SIH Portal',
        subtitle: 'Official Portal & 24-Hour Support Desk',
        badge: 'Web Engineering',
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
    initFilters();
    initModals();
}

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter') || 'all';
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                card.style.display = (filter === 'all' || category === filter) ? 'flex' : 'none';
            });
        });
    });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function openProjectModal(projectId) {
    const details = PROJECT_DETAILS[projectId];
    const modalBackdrop = document.getElementById('project-modal-backdrop');
    const modalContentArea = document.getElementById('modal-content-area');
    if (!details || !modalContentArea || !modalBackdrop) return;

    modalContentArea.innerHTML = `
        <div style="margin-bottom: 16px;">
            <span class="project-category-badge vision" style="margin-bottom: 8px;">${details.badge}</span>
            <h2 style="font-size: 1.55rem; margin-top: 6px; margin-bottom: 4px;">${details.title}</h2>
            <h4 style="font-size: 0.92rem; color: var(--primary);">${details.subtitle}</h4>
        </div>
        <p style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 18px; line-height: 1.55;">${details.summary}</p>
        <div class="project-modal-tabs">
            <button type="button" class="proj-tab-btn active" data-tab="arch">Architecture</button>
            ${details.codeSnippet ? '<button type="button" class="proj-tab-btn" data-tab="code">Source Code</button>' : ''}
            ${details.schematics ? '<button type="button" class="proj-tab-btn" data-tab="specs">Specs &amp; Pins</button>' : ''}
        </div>
        <div class="proj-tab-pane active" id="tab-pane-arch">
            <h4 style="font-size: 1rem; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 6px;">Key Engineering Architecture</h4>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px;">
                ${details.architecture.map(item => `
                    <li style="display: flex; gap: 10px; font-size: 0.9rem; color: var(--text-secondary); line-height: 1.55;">
                        <span style="color: var(--primary); font-weight: bold;">▸</span>
                        <div>${item}</div>
                    </li>
                `).join('')}
            </ul>
            <h4 style="font-size: 0.95rem; margin-bottom: 10px;">Technologies Utilized</h4>
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 20px;">
                ${details.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
        </div>
        ${details.codeSnippet ? `
        <div class="proj-tab-pane" id="tab-pane-code" style="display: none;">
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
        <div class="proj-tab-pane" id="tab-pane-specs" style="display: none;">
            <h4 style="font-size: 0.98rem; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 6px;">${details.schematics.label}</h4>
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
        <div style="display: flex; gap: 10px; align-items: center; margin-top: 22px; padding-top: 14px; border-top: 1px solid var(--border-color);">
            <a href="${details.github}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                <span>View Full GitHub Source</span>
            </a>
        </div>
    `;

    const tabBtns = modalContentArea.querySelectorAll('.proj-tab-btn');
    const panes = modalContentArea.querySelectorAll('.proj-tab-pane');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            panes.forEach(p => { p.style.display = 'none'; });
            btn.classList.add('active');
            const activePane = modalContentArea.querySelector(`#tab-pane-${target}`);
            if (activePane) activePane.style.display = 'block';
        });
    });

    const copyBtn = modalContentArea.querySelector('#btn-copy-modal-code');
    const codeTarget = modalContentArea.querySelector('#code-snippet-target');
    if (copyBtn && codeTarget) {
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(codeTarget.textContent || '');
                copyBtn.innerHTML = '<span>Copied!</span>';
                setTimeout(() => {
                    copyBtn.innerHTML = '<span>Copy</span>';
                }, 2000);
            } catch {
                copyBtn.innerHTML = '<span>Copied!</span>';
            }
        });
    }

    modalBackdrop.classList.add('open');
}

function initModals() {
    const modalBackdrop = document.getElementById('project-modal-backdrop');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    document.querySelectorAll('.btn-inspect-project').forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            if (projectId) openProjectModal(projectId);
        });
    });

    if (modalCloseBtn && modalBackdrop) {
        modalCloseBtn.addEventListener('click', () => modalBackdrop.classList.remove('open'));
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) modalBackdrop.classList.remove('open');
        });
    }
}
