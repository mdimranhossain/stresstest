// ============= SYSTEM INFO =============
class SystemInfo {
    static init() {
        this.collectHardwareInfo();
        this.collectDisplayInfo();
        this.collectNetworkInfo();
        this.collectBrowserInfo();
        this.attachTabListeners();
        this.setupDynamicUpdates();
    }

    static collectHardwareInfo() {
        // CPU Cores
        const cores = navigator.hardwareConcurrency || 'Unknown';
        document.getElementById('cpuCores').textContent = cores;

        // CPU Model (from user agent)
        const cpuModel = this.extractCPUModel();
        document.getElementById('cpuModel').textContent = cpuModel;

        // Device Memory
        let memoryInfo = 'Unknown (Not exposed)';
        if (navigator.deviceMemory) {
            memoryInfo = `${navigator.deviceMemory} GB (Reported)`;
        }
        document.getElementById('memory').textContent = memoryInfo;
        document.getElementById('deviceMemory').textContent = memoryInfo;

        // Device Type
        const deviceType = this.detectDeviceType();
        document.getElementById('deviceType').textContent = deviceType;

        // Battery Status
        this.getBatteryStatus();
    }

    static collectDisplayInfo() {
        // Screen Resolution
        const screenResolution = `${window.screen.width}x${window.screen.height}`;
        document.getElementById('screenResolution').textContent = screenResolution;

        // Viewport Size
        const viewportSize = `${window.innerWidth}x${window.innerHeight}`;
        document.getElementById('viewportSize').textContent = viewportSize;

        // Pixel Density (DPI)
        const dpi = window.devicePixelRatio;
        const displayDpi = `${(dpi * 96).toFixed(0)} DPI (${dpi.toFixed(2)}x)`;
        document.getElementById('pixelDensity').textContent = displayDpi;

        // Display Colors
        const colorDepth = window.screen.colorDepth;
        const displayColors = `${colorDepth}-bit (${Math.pow(2, colorDepth).toLocaleString()} colors)`;
        document.getElementById('displayColors').textContent = displayColors;

        // Touch Support
        const touchSupport = this.checkTouchSupport() ? 'Yes' : 'No';
        document.getElementById('touchSupport').textContent = touchSupport;

        // Orientation
        const orientation = screen.orientation?.type || 'Unknown';
        document.getElementById('orientation').textContent = orientation;
    }

    static collectNetworkInfo() {
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

        if (connection) {
            // Connection Type
            const connectionType = connection.type || 'Unknown';
            document.getElementById('connectionType').textContent = connectionType;

            // Effective Type
            const effectiveType = connection.effectiveType || 'Unknown';
            document.getElementById('effectiveType').textContent = effectiveType;

            // Downlink Speed
            const downlink = connection.downlink || 'Unknown';
            const downlinkSpeed = downlink !== 'Unknown' ? `${downlink} Mbps` : 'Unknown';
            document.getElementById('downlinkSpeed').textContent = downlinkSpeed;

            // RTT (Round Trip Time)
            const rtt = connection.rtt || 'Unknown';
            const rttValue = rtt !== 'Unknown' ? `${rtt} ms` : 'Unknown';
            document.getElementById('rtt').textContent = rttValue;

            // Save Data preference
            const saveData = connection.saveData ? 'Yes' : 'No';
            document.getElementById('saveData').textContent = saveData;
        } else {
            document.getElementById('connectionType').textContent = 'Unknown';
            document.getElementById('effectiveType').textContent = 'Unknown';
            document.getElementById('downlinkSpeed').textContent = 'Unknown';
            document.getElementById('rtt').textContent = 'Unknown';
            document.getElementById('saveData').textContent = 'Unknown';
        }

        // Online Status
        const onlineStatus = navigator.onLine ? 'Online ✓' : 'Offline ✗';
        document.getElementById('onlineStatus').textContent = onlineStatus;
    }

