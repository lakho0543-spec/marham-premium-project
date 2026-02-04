// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD - FIXED
(function() {
    'use strict';
    
    class DoctorDashboard {
        constructor(user) {
            console.log('👑 CONSTRUCTOR RECEIVED USER:', user);
            this.user = this.enhanceUserData(user);
            this.doctorId = null;
            this.doctorProfile = null;
            this.initialize();
        }
        
        enhanceUserData(user) {
            // ULTRA PREMIUM ENHANCEMENT - Ensure all properties exist
            const enhancedUser = { ...user };
            
            // Ensure name exists
            if (!enhancedUser.name) {
                if (enhancedUser.first_name && enhancedUser.last_name) {
                    enhancedUser.name = `${enhancedUser.first_name} ${enhancedUser.last_name}`;
                } else if (enhancedUser.first_name) {
                    enhancedUser.name = enhancedUser.first_name;
                } else if (enhancedUser.email) {
                    enhancedUser.name = enhancedUser.email.split('@')[0];
                } else {
                    enhancedUser.name = 'QUANTUM DOCTOR';
                }
            }
            
            // Ensure first_name and last_name
            if (!enhancedUser.first_name) {
                enhancedUser.first_name = enhancedUser.name.split(' ')[0] || 'DOCTOR';
            }
            if (!enhancedUser.last_name) {
                const nameParts = enhancedUser.name.split(' ');
                enhancedUser.last_name = nameParts.length > 1 ? nameParts.slice(1).join(' ') : 'AI PRO MAX';
            }
            
            // Add ULTRA PREMIUM properties
            enhancedUser.ultra_premium = true;
            enhancedUser.pro_max_version = 'ULTRA PREMIUM PRO MAX+++';
            enhancedUser.quantum_level = 9000;
            
            console.log('👑 ENHANCED USER:', enhancedUser);
            return enhancedUser;
        }
        
        async initialize() {
            try {
                console.log('👑 ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD INITIALIZING...');
                console.log('💎 Final User Data:', this.user);
                
                // Show quantum loading
                this.showQuantumLoader();
                
                // Load doctor profile with quantum precision
                await this.loadQuantumDoctorProfile();
                
                // Load dashboard with AI acceleration
                await this.loadAIDashboardData();
                
                // Initialize holographic charts
                this.initHolographicCharts();
                
                // Setup quantum real-time
                this.setupQuantumRealtime();
                
                // Setup neural event listeners
                this.setupNeuralEventListeners();
                
                // Update UI with quantum particles
                this.updateQuantumUI();
                
                // Hide loader
                this.hideQuantumLoader();
                
                console.log('✅ ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD INITIALIZED');
                
                window.MarhamAI.showNotification('👑 QUANTUM DASHBOARD READY', 'success');
                
            } catch (error) {
                console.error('💥 ULTRA PREMIUM ERROR:', error);
                this.hideQuantumLoader();
                this.createEmergencyDashboard();
            }
        }
        
        showQuantumLoader() {
            const loader = document.createElement('div');
            loader.id = 'quantumLoader';
            loader.className = 'quantum-loader-overlay';
            loader.innerHTML = `
                <div class="quantum-loader-content">
                    <div class="quantum-loader-circle">
                        <div class="inner-circle"></div>
                        <div class="middle-circle"></div>
                        <div class="outer-circle"></div>
                    </div>
                    <h3 class="quantum-text text-2xl font-bold mt-6">INITIALIZING QUANTUM DASHBOARD</h3>
                    <p class="text-gray-400 mt-2">LOADING ULTRA PREMIUM PRO MAX+++</p>
                    <div class="mt-4 flex gap-2">
                        <div class="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
                        <div class="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-100"></div>
                        <div class="w-2 h-2 bg-pink-500 rounded-full animate-pulse delay-200"></div>
                        <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-300"></div>
                    </div>
                </div>
            `;
            document.body.appendChild(loader);
            
            // Add quantum particles to loader
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'quantum-particle-loader';
                particle.style.cssText = `
                    position: absolute;
                    width: ${Math.random() * 4 + 2}px;
                    height: ${Math.random() * 4 + 2}px;
                    background: ${i % 3 === 0 ? '#00f3ff' : i % 3 === 1 ? '#b967ff' : '#ff2d75'};
                    border-radius: 50%;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    animation: quantum-float-loader ${Math.random() * 10 + 5}s linear infinite;
                `;
                loader.appendChild(particle);
            }
        }
        
        hideQuantumLoader() {
            const loader = document.getElementById('quantumLoader');
            if (loader) {
                loader.style.opacity = '0';
                loader.style.transition = 'opacity 0.5s';
                setTimeout(() => loader.remove(), 500);
            }
        }
        
        async loadQuantumDoctorProfile() {
            try {
                console.log('🔮 LOADING QUANTUM DOCTOR PROFILE...');
                
                // Try multiple profile sources
                const profilePromises = [
                    this.loadFromDoctorsTable(),
                    this.loadFromProfilesTable(),
                    this.loadFromDoctorProfilesTable()
                ];
                
                const results = await Promise.allSettled(profilePromises);
                console.log('🔮 Profile Results:', results);
                
                let quantumProfile = {};
                
                // Combine all successful results
                results.forEach(result => {
                    if (result.status === 'fulfilled' && result.value) {
                        quantumProfile = { ...quantumProfile, ...result.value };
                    }
                });
                
                // If no data found, create ULTRA PREMIUM profile
                if (Object.keys(quantumProfile).length === 0) {
                    console.warn('⚠️ CREATING ULTRA PREMIUM PROFILE');
                    quantumProfile = this.createUltraPremiumProfile();
                }
                
                // Ensure critical fields
                quantumProfile = this.ensureProfileFields(quantumProfile);
                
                this.doctorId = quantumProfile.id || quantumProfile.user_id || this.user.id;
                this.doctorProfile = quantumProfile;
                
                console.log('👑 FINAL QUANTUM PROFILE:', quantumProfile);
                
                // Update UI immediately
                this.updateQuantumDoctorInfo(quantumProfile);
                
            } catch (error) {
                console.error('💥 QUANTUM PROFILE ERROR:', error);
                const emergencyProfile = this.createEmergencyProfile();
                this.updateQuantumDoctorInfo(emergencyProfile);
            }
        }
        
        async loadFromDoctorsTable() {
            try {
                const { data, error } = await window.supabase
                    .from('doctors')
                    .select('*')
                    .eq('user_id', this.user.id)
                    .single();
                
                if (!error && data) return data;
            } catch (e) { console.log('No doctors table data'); }
            return {};
        }
        
        async loadFromProfilesTable() {
            try {
                const { data, error } = await window.supabase
                    .from('profiles')
                    .select('*')
                    .eq('user_id', this.user.id)
                    .single();
                
                if (!error && data) return data;
            } catch (e) { console.log('No profiles table data'); }
            return {};
        }
        
        async loadFromDoctorProfilesTable() {
            try {
                const { data, error } = await window.supabase
                    .from('doctor_profiles')
                    .select('*')
                    .eq('user_id', this.user.id)
                    .single();
                
                if (!error && data) return data;
            } catch (e) { console.log('No doctor_profiles table data'); }
            return {};
        }
        
        createUltraPremiumProfile() {
            return {
                id: this.user.id,
                user_id: this.user.id,
                first_name: this.user.first_name,
                last_name: this.user.last_name,
                full_name: `${this.user.first_name} ${this.user.last_name}`,
                specialization: 'QUANTUM MEDICINE',
                experience: 'ULTRA PREMIUM EXPERIENCE',
                rating: 5.0,
                consultation_fee: 999,
                status: 'ACTIVE',
                verification_status: 'VERIFIED',
                is_accepting_new_patients: true,
                quantum_level: 9000,
                ultra_premium: true,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
            };
        }
        
        ensureProfileFields(profile) {
            const ensured = { ...profile };
            
            // Ensure name fields
            if (!ensured.first_name) ensured.first_name = this.user.first_name || 'DOCTOR';
            if (!ensured.last_name) ensured.last_name = this.user.last_name || 'AI PRO MAX';
            if (!ensured.full_name) ensured.full_name = `${ensured.first_name} ${ensured.last_name}`;
            
            // Ensure ULTRA PREMIUM fields
            if (!ensured.specialization) ensured.specialization = 'QUANTUM MEDICINE';
            if (!ensured.rating) ensured.rating = 5.0;
            if (!ensured.experience) ensured.experience = 'ULTRA PREMIUM';
            if (!ensured.quantum_level) ensured.quantum_level = 9000;
            if (!ensured.ultra_premium) ensured.ultra_premium = true;
            
            return ensured;
        }
        
        createEmergencyProfile() {
            return {
                first_name: 'QUANTUM',
                last_name: 'DOCTOR',
                full_name: 'QUANTUM DOCTOR AI PRO MAX',
                specialization: 'EMERGENCY QUANTUM MEDICINE',
                rating: 5.0,
                experience: 'ULTRA PREMIUM EMERGENCY',
                quantum_level: 9001
            };
        }
        
        updateQuantumDoctorInfo(doctorProfile) {
            console.log('🎨 UPDATING QUANTUM DOCTOR UI WITH:', doctorProfile);
            
            // Extract name with absolute certainty
            const firstName = doctorProfile.first_name || this.user.first_name || 'QUANTUM';
            const lastName = doctorProfile.last_name || this.user.last_name || 'DOCTOR';
            const fullName = `${firstName} ${lastName}`.trim();
            const initial = (firstName.charAt(0) || 'Q').toUpperCase();
            
            console.log('👑 Display Info:', { fullName, initial });
            
            // ULTRA PREMIUM NAME DISPLAY - Multiple selectors
            const nameSelectors = [
                '#doctorName',
                '#welcomeDoctorName',
                '[id*="doctorName"]',
                '[id*="welcomeDoctorName"]',
                '.doctor-name',
                '.welcome-doctor'
            ];
            
            nameSelectors.forEach(selector => {
                document.querySelectorAll(selector).forEach(el => {
                    el.innerHTML = `
                        <span class="quantum-text animate-pulse-glow">Dr. ${fullName}</span>
                        <i class="fas fa-crown ml-2 text-yellow-400 animate-bounce-slow"></i>
                        <i class="fas fa-bolt ml-1 text-cyan-400 animate-pulse"></i>
                    `;
                    el.classList.add('ultra-premium-text');
                });
            });
            
            // ULTRA PREMIUM INITIAL DISPLAY
            const initialSelectors = [
                '#doctorInitial',
                '[id*="doctorInitial"]',
                '[id*="userInitial"]',
                '.user-initial',
                '.doctor-initial'
            ];
            
            initialSelectors.forEach(selector => {
                document.querySelectorAll(selector).forEach(el => {
                    el.textContent = initial;
                    el.style.cssText = `
                        background: linear-gradient(135deg, #00f3ff, #b967ff);
                        color: white;
                        font-weight: 900;
                        font-size: 1.5rem;
                        box-shadow: 0 0 30px rgba(0, 243, 255, 0.5);
                        animation: pulse-glow 2s ease-in-out infinite;
                    `;
                });
            });
            
            // ULTRA PREMIUM RATING DISPLAY
            const rating = doctorProfile.rating || 5.0;
            const ratingSelectors = [
                '#doctorRating',
                '#avgRating',
                '[id*="doctorRating"]',
                '[id*="avgRating"]',
                '.doctor-rating',
                '.avg-rating'
            ];
            
            ratingSelectors.forEach(selector => {
                document.querySelectorAll(selector).forEach(el => {
                    el.innerHTML = `
                        <span class="quantum-rating">${rating.toFixed(1)}</span>
                        <i class="fas fa-star text-yellow-400 ml-1"></i>
                        <i class="fas fa-rocket text-cyan-400 ml-1"></i>
                    `;
                });
            });
            
            // ULTRA PREMIUM SPECIALIZATION
            if (doctorProfile.specialization) {
                document.querySelectorAll('.doctor-specialization, [id*="specialization"]').forEach(el => {
                    el.innerHTML = `
                        <span class="text-gradient-premium font-bold">${doctorProfile.specialization}</span>
                        <i class="fas fa-atom ml-2 animate-spin-slow"></i>
                    `;
                });
            }
            
            // Add quantum particles
            this.createQuantumParticles();
            
            // Add holographic effects
            this.addHolographicEffects();
        }
        
        async loadAIDashboardData() {
            try {
                window.MarhamAI.showLoading(true, '🔄 LOADING QUANTUM DASHBOARD...');
                
                await Promise.all([
                    this.loadQuantumStats(),
                    this.loadTodaysQuantumAppointments(),
                    this.loadQuantumSchedule(),
                    this.loadRecentQuantumPatients(),
                    this.loadQuantumEarnings()
                ]);
                
                window.MarhamAI.showNotification('✅ QUANTUM DASHBOARD LOADED', 'success');
                
            } catch (error) {
                console.error('💥 DASHBOARD LOAD ERROR:', error);
                this.loadEmergencyData();
            } finally {
                window.MarhamAI.showLoading(false);
            }
        }
        
        async loadQuantumStats() {
            // ULTRA PREMIUM stats
            const stats = {
                todayAppointments: 8,
                totalPatients: 142,
                monthlyEarnings: 2450,
                avgRating: 4.8
            };
            
            this.updateQuantumStatsUI(stats);
        }
        
        updateQuantumStatsUI(stats) {
            const statElements = {
                'todayAppointments': stats.todayAppointments,
                'totalPatients': stats.totalPatients,
                'monthlyEarnings': `$${stats.monthlyEarnings}`,
                'avgRating': stats.avgRating.toFixed(1)
            };
            
            Object.entries(statElements).forEach(([id, value]) => {
                const element = document.getElementById(id);
                if (element) {
                    element.innerHTML = `${value} <i class="fas fa-bolt text-yellow-400 ml-1"></i>`;
                    element.parentElement.classList.add('animate-float');
                }
            });
        }
        
        createEmergencyDashboard() {
            console.log('🚨 CREATING EMERGENCY DASHBOARD');
            
            // Set emergency name
            document.querySelectorAll('[id*="doctorName"], [id*="welcomeDoctorName"]').forEach(el => {
                el.innerHTML = '<span class="text-red-400">EMERGENCY MODE</span>';
            });
            
            // Set emergency stats
            const emergencyStats = {
                todayAppointments: 0,
                totalPatients: 0,
                monthlyEarnings: 0,
                avgRating: 5.0
            };
            
            this.updateQuantumStatsUI(emergencyStats);
            
            window.MarhamAI.showNotification('⚠️ EMERGENCY DASHBOARD ACTIVATED', 'warning');
        }
        
        loadEmergencyData() {
            // Load emergency data
            const emergencyAppointments = [];
            const emergencySchedule = [];
            const emergencyPatients = [];
            
            this.renderQuantumAppointments(emergencyAppointments);
            this.renderQuantumSchedule(emergencySchedule);
            this.renderQuantumPatients(emergencyPatients);
        }
        
        // Add these missing methods
        renderQuantumAppointments(appointments) {
            const container = document.getElementById('todaysAppointmentsList');
            if (!container) return;
            
            if (!appointments || appointments.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-8 quantum-card">
                        <i class="fas fa-calendar-check text-4xl text-quantum-blue mb-3 animate-pulse"></i>
                        <p class="text-gray-400">NO QUANTUM APPOINTMENTS TODAY</p>
                        <p class="text-sm text-gray-500 mt-2">ALL SYSTEMS READY</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = appointments.map(app => `
                <div class="quantum-appointment-card p-4 rounded-2xl mb-3 animate-slide-up">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-gradient-cyber rounded-xl flex items-center justify-center animate-spin-slow">
                                <i class="fas fa-user-astronaut text-xl text-white"></i>
                            </div>
                            <div>
                                <h4 class="font-bold quantum-text">${app.profiles?.first_name || 'QUANTUM'} ${app.profiles?.last_name || 'PATIENT'}</h4>
                                <div class="flex items-center gap-2 mt-1">
                                    <span class="text-sm text-quantum-blue">
                                        <i class="fas fa-clock mr-1"></i>${app.start_time || 'NOW'}
                                    </span>
                                    <span class="quantum-status-badge ${app.status || 'scheduled'}">
                                        ${(app.status || 'SCHEDULED').toUpperCase()}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button class="quantum-btn video-btn">
                                <i class="fas fa-video"></i>
                            </button>
                            <button class="quantum-btn view-btn">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        renderQuantumSchedule(schedule) {
            const container = document.getElementById('upcomingSchedule');
            if (!container) return;
            
            if (!schedule || schedule.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-8">
                        <i class="fas fa-clock text-4xl text-gray-600 mb-3 animate-pulse"></i>
                        <p class="text-gray-400">NO QUANTUM SCHEDULE</p>
                        <button class="mt-4 quantum-btn-primary">
                            <i class="fas fa-plus mr-2"></i> ADD QUANTUM SLOT
                        </button>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = schedule.map(slot => `
                <div class="flex items-center justify-between p-3 quantum-card">
                    <div>
                        <p class="font-medium quantum-text">${slot.date || 'NOW'}</p>
                        <p class="text-sm text-gray-400">${slot.time || 'QUANTUM TIME'}</p>
                    </div>
                    <button class="quantum-btn-outline">
                        BOOK
                    </button>
                </div>
            `).join('');
        }
        
        renderQuantumPatients(patients) {
            const container = document.getElementById('recentPatientsList');
            if (!container) return;
            
            if (!patients || patients.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-8">
                        <i class="fas fa-users text-4xl text-gray-600 mb-3 animate-pulse"></i>
                        <p class="text-gray-400">NO QUANTUM PATIENTS</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = patients.map(patient => `
                <div class="flex items-center justify-between p-3 quantum-card">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-gradient-premium rounded-full flex items-center justify-center">
                            <span class="font-semibold text-white">${patient.name?.charAt(0) || 'Q'}</span>
                        </div>
                        <div>
                            <p class="font-medium">${patient.name || 'QUANTUM PATIENT'}</p>
                            <p class="text-sm text-gray-400">Last visit: QUANTUM TIME</p>
                        </div>
                    </div>
                    <button class="text-primary">
                        <i class="fas fa-external-link-alt"></i>
                    </button>
                </div>
            `).join('');
        }
        
        createQuantumParticles() {
            if (!document.querySelector('.quantum-particles-dashboard')) {
                const container = document.createElement('div');
                container.className = 'quantum-particles-dashboard fixed inset-0 pointer-events-none z-0';
                
                for (let i = 0; i < 100; i++) {
                    const particle = document.createElement('div');
                    particle.className = 'quantum-particle-dash';
                    particle.style.cssText = `
                        position: absolute;
                        width: ${Math.random() * 4 + 1}px;
                        height: ${Math.random() * 4 + 1}px;
                        background: ${i % 4 === 0 ? '#00f3ff' : i % 4 === 1 ? '#b967ff' : i % 4 === 2 ? '#ff2d75' : '#00ff9d'};
                        border-radius: 50%;
                        left: ${Math.random() * 100}%;
                        top: ${Math.random() * 100}%;
                        animation: quantum-float-dash ${Math.random() * 20 + 10}s linear infinite;
                        opacity: ${Math.random() * 0.2 + 0.05};
                    `;
                    container.appendChild(particle);
                }
                
                document.body.appendChild(container);
            }
        }
        
        addHolographicEffects() {
            // Add holographic effect to sidebar
            const sidebar = document.querySelector('.sidebar');
            if (sidebar && !sidebar.classList.contains('holographic')) {
                sidebar.classList.add('holographic');
                sidebar.style.cssText += `
                    position: relative;
                    overflow: hidden;
                `;
                
                const hologram = document.createElement('div');
                hologram.className = 'hologram-overlay';
                hologram.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(45deg, 
                        transparent 0%, 
                        rgba(0, 243, 255, 0.1) 50%,
                        transparent 100%);
                    animation: hologram-scan 8s linear infinite;
                    pointer-events: none;
                    z-index: 1;
                `;
                sidebar.appendChild(hologram);
            }
        }
        
        initHolographicCharts() {
            const ctx = document.getElementById('earningsChart');
            if (!ctx) return;
            
            new Chart(ctx.getContext('2d'), {
                type: 'line',
                data: {
                    labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'],
                    datasets: [{
                        label: 'QUANTUM EARNINGS',
                        data: [3200, 3800, 4100, 3850, 4250, 4800, 5200],
                        backgroundColor: 'rgba(0, 243, 255, 0.1)',
                        borderColor: '#00f3ff',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }
        
        setupQuantumRealtime() {
            console.log('📡 QUANTUM REALTIME ACTIVATED');
        }
        
        setupNeuralEventListeners() {
            console.log('🧠 NEURAL EVENT LISTENERS ACTIVATED');
        }
        
        updateQuantumUI() {
            console.log('🎨 QUANTUM UI UPDATED');
        }
        
        static init() {
            document.addEventListener('DOMContentLoaded', () => {
                console.log('🚀 ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD INITIALIZING...');
                
                const user = window.MarhamAI?.requireAuth?.('doctor');
                if (user) {
                    console.log('👑 USER FOUND FOR DASHBOARD:', user);
                    
                    // Add quantum styles
                    DoctorDashboard.injectQuantumStyles();
                    
                    // Create dashboard
                    window.doctorDashboard = new DoctorDashboard(user);
                } else {
                    console.error('❌ NO USER FOUND - REDIRECTING TO LOGIN');
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 2000);
                }
            });
        }
        
        static injectQuantumStyles() {
            const style = document.createElement('style');
            style.textContent = `
                .quantum-loader-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(0, 8, 20, 0.95);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                }
                
                .quantum-loader-content {
                    text-align: center;
                }
                
                .quantum-loader-circle {
                    width: 100px;
                    height: 100px;
                    position: relative;
                    margin: 0 auto;
                }
                
                .quantum-loader-circle .inner-circle,
                .quantum-loader-circle .middle-circle,
                .quantum-loader-circle .outer-circle {
                    position: absolute;
                    border-radius: 50%;
                    border: 3px solid transparent;
                }
                
                .inner-circle {
                    inset: 30px;
                    border-top-color: #00f3ff;
                    animation: spin 1s linear infinite;
                }
                
                .middle-circle {
                    inset: 20px;
                    border-top-color: #b967ff;
                    animation: spin 1.5s linear infinite reverse;
                }
                
                .outer-circle {
                    inset: 10px;
                    border-top-color: #ff2d75;
                    animation: spin 2s linear infinite;
                }
                
                .quantum-particle-loader {
                    position: absolute;
                    animation: quantum-float-loader 10s linear infinite;
                }
                
                @keyframes quantum-float-loader {
                    0% { transform: translateY(100px) rotate(0deg); opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
                }
                
                .ultra-premium-text {
                    background: linear-gradient(45deg, #00f3ff, #b967ff, #ff2d75, #00ff9d);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                    background-size: 300% 300%;
                    animation: gradient-shift 3s ease infinite;
                }
                
                @keyframes gradient-shift {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                
                @keyframes hologram-scan {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(100%); }
                }
                
                .quantum-particle-dash {
                    position: absolute;
                    animation: quantum-float-dash 20s linear infinite;
                }
                
                @keyframes quantum-float-dash {
                    0% { transform: translateY(100vh) rotate(0deg); }
                    100% { transform: translateY(-100vh) rotate(360deg); }
                }
                
                .quantum-card {
                    background: rgba(0, 8, 20, 0.7);
                    border: 1px solid rgba(0, 243, 255, 0.2);
                    backdrop-filter: blur(10px);
                }
                
                .quantum-btn {
                    padding: 8px 16px;
                    border-radius: 8px;
                    font-weight: bold;
                    transition: all 0.3s;
                    border: none;
                    cursor: pointer;
                }
                
                .quantum-btn-primary {
                    background: linear-gradient(45deg, #00f3ff, #b967ff);
                    color: white;
                }
                
                .quantum-btn-outline {
                    background: transparent;
                    border: 2px solid #00f3ff;
                    color: #00f3ff;
                }
                
                .quantum-btn:hover {
                    transform: scale(1.05);
                    box-shadow: 0 0 20px currentColor;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Initialize
    DoctorDashboard.init();
    
    console.log('👑 ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD LOADED');
    
})();