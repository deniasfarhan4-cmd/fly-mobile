/**
 * FLY SETTINGS - Free Fire Mobile Tool
 * JavaScript Application
 */

// ============================================
// Weapon Data
// ============================================
const weaponsData = {
    ar: [
        { name: 'AK-47', tier: 'S', stats: { damage: 60, fireRate: 55, range: 70, accuracy: 65, mobility: 60 } },
        { name: 'M4A1', tier: 'S', stats: { damage: 55, fireRate: 65, range: 75, accuracy: 75, mobility: 70 } },
        { name: 'SCAR-L', tier: 'A', stats: { damage: 52, fireRate: 68, range: 72, accuracy: 72, mobility: 68 } },
        { name: 'Groza', tier: 'S', stats: { damage: 58, fireRate: 60, range: 75, accuracy: 70, mobility: 62 } },
        { name: 'M16A4', tier: 'A', stats: { damage: 50, fireRate: 80, range: 70, accuracy: 65, mobility: 75 } },
        { name: 'AN-94', tier: 'S', stats: { damage: 56, fireRate: 72, range: 78, accuracy: 78, mobility: 65 } }
    ],
    smg: [
        { name: 'MP40', tier: 'S', stats: { damage: 45, fireRate: 85, range: 45, accuracy: 60, mobility: 90 } },
        { name: 'Vector', tier: 'S', stats: { damage: 42, fireRate: 90, range: 40, accuracy: 65, mobility: 95 } },
        { name: 'UMG', tier: 'A', stats: { damage: 40, fireRate: 88, range: 42, accuracy: 62, mobility: 92 } },
        { name: 'P90', tier: 'A', stats: { damage: 38, fireRate: 82, range: 50, accuracy: 70, mobility: 88 } },
        { name: 'Thompson', tier: 'B', stats: { damage: 48, fireRate: 75, range: 38, accuracy: 55, mobility: 80 } }
    ],
    sniper: [
        { name: 'AWM', tier: 'S', stats: { damage: 95, fireRate: 20, range: 100, accuracy: 95, mobility: 30 } },
        { name: 'M24', tier: 'S', stats: { damage: 88, fireRate: 25, range: 95, accuracy: 90, mobility: 35 } },
        { name: 'Kar98k', tier: 'A', stats: { damage: 82, fireRate: 28, range: 90, accuracy: 85, mobility: 40 } },
        { name: 'Barrett .50', tier: 'S', stats: { damage: 92, fireRate: 18, range: 98, accuracy: 92, mobility: 25 } },
        { name: 'Mosin-Nagant', tier: 'B', stats: { damage: 78, fireRate: 30, range: 85, accuracy: 80, mobility: 45 } }
    ],
    shotgun: [
        { name: 'SPAS-12', tier: 'S', stats: { damage: 88, fireRate: 35, range: 25, accuracy: 40, mobility: 65 } },
        { name: 'S12Y', tier: 'A', stats: { damage: 82, fireRate: 40, range: 28, accuracy: 45, mobility: 70 } },
        { name: 'M1887', tier: 'A', stats: { damage: 90, fireRate: 25, range: 20, accuracy: 35, mobility: 60 } },
        { name: 'DBS', tier: 'S', stats: { damage: 85, fireRate: 45, range: 30, accuracy: 50, mobility: 75 } },
        { name: 'Sawed-Off', tier: 'B', stats: { damage: 92, fireRate: 30, range: 15, accuracy: 30, mobility: 80 } }
    ],
    pistol: [
        { name: 'Desert Eagle', tier: 'S', stats: { damage: 65, fireRate: 40, range: 60, accuracy: 75, mobility: 85 } },
        { name: 'G18', tier: 'A', stats: { damage: 45, fireRate: 85, range: 35, accuracy: 55, mobility: 95 } },
        { name: 'M1911', tier: 'A', stats: { damage: 55, fireRate: 45, range: 50, accuracy: 70, mobility: 88 } },
        { name: 'Revolver', tier: 'S', stats: { damage: 75, fireRate: 30, range: 55, accuracy: 80, mobility: 75 } },
        { name: 'P2022', tier: 'B', stats: { damage: 50, fireRate: 50, range: 45, accuracy: 65, mobility: 90 } }
    ]
};

// ============================================
// Sensitivity Presets
// ============================================
const sensitivityPresets = {
    cold: { overall: 30, reddot: 35, scope2x: 30, scope4x: 25, sniper: 20 },
    balanced: { overall: 50, reddot: 50, scope2x: 45, scope4x: 40, sniper: 30 },
    aggressive: { overall: 75, reddot: 70, scope2x: 65, scope4x: 60, sniper: 45 },
    custom: { overall: 50, reddot: 50, scope2x: 45, scope4x: 40, sniper: 30 }
};