    static collectBrowserInfo() {
        // Browser Name and Version
        const browserInfo = this.detectBrowserInfo();
        document.getElementById('browserName').textContent = browserInfo.name;
        document.getElementById('browserVersion').textContent = browserInfo.version || 'Unknown';

        // OS
        const os = this.detectOS();
        document.getElementById('os').textContent = os;

        // WebGL Support and Version
        const webglInfo = this.checkWebGLSupport();
        document.getElementById('webglSupport').textContent = webglInfo.supported ? 'Yes' : 'No';
        document.getElementById('webglVersion').textContent = webglInfo.version;

        // Local Storage
        const localStorage = this.checkLocalStorage();
        document.getElementById('localStorage').textContent = localStorage;
    }

    static extractCPUModel() {
        const ua = navigator.userAgent;
        
        // Check for specific CPU architectures
        if (ua.includes('x86_64') || ua.includes('x64')) return 'x86-64 (64-bit)';
        if (ua.includes('x86') || ua.includes('i386')) return 'x86 (32-bit)';
        if (ua.includes('aarch64') || ua.includes('arm64')) return 'ARM64 (Apple Silicon)';
        if (ua.includes('armv7') || ua.includes('armv8')) return 'ARM (Mobile Processor)';
        if (ua.includes('ppc64')) return 'PowerPC 64-bit';
        
        // Check for specific brands
        if (ua.includes('Intel')) return 'Intel Processor';
        if (ua.includes('Apple')) return 'Apple Silicon (M-series)';
        if (ua.includes('AMD')) return 'AMD Processor';
        
        // For Windows, try to get from platform
        if (navigator.platform) {
            if (navigator.platform.includes('Win32')) return 'x86-64 (Windows 32-bit) ';
            if (navigator.platform.includes('Win64')) return 'x86-64 (Windows 64-bit)';
            if (navigator.platform.includes('Mac')) return 'Apple/Intel (macOS)';
            if (navigator.platform.includes('Linux')) return 'Linux/Unix Processor';
        }
        
        return 'Unknown (Not exposed by browser)';
    }

    static detectDeviceType() {
        const ua = navigator.userAgent;
        
        if (/mobile|android|iphone|ipad|phone/i.test(ua)) {
            if (/ipad/i.test(ua)) return 'Tablet (iPad)';
            if (/tablet/i.test(ua)) return 'Tablet';
            return 'Mobile Phone';
        }
        return 'Desktop/Laptop';
    }

    static getBatteryStatus() {
        const batteryElement = document.getElementById('batteryStatus');
        
        // Try Battery Status API (newer)
        if (navigator.getBattery && typeof navigator.getBattery === 'function') {
            navigator.getBattery().then(battery => {
                const updateBattery = () => {
                    const charging = battery.charging ? '🔌 Charging' : '🔋 Discharging';
                    const level = (battery.level * 100).toFixed(0);
                    batteryElement.textContent = `${level}% ${charging}`;
                };
                updateBattery();
                battery.addEventListener('levelchange', updateBattery);
                battery.addEventListener('chargingchange', updateBattery);
            }).catch(() => {
                batteryElement.textContent = 'Not available (API access denied)';
            });
            return;
        }
        
        // Try deprecated Battery API
        if (navigator.battery) {
            const updateBattery = () => {
                const charging = navigator.battery.charging ? '🔌 Charging' : '🔋 Discharging';
                const level = (navigator.battery.level * 100).toFixed(0);
                batteryElement.textContent = `${level}% ${charging}`;
            };
            updateBattery();
            navigator.battery.addEventListener('levelchange', updateBattery);
            navigator.battery.addEventListener('chargingchange', updateBattery);
            return;
        }
        
        // Check if running on laptop (can provide hint)
        const deviceType = this.detectDeviceType();
        if (deviceType.includes('Mobile') || deviceType.includes('Tablet')) {
            batteryElement.textContent = 'Not available (Browser limitation)';
        } else {
            batteryElement.textContent = 'Not available (Desktop - use system info)';
        }
    }

    static checkTouchSupport() {
        return (('ontouchstart' in window) ||
                (navigator.maxTouchPoints > 0) ||
                (navigator.msMaxTouchPoints > 0));
    }