// ============================================
// App State
// ============================================
let currentTab = 'home';
let currentWeaponCategory = 'ar';

// ============================================
// Initialization
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavigation();
    initSliders();
    initPresets();
    initWeapons();
    initMacros();
    initOptimize();
    initQuickActions();
    loadSavedData();
    animateStats();
});

// ============================================
// Particles Effect
// ============================================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        
        // Random colors
        const colors = ['#00f0ff', '#ff00aa', '#7b00ff', '#00ff88'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        
        particlesContainer.appendChild(particle);
    }
}

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.dataset.tab;
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update active tab content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
            
            currentTab = tabId;
        });
    });
}

// ============================================
// Quick Actions
// ============================================
function initQuickActions() {
    const actionCards = document.querySelectorAll('.action-card');
    const navItems = document.querySelectorAll('.nav-item');
    
    actionCards.forEach(card => {
        card.addEventListener('click', () => {
            const tabId = card.dataset.tab;
            
            // Find and click corresponding nav item
            navItems.forEach(nav => {
                if (nav.dataset.tab === tabId) {
                    nav.click();
                }
            });
        });
    });
}

// ============================================
// Sliders
// ============================================
function initSliders() {
    const sliders = [
        { id: 'overall-sens', valueId: 'overall-value', key: 'overall' },
        { id: 'reddot-sens', valueId: 'reddot-value', key: 'reddot' },
        { id: 'scope2x-sens', valueId: 'scope2x-value', key: 'scope2x' },
        { id: 'scope4x-sens', valueId: 'scope4x-value', key: 'scope4x' },
        { id: 'sniper-sens', valueId: 'sniper-value', key: 'sniper' }
    ];
    
    sliders.forEach(slider => {
        const element = document.getElementById(slider.id);
        const valueDisplay = document.getElementById(slider.valueId);
        
        if (element && valueDisplay) {
            element.addEventListener('input', (e) => {
                valueDisplay.textContent = e.target.value;
                saveSensitivity();
            });
        }
    });
    
    // Save/Copy/Load buttons
    document.getElementById('save-sens')?.addEventListener('click', saveSensitivity);
    document.getElementById('copy-sens')?.addEventListener('click', copySensitivity);
    document.getElementById('load-sens')?.addEventListener('click', loadSensitivity);
}

// ============================================
// Sensitivity Presets
// ============================================
function initPresets() {
    const presetBtns = document.querySelectorAll('.preset-btn');
    
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const preset = btn.dataset.preset;
            const settings = sensitivityPresets[preset];
            
            if (settings) {
                // Update slider values
                document.getElementById('overall-sens').value = settings.overall;
                document.getElementById('overall-value').textContent = settings.overall;
                
                document.getElementById('reddot-sens').value = settings.reddot;
                document.getElementById('reddot-value').textContent = settings.reddot;
                
                document.getElementById('scope2x-sens').value = settings.scope2x;
                document.getElementById('scope2x-value').textContent = settings.scope2x;
                
                document.getElementById('scope4x-sens').value = settings.scope4x;
                document.getElementById('scope4x-value').textContent = settings.scope4x;
                
                document.getElementById('sniper-sens').value = settings.sniper;
                document.getElementById('sniper-value').textContent = settings.sniper;
                
                // Update active state
                presetBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                saveSensitivity();
                showToast(`Preset "${preset}" applied!`);
            }
        });
    });
}

// ============================================
// Sensitivity Functions
// ============================================
function saveSensitivity() {
    const settings = {
        overall: document.getElementById('overall-sens').value,
        reddot: document.getElementById('reddot-sens').value,
        scope2x: document.getElementById('scope2x-sens').value,
        scope4x: document.getElementById('scope4x-sens').value,
        sniper: document.getElementById('sniper-sens').value
    };
    
    localStorage.setItem('fly_sensitivity', JSON.stringify(settings));
}

function copySensitivity() {
    const settings = {
        overall: document.getElementById('overall-sens').value,
        reddot: document.getElementById('reddot-sens').value,
        scope2x: document.getElementById('scope2x-sens').value,
        scope4x: document.getElementById('scope4x-sens').value,
        sniper: document.getElementById('sniper-sens').value
    };
    
    const text = `FLY SETTINGS Sensitivity:\nOverall: ${settings.overall}\nRed Dot: ${settings.reddot}\n2x Scope: ${settings.scope2x}\n4x Scope: ${settings.scope4x}\nSniper: ${settings.sniper}`;
    
    navigator.clipboard.writeText(text).then(() => {
        showToast('Sensitivity copied to clipboard!');
    }).catch(() => {
        showToast('Failed to copy!');
    });
}

function loadSensitivity() {
    const saved = localStorage.getItem('fly_sensitivity');
    
    if (saved) {
        const settings = JSON.parse(saved);
        
        document.getElementById('overall-sens').value = settings.overall;
        document.getElementById('overall-value').textContent = settings.overall;
        
        document.getElementById('reddot-sens').value = settings.reddot;
        document.getElementById('reddot-value').textContent = settings.reddot;
        
        document.getElementById('scope2x-sens').value = settings.scope2x;
        document.getElementById('scope2x-value').textContent = settings.scope2x;
        
        document.getElementById('scope4x-sens').value = settings.scope4x;
        document.getElementById('scope4x-value').textContent = settings.scope4x;
        
        document.getElementById('sniper-sens').value = settings.sniper;
        document.getElementById('sniper-value').textContent = settings.sniper;
        
        showToast('Settings loaded!');
    } else {
        showToast('No saved settings found!');
    }
}

// ============================================
// Weapons
// ============================================
function initWeapons() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentWeaponCategory = btn.dataset.category;
            renderWeapons(currentWeaponCategory);
        });
    });
    
    // Initial render
    renderWeapons('ar');
}

function renderWeapons(category) {
    const weaponsList = document.getElementById('weapons-list');
    const weapons = weaponsData[category] || [];
    
    weaponsList.innerHTML = weapons.map(weapon => `
        <div class="weapon-card">
            <div class="weapon-header">
                <span class="weapon-name">${weapon.name}</span>
                <span class="weapon-tier tier-${weapon.tier.toLowerCase()}">${weapon.tier}</span>
            </div>
            <div class="weapon-stats">
                <div class="stat-bar">
                    <div class="stat-track">
                        <div class="stat-fill" style="width: ${weapon.stats.damage}%"></div>
                    </div>
                    <span class="stat-name">DMG</span>
                </div>
                <div class="stat-bar">
                    <div class="stat-track">
                        <div class="stat-fill" style="width: ${weapon.stats.fireRate}%"></div>
                    </div>
                    <span class="stat-name">RPM</span>
                </div>
                <div class="stat-bar">
                    <div class="stat-track">
                        <div class="stat-fill" style="width: ${weapon.stats.range}%"></div>
                    </div>
                    <span class="stat-name">RNG</span>
                </div>
                <div class="stat-bar">
                    <div class="stat-track">
                        <div class="stat-fill" style="width: ${weapon.stats.accuracy}%"></div>
                    </div>
                    <span class="stat-name">ACC</span>
                </div>
                <div class="stat-bar">
                    <div class="stat-track">
                        <div class="stat-fill" style="width: ${weapon.stats.mobility}%"></div>
                    </div>
                    <span class="stat-name">MOB</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// Macros
// ============================================
function initMacros() {
    // Toggle switches
    const toggles = ['macro-onetap', 'macro-headshot', 'macro-recoil', 'macro-speed'];
    
    toggles.forEach(id => {
        const checkbox = document.getElementById(id);
        if (checkbox) {
            checkbox.addEventListener('change', () => {
                const settingKey = id.replace('macro-', 'macro_');
                localStorage.setItem(`fly_${settingKey}`, checkbox.checked);
                
                if (checkbox.checked) {
                    showToast(`${id.replace('macro-', '').toUpperCase()} enabled!`);
                }
            });
        }
    });
    
    // Macro library buttons
    const macroUseBtns = document.querySelectorAll('.macro-use-btn');
    macroUseBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const macroName = btn.parentElement.querySelector('.macro-name').textContent;
            showToast(`Macro "${macroName}" applied!`);
            
            // Load macro text
            const macroInput = document.getElementById('custom-macro-input');
            if (macroInput) {
                macroInput.value = `// ${macroName} Macro\n// Auto-generated by FLY SETTINGS\n// Apply in game`;
            }
        });
    });
    
    // Save custom macro
    document.getElementById('save-macro')?.addEventListener('click', () => {
        const macroText = document.getElementById('custom-macro-input').value;
        if (macroText.trim()) {
            localStorage.setItem('fly_custom_macro', macroText);
            showToast('Custom macro saved!');
        } else {
            showToast('Please enter a macro first!');
        }
    });
    
    // Clear macro
    document.getElementById('clear-macro')?.addEventListener('click', () => {
        document.getElementById('custom-macro-input').value = '';
        showToast('Macro cleared!');
    });
}