    static detectBrowserInfo() {
        const ua = navigator.userAgent;
        let browserName = 'Unknown';
        let version = 'Unknown';

        if (ua.indexOf('Edg') > -1) {
            browserName = 'Edge';
            const match = ua.match(/Edg[e]*\/(\d+)/);
            version = match ? match[1] : 'Unknown';
        } else if (ua.indexOf('Chrome') > -1 && ua.indexOf('Chromium') === -1) {
            browserName = 'Chrome';
            const match = ua.match(/Chrome\/(\d+)/);
            version = match ? match[1] : 'Unknown';
        } else if (ua.indexOf('Safari') > -1) {
            browserName = 'Safari';
            const match = ua.match(/Version\/(\d+)/);
            version = match ? match[1] : 'Unknown';
        } else if (ua.indexOf('Firefox') > -1) {
            browserName = 'Firefox';
            const match = ua.match(/Firefox\/(\d+)/);
            version = match ? match[1] : 'Unknown';
        } else if (ua.indexOf('Opera') > -1 || ua.indexOf('OPR') > -1) {
            browserName = 'Opera';
            const match = ua.match(/Opera\/(\d+)|OPR\/(\d+)/);
            version = match ? (match[1] || match[2]) : 'Unknown';
        }

        return { name: browserName, version: version };
    }

    static detectOS() {
        const ua = navigator.userAgent;
        
        if (ua.indexOf('Win') > -1) return 'Windows';
        if (ua.indexOf('Mac') > -1) return 'macOS';
        if (ua.indexOf('X11') > -1 && ua.indexOf('Linux') > -1) return 'Linux';
        if (ua.indexOf('Linux') > -1 && ua.indexOf('Android') === -1) return 'Linux';
        if (ua.indexOf('Android') > -1) return 'Android';
        if (ua.indexOf('like Mac') > -1) return 'iOS';
        
        return 'Unknown';
    }

    static checkWebGLSupport() {
        try {
            const canvas = document.createElement('canvas');
            
            // Check WebGL 2.0
            let gl = canvas.getContext('webgl2');
            if (gl) {
                const version = '2.0';
                return { supported: true, version };
            }
            
            // Check WebGL 1.0
            gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            if (gl) {
                const version = '1.0';
                return { supported: true, version };
            }
            
            return { supported: false, version: 'Not supported' };
        } catch (e) {
            return { supported: false, version: 'Not supported' };
        }
    }

    static checkLocalStorage() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return 'Available';
        } catch (e) {
            return 'Disabled/Full';
        }
    }

    static attachTabListeners() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                
                // Remove active class from all buttons and contents
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.info-tab-content').forEach(c => c.classList.remove('active'));
                
                // Add active class to clicked button and corresponding content
                e.target.classList.add('active');
                document.getElementById(tabName).classList.add('active');
            });
        });
    }

    static setupDynamicUpdates() {
        // Update online status
        window.addEventListener('online', () => {
            document.getElementById('onlineStatus').textContent = 'Online ✓';
        });
        window.addEventListener('offline', () => {
            document.getElementById('onlineStatus').textContent = 'Offline ✗';
        });

        // Update viewport on resize
        window.addEventListener('resize', () => {
            const viewportSize = `${window.innerWidth}x${window.innerHeight}`;
            document.getElementById('viewportSize').textContent = viewportSize;
        });

        // Update orientation on change
        screen.orientation?.addEventListener('change', () => {
            const orientation = screen.orientation.type;
            document.getElementById('orientation').textContent = orientation;
        });
    }
}

// ============= STRESS TEST ENGINE =============
class StressTestEngine {
    constructor() {
        this.isRunning = false;
        this.selectedTest = 'cpu';
        this.duration = 60;
        this.intensity = 'normal';
        this.startTime = 0;
        this.results = {
            cpuTime: 0,
            peakMemory: 0,
            opsCount: 0,
            gpuFrames: 0
        };
        this.memoryUsed = [];
        this.gpuAnimationId = null;
        this.testWorkers = [];
    }

    getIntensityMultiplier() {
        switch (this.intensity) {
            case 'light': return 0.5;
            case 'normal': return 1.0;
            case 'heavy': return 2.0;
            default: return 1.0;
        }
    }

    async start(testType = 'cpu', duration = 60, intensity = 'normal') {
        if (this.isRunning) return;

        this.isRunning = true;
        this.selectedTest = testType;
        this.duration = duration;
        this.intensity = intensity;
        this.startTime = performance.now();
        this.results = { cpuTime: 0, peakMemory: 0, opsCount: 0, gpuFrames: 0 };
        this.memoryUsed = [];

        this.updateUI('running');

        try {
            switch (testType) {
                case 'cpu':
                    await this.runCPUTest();
                    break;
                case 'memory':
                    await this.runMemoryTest();
                    break;
                case 'gpu':
                    await this.runGPUTest();
                    break;
                case 'disk':
                    await this.runDiskTest();
                    break;
                case 'all':
                    await this.runAllTests();
                    break;
            }
        } catch (error) {
            console.error('Test error:', error);
            this.updateUI('error', error.message);
        }

        this.isRunning = false;
        this.updateUI('completed');
    }

    stop() {
        this.isRunning = false;
        if (this.gpuAnimationId) {
            cancelAnimationFrame(this.gpuAnimationId);
        }
        this.updateUI('stopped');
    }

    // CPU Stress Test
    async runCPUTest() {
        const multiplier = this.getIntensityMultiplier();
        const iterations = Math.floor(1000000 * multiplier);
        let completed = 0;
        let opsPerSecond = 0;

        const testLoop = () => {
            if (!this.isRunning || this.getElapsedTime() > this.duration) {
                return false;
            }

            const cycleStart = performance.now();
            let result = 0;

            for (let i = 0; i < iterations; i++) {
                result += Math.sqrt(Math.random() * 10000);
                result = Math.sin(result) * Math.cos(result);
                this.results.opsCount++;
            }

            const cycleTime = performance.now() - cycleStart;
            this.results.cpuTime += cycleTime;
            opsPerSecond = (iterations / cycleTime) * 1000;

            this.updateMetrics({
                cpu: Math.min(100, (cycleTime / 16.67) * 100),
                ops: opsPerSecond,
                result: result
            });

            return true;
        };

        return new Promise((resolve) => {
            const runCycle = () => {
                if (testLoop()) {
                    setTimeout(runCycle, 0);
                } else {
                    resolve();
                }
            };
            runCycle();
        });
    }

    // Memory Stress Test
    async runMemoryTest() {
        const multiplier = this.getIntensityMultiplier();
        const chunkSize = Math.floor(1000000 * multiplier);
        const arrays = [];

        const testLoop = () => {
            if (!this.isRunning || this.getElapsedTime() > this.duration) {
                // Clean up
                arrays.length = 0;
                return false;
            }

            try {
                const newArray = new Array(chunkSize).fill(Math.random());
                arrays.push(newArray);

                const memoryUsed = arrays.length * chunkSize * 8 / (1024 * 1024); // MB
                this.memoryUsed.push(memoryUsed);
                this.results.peakMemory = Math.max(this.results.peakMemory, memoryUsed);

                this.updateMetrics({
                    memory: memoryUsed,
                    arrays: arrays.length
                });

                return true;
            } catch (error) {
                return false;
            }
        };

        return new Promise((resolve) => {
            const runCycle = () => {
                if (testLoop()) {
                    setTimeout(runCycle, 100);
                } else {
                    resolve();
                }
            };
            runCycle();
        });
    }