// ============================================
// Optimize Tab
// ============================================
function initOptimize() {
    // Device info
    detectDevice();
    
    // Graphics settings
    const graphicsSettings = ['graphics-quality', 'frame-rate', 'anti-aliasing'];
    
    graphicsSettings.forEach(id => {
        const select = document.getElementById(id);
        if (select) {
            select.addEventListener('change', () => {
                const key = id.replace(/-/g, '_');
                localStorage.setItem(`fly_${key}`, select.value);
            });
        }
    });
    
    // Optimize toggles
    const optToggles = ['opt-booster', 'opt-battery', 'opt-antilag'];
    
    optToggles.forEach(id => {
        const checkbox = document.getElementById(id);
        if (checkbox) {
            checkbox.addEventListener('change', () => {
                const key = id.replace(/-/g, '_');
                localStorage.setItem(`fly_${key}`, checkbox.checked);
            });
        }
    });
    
    // Apply button
    document.getElementById('apply-optimize')?.addEventListener('click', () => {
        showToast('Settings applied! Enjoy the game!');
    });
}

function detectDevice() {
    // Device Model
    const deviceModel = document.getElementById('device-model');
    if (deviceModel) {
        const ua = navigator.userAgent;
        if (ua.includes('Samsung')) {
            deviceModel.textContent = 'Samsung Galaxy';
        } else if (ua.includes('Xiaomi') || ua.includes('Redmi')) {
            deviceModel.textContent = 'Xiaomi/Redmi';
        } else if (ua.includes('OPPO')) {
            deviceModel.textContent = 'OPPO';
        } else if (ua.includes('Vivo')) {
            deviceModel.textContent = 'Vivo';
        } else if (ua.includes('iPhone')) {
            deviceModel.textContent = 'iPhone';
        } else {
            deviceModel.textContent = 'Android Device';
        }
    }
    
    // OS Version
    const deviceOS = document.getElementById('device-os');
    if (deviceOS) {
        const ua = navigator.userAgent;
        if (ua.includes('Android')) {
            const match = ua.match(/Android (\d+\.?\d*)/);
            deviceOS.textContent = match ? `Android ${match[1]}` : 'Android';
        } else if (ua.includes('iOS')) {
            const match = ua.match(/OS (\d+)/);
            deviceOS.textContent = match ? `iOS ${match[1]}` : 'iOS';
        } else {
            deviceOS.textContent = 'Unknown OS';
        }
    }
    
    // RAM (approximate)
    const deviceRAM = document.getElementById('device-ram');
    if (deviceRAM) {
        // Use memory API if available (Chrome only)
        if (navigator.deviceMemory) {
            deviceRAM.textContent = `${navigator.deviceMemory} GB`;
        } else {
            deviceRAM.textContent = '4-8 GB (est.)';
        }
    }
}

// ============================================
// Load Saved Data
// ============================================
function loadSavedData() {
    // Load sensitivity
    const savedSens = localStorage.getItem('fly_sensitivity');
    if (savedSens) {
        loadSensitivity();
    }
    
    // Load macros
    const customMacro = localStorage.getItem('fly_custom_macro');
    if (customMacro) {
        document.getElementById('custom-macro-input').value = customMacro;
    }
    
    // Load macro toggles
    ['macro-onetap', 'macro-headshot', 'macro-recoil', 'macro-speed'].forEach(id => {
        const key = id.replace('macro-', 'macro_');
        const saved = localStorage.getItem(`fly_${key}`);
        if (saved === 'true') {
            document.getElementById(id).checked = true;
        }
    });
    
    // Load optimize toggles
    ['opt-booster', 'opt-battery', 'opt-antilag'].forEach(id => {
        const key = id.replace(/-/g, '_');
        const saved = localStorage.getItem(`fly_${key}`);
        if (saved === 'true') {
            document.getElementById(id).checked = true;
        }
    });
    
    // Load graphics settings
    ['graphics-quality', 'frame-rate', 'anti-aliasing'].forEach(id => {
        const key = id.replace(/-/g, '_');
        const saved = localStorage.getItem(`fly_${key}`);
        if (saved) {
            document.getElementById(id).value = saved;
        }
    });
    
    // Load days active
    const installDate = localStorage.getItem('fly_install_date');
    if (!installDate) {
        localStorage.setItem('fly_install_date', Date.now());
    }
}

// ============================================
// Toast Notification
// ============================================
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }
}

// ============================================
// Stats Animation
// ============================================
function animateStats() {
    const statDays = document.getElementById('stat-days');
    if (statDays) {
        const installDate = localStorage.getItem('fly_install_date');
        if (installDate) {
            const days = Math.floor((Date.now() - parseInt(installDate)) / (1000 * 60 * 60 * 24));
            statDays.textContent = days || 0;
        }
    }
}

// ============================================
// Service Worker Registration (PWA)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {
            // Service worker not available, app still works
        });
    });
}