    // GPU Stress Test
    async runGPUTest() {
        const canvas = document.getElementById('gpuCanvas');
        document.getElementById('gpuPanel').style.display = 'block';

        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const multiplier = this.getIntensityMultiplier();

        return new Promise((resolve) => {
            const renderFrame = () => {
                if (!this.isRunning || this.getElapsedTime() > this.duration) {
                    resolve();
                    return;
                }

                // Clear canvas
                ctx.fillStyle = '#000000';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Draw many shapes for GPU stress
                const shapeCount = Math.floor(100 * multiplier);
                for (let i = 0; i < shapeCount; i++) {
                    const x = Math.random() * canvas.width;
                    const y = Math.random() * canvas.height;
                    const size = Math.random() * 50;

                    // Random gradient
                    const gradient = ctx.createLinearGradient(x, y, x + size, y + size);
                    gradient.addColorStop(0, `hsl(${Math.random() * 360}, 100%, 50%)`);
                    gradient.addColorStop(1, `hsl(${Math.random() * 360}, 100%, 50%)`);

                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(x, y, size, 0, Math.PI * 2);
                    ctx.fill();

                    // Add some complexity with text
                    ctx.fillStyle = 'white';
                    ctx.font = '12px Arial';
                    ctx.fillText(`${Math.random().toFixed(2)}`, x, y);
                }

                this.results.gpuFrames++;
                const fps = (this.results.gpuFrames / this.getElapsedTime() * 1000).toFixed(1);

                this.updateMetrics({
                    gpu: Math.min(100, (this.results.gpuFrames / 60) * 100),
                    fps: fps
                });

                this.gpuAnimationId = requestAnimationFrame(renderFrame);
            };

            this.gpuAnimationId = requestAnimationFrame(renderFrame);
        });
    }

    // Disk I/O Simulation Test
    async runDiskTest() {
        const multiplier = this.getIntensityMultiplier();
        let totalData = 0;

        return new Promise((resolve) => {
            const testLoop = () => {
                if (!this.isRunning || this.getElapsedTime() > this.duration) {
                    resolve();
                    return;
                }

                try {
                    // Simulate disk I/O with Blob creation
                    const data = new Array(Math.floor(100000 * multiplier)).fill(Math.random());
                    const blob = new Blob([JSON.stringify(data)]);
                    totalData += blob.size / (1024 * 1024); // MB

                    this.updateMetrics({
                        disk: Math.min(100, (totalData / 100) * 100),
                        diskData: totalData
                    });

                    setTimeout(testLoop, 50);
                } catch (error) {
                    resolve();
                }
            };

            testLoop();
        });
    }

    // Run all tests sequentially
    async runAllTests() {
        const tests = ['cpu', 'memory', 'gpu', 'disk'];
        const perTestDuration = Math.floor(this.duration / tests.length);

        for (const test of tests) {
            if (!this.isRunning) break;
            this.duration = perTestDuration;
            await this[`run${test.charAt(0).toUpperCase() + test.slice(1)}Test`]();
        }
    }

    getElapsedTime() {
        return (performance.now() - this.startTime) / 1000;
    }

    updateMetrics(data) {
        if (data.cpu !== undefined) {
            document.getElementById('cpuBar').style.width = data.cpu + '%';
            document.getElementById('cpuValue').textContent = data.cpu.toFixed(1) + '%';
        }
        if (data.memory !== undefined) {
            document.getElementById('memBar').style.width = Math.min(100, (data.memory / 500) * 100) + '%';
            document.getElementById('memValue').textContent = data.memory.toFixed(2) + ' MB';
        }
        if (data.gpu !== undefined) {
            document.getElementById('gpuBar').style.width = data.gpu + '%';
            document.getElementById('gpuValue').textContent = data.fps || data.gpu.toFixed(1) + '%';
        }
        if (data.disk !== undefined) {
            document.getElementById('diskBar').style.width = data.disk + '%';
            document.getElementById('diskValue').textContent = data.diskData?.toFixed(2) + ' MB' || data.disk.toFixed(1) + '%';
        }
    }

    updateUI(status, message = '') {
        const statusElement = document.getElementById('testStatus');
        const resultsElement = document.getElementById('resultsText');

        switch (status) {
            case 'running':
                statusElement.textContent = 'Running...';
                statusElement.className = 'stat-value status-running';
                break;
            case 'completed':
                statusElement.textContent = 'Completed ✓';
                statusElement.className = 'stat-value status-completed';
                this.displayResults();
                break;
            case 'stopped':
                statusElement.textContent = 'Stopped';
                statusElement.className = 'stat-value';
                break;
            case 'error':
                statusElement.textContent = 'Error';
                statusElement.className = 'stat-value status-error';
                resultsElement.innerHTML = `<p class="status-error">Error: ${message}</p>`;
                break;
        }
    }

    displayResults() {
        const elapsed = this.getElapsedTime();
        const resultsHTML = `
            <p><strong>Test Type:</strong> ${this.selectedTest.toUpperCase()}</p>
            <p><strong>Duration:</strong> ${elapsed.toFixed(2)} seconds</p>
            <p><strong>Intensity:</strong> ${this.intensity}</p>
            ${this.results.cpuTime > 0 ? `<p><strong>CPU Time:</strong> ${this.results.cpuTime.toFixed(2)} ms</p>` : ''}
            ${this.results.opsCount > 0 ? `<p><strong>Operations:</strong> ${this.results.opsCount.toLocaleString()}</p>` : ''}
            ${this.results.peakMemory > 0 ? `<p><strong>Peak Memory:</strong> ${this.results.peakMemory.toFixed(2)} MB</p>` : ''}
            ${this.results.gpuFrames > 0 ? `<p><strong>GPU Frames:</strong> ${this.results.gpuFrames}</p>` : ''}
        `;

        document.getElementById('resultsText').innerHTML = resultsHTML;
        document.getElementById('totalCpuTime').textContent = this.results.cpuTime.toFixed(2) + 's';
        document.getElementById('peakMemory').textContent = this.results.peakMemory.toFixed(2) + ' MB';
    }

    reset() {
        this.isRunning = false;
        this.results = { cpuTime: 0, peakMemory: 0, opsCount: 0, gpuFrames: 0 };
        this.memoryUsed = [];

        // Reset UI
        document.getElementById('cpuBar').style.width = '0%';
        document.getElementById('cpuValue').textContent = '0%';
        document.getElementById('memBar').style.width = '0%';
        document.getElementById('memValue').textContent = '0 MB';
        document.getElementById('gpuBar').style.width = '0%';
        document.getElementById('gpuValue').textContent = '0%';
        document.getElementById('diskBar').style.width = '0%';
        document.getElementById('diskValue').textContent = '0 MB';
        document.getElementById('testStatus').textContent = 'Ready';
        document.getElementById('resultsText').innerHTML = '<p>No test results yet. Select a test and click "Start Test".</p>';
        document.getElementById('totalCpuTime').textContent = '0.00s';
        document.getElementById('peakMemory').textContent = '0 MB';
        document.getElementById('gpuPanel').style.display = 'none';
    }
}

// ============= UI CONTROLLER =============
class UIController {
    constructor() {
        this.engine = new StressTestEngine();
        this.selectedTest = 'cpu';
        this.init();
    }

    init() {
        SystemInfo.init();
        this.attachEventListeners();
    }

    attachEventListeners() {
        // Test selection
        document.querySelectorAll('.test-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.test-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.selectedTest = btn.dataset.test;
            });
        });

        // Control buttons
        document.getElementById('startBtn').addEventListener('click', () => this.startTest());
        document.getElementById('stopBtn').addEventListener('click', () => this.stopTest());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetTest());
    }

    startTest() {
        const duration = parseInt(document.getElementById('duration').value);
        const intensity = document.getElementById('intensity').value;

        if (duration < 10 || duration > 600) {
            alert('Duration must be between 10 and 600 seconds');
            return;
        }

        document.getElementById('startBtn').disabled = true;
        document.getElementById('stopBtn').disabled = false;

        this.engine.start(this.selectedTest, duration, intensity).then(() => {
            document.getElementById('startBtn').disabled = false;
            document.getElementById('stopBtn').disabled = true;
        });
    }

    stopTest() {
        this.engine.stop();
        document.getElementById('startBtn').disabled = false;
        document.getElementById('stopBtn').disabled = true;
    }

    resetTest() {
        this.engine.reset();
        document.querySelectorAll('.test-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('[data-test="cpu"]').classList.add('active');
        this.selectedTest = 'cpu';
    }
}

// ============= INITIALIZATION =============
document.addEventListener('DOMContentLoaded', () => {
    new UIController();
    // Set default test as active
    document.querySelector('[data-test="cpu"]').classList.add('active');
});
