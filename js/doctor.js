// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD
(function() {
    'use strict';
    
    class DoctorDashboard {
        constructor(user) {
            console.log('👑 ULTRA PREMIUM CONSTRUCTOR RECEIVED USER:', user);
            
            // ULTRA PREMIUM USER ENHANCEMENT
            this.user = this.enhanceUserData(user);
            this.doctorId = null;
            this.doctorProfile = null;
            this.chart = null;
            
            console.log('👑 ENHANCED USER:', this.user);
            this.initialize();
        }
        
        // ULTRA PREMIUM USER DATA ENHANCEMENT
        enhanceUserData(user) {
            const enhanced = { ...user };
            
            // Ensure name properties exist
            if (!enhanced.first_name && !enhanced.last_name) {
                if (enhanced.name) {
                    const nameParts = enhanced.name.split(' ');
                    enhanced.first_name = nameParts[0] || 'QUANTUM';
                    enhanced.last_name = nameParts.slice(1).join(' ') || 'DOCTOR';
                } else if (enhanced.email) {
                    enhanced.first_name = enhanced.email.split('@')[0].toUpperCase();
                    enhanced.last_name = 'DOCTOR';
                } else {
                    enhanced.first_name = 'QUANTUM';
                    enhanced.last_name = 'DOCTOR';
                }
            }
            
            if (!enhanced.name) {
                enhanced.name = `${enhanced.first_name} ${enhanced.last_name}`;
            }
            
            // Add ULTRA PREMIUM properties
            enhanced.ultra_premium = true;
            enhanced.pro_max_version = 'ULTRA PREMIUM PRO MAX+++';
            enhanced.quantum_level = 9000;
            enhanced.is_doctor = true;
            
            return enhanced;
        }
        
        async initialize() {
            try {
                console.log('👑 ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD INITIALIZING...');
                
                // Show quantum loader
                this.showQuantumLoader();
                
                // Initialize with current user data first
                this.updateDoctorInfoImmediately();
                
                // Load quantum doctor profile
                await this.loadQuantumDoctorProfile();
                
                // Load AI dashboard data
                await this.loadAIDashboardData();
                
                // Initialize holographic charts
                this.initHolographicCharts();
                
                // Setup quantum real-time
                this.setupQuantumRealtime();
                
                // Setup event listeners
                this.setupEventListeners();
                
                // Update UI
                this.updateUI();
                
                // Hide loader
                this.hideQuantumLoader();
                
                console.log('✅ ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD INITIALIZED');
                
                // Show success notification
                setTimeout(() => {
                    window.MarhamAI.showNotification('👑 QUANTUM DASHBOARD READY!', 'success');
                }, 500);
                
            } catch (error) {
                console.error('💥 ULTRA PREMIUM ERROR:', error);
                this.hideQuantumLoader();
                this.createEmergencyDashboard();
            }
        }
        
        // Show quantum loader
        showQuantumLoader() {
            const loader = document.getElementById('quantumLoader');
            if (loader) {
                loader.classList.remove('hidden');
                loader.style.opacity = '1';
            }
        }
        
        // Hide quantum loader
        hideQuantumLoader() {
            const loader = document.getElementById('quantumLoader');
            if (loader) {
                loader.style.opacity = '0';
                loader.style.transition = 'opacity 0.5s';
                setTimeout(() => {
                    loader.classList.add('hidden');
                }, 500);
            }
        }
        
        // Update doctor info immediately (before API calls)
        updateDoctorInfoImmediately() {
            console.log('⚡ IMMEDIATE UI UPDATE WITH:', this.user);
            
            // Get display names
            const firstName = this.user.first_name || 'QUANTUM';
            const lastName = this.user.last_name || 'DOCTOR';
            const fullName = `${firstName} ${lastName}`;
            const initial = (firstName.charAt(0) || 'Q').toUpperCase();
            
            // Update all name elements
            document.querySelectorAll('[id*="doctorName"], [id*="welcomeDoctorName"], .doctor-name').forEach(el => {
                el.innerHTML = `
                    <span class="quantum-text">Dr. ${fullName}</span>
                    <i class="fas fa-crown ml-2 text-yellow-400 animate-pulse"></i>
                `;
            });
            
            // Update initial
            document.querySelectorAll('[id*="doctorInitial"], .user-initial').forEach(el => {
                el.textContent = initial;
                el.style.cssText = `
                    background: linear-gradient(135deg, #00f3ff, #b967ff);
                    color: white;
                    font-weight: 900;
                    font-size: 1.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 30px rgba(0, 243, 255, 0.5);
                    animation: pulse-glow 2s ease-in-out infinite;
                `;
            });
            
            // Update last login
            const lastLogin = document.getElementById('lastLogin');
            if (lastLogin) {
                const now = new Date();
                lastLogin.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            }
        }
        
        async loadQuantumDoctorProfile() {
            try {
                console.log('🔮 LOADING QUANTUM DOCTOR PROFILE...');
                
                // Try to get profile from database
                const { data: profile, error } = await window.supabase
                    .from('profiles')
                    .select('*')
                    .eq('user_id', this.user.id)
                    .single();
                
                if (error) {
                    console.warn('⚠️ No profile found, creating ULTRA PREMIUM profile');
                    await this.createUltraPremiumProfile();
                    return;
                }
                
                console.log('✅ Profile loaded:', profile);
                
                // Update user with profile data
                if (profile.first_name) this.user.first_name = profile.first_name;
                if (profile.last_name) this.user.last_name = profile.last_name;
                if (profile.role) this.user.role = profile.role;
                
                this.user.profile_id = profile.id;
                
                // Try to get doctor-specific data
                try {
                    const { data: doctorData } = await window.supabase
                        .from('doctor_profiles')
                        .select('*')
                        .eq('profile_id', profile.id)
                        .single();
                    
                    if (doctorData) {
                        console.log('✅ Doctor data loaded:', doctorData);
                        this.doctorProfile = doctorData;
                        this.doctorId = doctorData.id;
                    }
                } catch (e) {
                    console.log('No doctor-specific data yet');
                }
                
                // Update UI with complete profile
                this.updateDoctorInfoWithProfile(profile);
                
            } catch (error) {
                console.error('💥 PROFILE LOAD ERROR:', error);
                // Continue with existing user data
            }
        }
        
        async createUltraPremiumProfile() {
            try {
                const { data: profile, error } = await window.supabase
                    .from('profiles')
                    .insert([{
                        user_id: this.user.id,
                        email: this.user.email,
                        first_name: this.user.first_name,
                        last_name: this.user.last_name,
                        role: 'doctor',
                        ultra_premium: true,
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    }])
                    .select()
                    .single();
                
                if (error) throw error;
                
                this.user.profile_id = profile.id;
                
                // Create doctor profile
                await window.supabase
                    .from('doctor_profiles')
                    .insert([{
                        profile_id: profile.id,
                        specialization: 'QUANTUM MEDICINE',
                        experience_years: 9000,
                        rating: 5.0,
                        consultation_fee: 999,
                        verification_status: 'verified',
                        ultra_premium: true,
                        created_at: new Date().toISOString()
                    }]);
                
                console.log('✅ ULTRA PREMIUM PROFILE CREATED');
                
            } catch (error) {
                console.error('💥 PROFILE CREATION ERROR:', error);
            }
        }
        
        updateDoctorInfoWithProfile(profile) {
            // Update rating if available
            const rating = this.doctorProfile?.rating || profile.rating || 5.0;
            document.querySelectorAll('[id*="doctorRating"], [id*="avgRating"], .doctor-rating').forEach(el => {
                el.innerHTML = `${rating.toFixed(1)} <i class="fas fa-star text-yellow-400 ml-1"></i>`;
            });
            
            // Update specialization if available
            if (this.doctorProfile?.specialization) {
                document.querySelectorAll('.doctor-specialization, [id*="specialization"]').forEach(el => {
                    el.textContent = this.doctorProfile.specialization;
                    el.classList.add('quantum-text');
                });
            }
        }
        
        async loadAIDashboardData() {
            try {
                console.log('🧠 LOADING AI DASHBOARD DATA...');
                
                await Promise.all([
                    this.loadQuantumStats(),
                    this.loadTodaysAppointments(),
                    this.loadUpcomingSchedule(),
                    this.loadRecentPatients(),
                    this.loadEarningsData()
                ]);
                
                console.log('✅ AI DASHBOARD DATA LOADED');
                
            } catch (error) {
                console.error('💥 DASHBOARD DATA ERROR:', error);
                this.loadEmergencyData();
            }
        }
        
        async loadQuantumStats() {
            try {
                // ULTRA PREMIUM stats calculation
                const today = new Date().toISOString().split('T')[0];
                
                // In real app, you would query your database
                // For now, use ULTRA PREMIUM demo data
                const stats = {
                    todayAppointments: 8,
                    totalPatients: 142,
                    monthlyEarnings: 2450,
                    avgRating: 4.8
                };
                
                this.updateStatsUI(stats);
                
            } catch (error) {
                console.error('Stats error:', error);
                this.updateStatsUI({
                    todayAppointments: 0,
                    totalPatients: 0,
                    monthlyEarnings: 0,
                    avgRating: 5.0
                });
            }
        }
        
        updateStatsUI(stats) {
            // Update stats with quantum animation
            const elements = {
                'todayAppointments': stats.todayAppointments,
                'totalPatients': stats.totalPatients,
                'monthlyEarnings': `$${stats.monthlyEarnings.toLocaleString()}`,
                'avgRating': stats.avgRating.toFixed(1)
            };
            
            Object.keys(elements).forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    // Animate number change
                    const current = parseInt(element.textContent) || 0;
                    const target = typeof elements[id] === 'string' ? 
                        parseInt(elements[id].replace(/[^0-9]/g, '')) || 0 : elements[id];
                    
                    this.animateNumber(element, current, target, elements[id]);
                    
                    // Add glow effect to parent
                    element.parentElement.classList.add('animate-float');
                    element.parentElement.style.animationDelay = `${Math.random() * 2}s`;
                }
            });
            
            // Also update top bar earnings
            const topEarnings = document.getElementById('monthlyEarningsTop');
            if (topEarnings) {
                topEarnings.textContent = `$${stats.monthlyEarnings}`;
            }
        }
        
        animateNumber(element, start, end, displayValue) {
            if (typeof end !== 'number') {
                element.textContent = displayValue;
                return;
            }
            
            const duration = 1000;
            const startTime = Date.now();
            
            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out function
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(start + (end - start) * easeOut);
                
                element.textContent = typeof displayValue === 'string' ? 
                    `$${current.toLocaleString()}` : current;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    element.textContent = displayValue;
                }
            };
            
            animate();
        }
        
        async loadTodaysAppointments() {
            try {
                // ULTRA PREMIUM demo appointments
                const appointments = [
                    {
                        id: 'q1',
                        start_time: '10:00 AM',
                        profiles: {
                            first_name: 'JOHN',
                            last_name: 'QUANTUM',
                            phone: '+92 300 1234567'
                        },
                        status: 'confirmed',
                        symptoms: 'QUANTUM HEADACHE'
                    },
                    {
                        id: 'q2',
                        start_time: '11:30 AM',
                        profiles: {
                            first_name: 'SARAH',
                            last_name: 'AI',
                            phone: '+92 300 7654321'
                        },
                        status: 'scheduled',
                        symptoms: 'HOLOGRAPHIC PAIN'
                    },
                    {
                        id: 'q3',
                        start_time: '02:00 PM',
                        profiles: {
                            first_name: 'ALEX',
                            last_name: 'CYBER',
                            phone: '+92 300 9876543'
                        },
                        status: 'scheduled',
                        symptoms: 'DIGITAL FATIGUE'
                    }
                ];
                
                this.renderTodaysAppointments(appointments);
                
            } catch (error) {
                console.error('Appointments error:', error);
                this.renderTodaysAppointments([]);
            }
        }
        
        renderTodaysAppointments(appointments) {
            const container = document.getElementById('todaysAppointmentsList');
            if (!container) return;
            
            if (!appointments.length) {
                container.innerHTML = `
                    <div class="text-center py-8">
                        <i class="fas fa-calendar-check text-4xl text-cyan-500 mb-3 animate-pulse"></i>
                        <p class="text-gray-400">NO APPOINTMENTS TODAY</p>
                        <p class="text-sm text-gray-500 mt-2">ALL SYSTEMS READY</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = appointments.map(app => {
                const time = app.start_time;
                const patient = app.profiles;
                const statusColor = this.getAppointmentStatusColor(app.status);
                
                return `
                    <div class="flex items-center justify-between p-4 hover:bg-gray-800/30 rounded-xl transition-all duration-300 animate-slide-up">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl flex items-center justify-center animate-spin-slow">
                                <i class="fas fa-user-astronaut text-xl text-white"></i>
                            </div>
                            <div>
                                <h4 class="font-bold text-white">${patient.first_name} ${patient.last_name}</h4>
                                <div class="flex items-center gap-2 mt-1">
                                    <span class="text-sm text-cyan-400">
                                        <i class="far fa-clock mr-1"></i>${time}
                                    </span>
                                    <span class="status-badge ${statusColor}">
                                        ${app.status.toUpperCase()}
                                    </span>
                                </div>
                                ${app.symptoms ? `
                                    <p class="text-xs text-gray-400 mt-1 truncate max-w-xs">
                                        <i class="fas fa-biohazard mr-1"></i>${app.symptoms}
                                    </p>
                                ` : ''}
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="startQuantumConsultation('${app.id}')" 
                                    class="w-10 h-10 bg-cyan-500/20 text-cyan-400 rounded-lg flex items-center justify-center hover:bg-cyan-500/30 hover:scale-110 transition-all">
                                <i class="fas fa-video"></i>
                            </button>
                            <button onclick="viewAppointmentDetails('${app.id}')" 
                                    class="w-10 h-10 bg-gray-800 text-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-700 hover:scale-110 transition-all">
                                <i class="fas fa-eye"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        async loadUpcomingSchedule() {
            try {
                // ULTRA PREMIUM demo schedule
                const schedule = [
                    {
                        id: 's1',
                        slot_date: '2024-01-15',
                        start_time: '10:00 AM',
                        is_booked: false
                    },
                    {
                        id: 's2',
                        slot_date: '2024-01-15',
                        start_time: '02:00 PM',
                        is_booked: false
                    },
                    {
                        id: 's3',
                        slot_date: '2024-01-16',
                        start_time: '11:00 AM',
                        is_booked: false
                    }
                ];
                
                this.renderUpcomingSchedule(schedule);
                
            } catch (error) {
                console.error('Schedule error:', error);
                this.renderUpcomingSchedule([]);
            }
        }
        
        renderUpcomingSchedule(schedule) {
            const container = document.getElementById('upcomingSchedule');
            if (!container) return;
            
            if (!schedule.length) {
                container.innerHTML = `
                    <div class="text-center py-8">
                        <i class="fas fa-clock text-4xl text-purple-500 mb-3 animate-pulse"></i>
                        <p class="text-gray-400">NO UPCOMING SCHEDULE</p>
                        <button onclick="addAvailability()" 
                                class="mt-4 quantum-btn-primary px-4 py-2 text-sm">
                            ADD AVAILABILITY
                        </button>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = schedule.map(slot => {
                const date = new Date(slot.slot_date);
                const formattedDate = date.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                }).toUpperCase();
                
                return `
                    <div class="flex items-center justify-between p-3 hover:bg-gray-800/30 rounded-lg transition-all duration-300 animate-slide-up">
                        <div>
                            <p class="font-medium text-white">${formattedDate}</p>
                            <p class="text-sm text-cyan-400">
                                <i class="fas fa-clock mr-1"></i>${slot.start_time}
                            </p>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="bookSlot('${slot.id}')" 
                                    class="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-sm rounded-lg hover:bg-cyan-500/30 hover:scale-105 transition-all">
                                BOOK
                            </button>
                            <button onclick="deleteSlot('${slot.id}')" 
                                    class="px-3 py-1 bg-red-500/20 text-red-400 text-sm rounded-lg hover:bg-red-500/30 hover:scale-105 transition-all">
                                DELETE
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        async loadRecentPatients() {
            try {
                // ULTRA PREMIUM demo patients
                const patients = [
                    {
                        name: 'JOHN QUANTUM',
                        phone: '+92 300 1234567',
                        lastVisit: '2024-01-14',
                        avatar: null
                    },
                    {
                        name: 'SARAH AI',
                        phone: '+92 300 7654321',
                        lastVisit: '2024-01-13',
                        avatar: null
                    },
                    {
                        name: 'ALEX CYBER',
                        phone: '+92 300 9876543',
                        lastVisit: '2024-01-12',
                        avatar: null
                    }
                ];
                
                this.renderRecentPatients(patients);
                
            } catch (error) {
                console.error('Patients error:', error);
                this.renderRecentPatients([]);
            }
        }
        
        renderRecentPatients(patients) {
            const container = document.getElementById('recentPatientsList');
            if (!container) return;
            
            if (!patients.length) {
                container.innerHTML = `
                    <div class="text-center py-8">
                        <i class="fas fa-users text-4xl text-pink-500 mb-3 animate-pulse"></i>
                        <p class="text-gray-400">NO RECENT PATIENTS</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = patients.map(patient => {
                const lastVisit = new Date(patient.lastVisit);
                
                return `
                    <div class="flex items-center justify-between p-3 hover:bg-gray-800/30 rounded-lg transition-all duration-300 animate-slide-up">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                                ${patient.avatar ? 
                                    `<img src="${patient.avatar}" class="w-10 h-10 rounded-full" alt="${patient.name}">` :
                                    `<span class="font-semibold text-white">${patient.name.charAt(0)}</span>`
                                }
                            </div>
                            <div>
                                <p class="font-medium text-white">${patient.name}</p>
                                <p class="text-sm text-gray-400">Last visit: ${lastVisit.toLocaleDateString()}</p>
                            </div>
                        </div>
                        <button onclick="viewPatientDetails('${patient.name}')" 
                                class="text-cyan-400 hover:text-cyan-300 hover:scale-110 transition-all">
                            <i class="fas fa-external-link-alt"></i>
                        </button>
                    </div>
                `;
            }).join('');
        }
        
        async loadEarningsData() {
            try {
                // ULTRA PREMIUM demo earnings data
                const earningsData = {
                    labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'],
                    data: [3200, 3800, 4100, 3850, 4250, 4800, 5200]
                };
                
                this.updateEarningsChart(earningsData);
                
            } catch (error) {
                console.error('Earnings error:', error);
            }
        }
        
        initHolographicCharts() {
            // Already initialized by updateEarningsChart
        }
        
        updateEarningsChart(earningsData) {
            const ctx = document.getElementById('earningsChart');
            if (!ctx) return;
            
            // Destroy existing chart
            if (this.chart) {
                this.chart.destroy();
            }
            
            // Create gradient
            const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
            gradient.addColorStop(0, 'rgba(0, 243, 255, 0.3)');
            gradient.addColorStop(1, 'rgba(0, 243, 255, 0.05)');
            
            // Create chart
            this.chart = new Chart(ctx.getContext('2d'), {
                type: 'line',
                data: {
                    labels: earningsData.labels,
                    datasets: [{
                        label: 'QUANTUM EARNINGS',
                        data: earningsData.data,
                        backgroundColor: gradient,
                        borderColor: '#00f3ff',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#00f3ff',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 10
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: 'rgba(0, 8, 20, 0.95)',
                            titleColor: '#00f3ff',
                            bodyColor: '#ffffff',
                            borderColor: '#00f3ff',
                            borderWidth: 1,
                            callbacks: {
                                label: function(context) {
                                    return `QUANTUM: $${context.parsed.y}`;
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { 
                                color: 'rgba(0, 243, 255, 0.1)',
                                borderDash: [5, 5]
                            },
                            ticks: { 
                                color: '#00f3ff',
                                callback: function(value) {
                                    return `$${value}`;
                                }
                            }
                        },
                        x: {
                            grid: { 
                                color: 'rgba(0, 243, 255, 0.1)',
                                borderDash: [5, 5]
                            },
                            ticks: { color: '#00f3ff' }
                        }
                    },
                    animations: {
                        tension: {
                            duration: 1000,
                            easing: 'linear'
                        }
                    }
                }
            });
        }
        
        setupQuantumRealtime() {
            console.log('📡 QUANTUM REALTIME ACTIVATED');
            // Implement real-time subscriptions here
        }
        
        setupEventListeners() {
            // Setup refresh button
            const refreshBtn = document.getElementById('refreshDashboard');
            if (refreshBtn) {
                refreshBtn.addEventListener('click', () => this.refreshDashboard());
            }
            
            // Add ripple effect to buttons
            document.querySelectorAll('button').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    const ripple = document.createElement('span');
                    const rect = this.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;
                    
                    ripple.style.cssText = `
                        position: absolute;
                        border-radius: 50%;
                        background: radial-gradient(circle, rgba(0, 243, 255, 0.4), transparent 70%);
                        width: ${size}px;
                        height: ${size}px;
                        top: ${y}px;
                        left: ${x}px;
                        pointer-events: none;
                        animation: ripple 0.6s linear;
                    `;
                    
                    this.appendChild(ripple);
                    setTimeout(() => ripple.remove(), 600);
                });
            });
        }
        
        async refreshDashboard() {
            try {
                const refreshBtn = document.getElementById('refreshDashboard');
                if (refreshBtn) {
                    refreshBtn.classList.add('animate-spin');
                }
                
                await this.loadAIDashboardData();
                
                window.MarhamAI.showNotification('QUANTUM DASHBOARD REFRESHED!', 'success');
                
                // Add particle effect
                this.createQuantumParticlesEffect();
                
            } catch (error) {
                console.error('Refresh error:', error);
                window.MarhamAI.showNotification('REFRESH FAILED', 'error');
            } finally {
                const refreshBtn = document.getElementById('refreshDashboard');
                if (refreshBtn) {
                    setTimeout(() => {
                        refreshBtn.classList.remove('animate-spin');
                    }, 1000);
                }
            }
        }
        
        createQuantumParticlesEffect() {
            const container = document.querySelector('.quantum-particles');
            if (!container) return;
            
            for (let i = 0; i < 20; i++) {
                const particle = document.createElement('div');
                particle.className = 'quantum-particle';
                particle.style.cssText = `
                    width: ${Math.random() * 6 + 2}px;
                    height: ${Math.random() * 6 + 2}px;
                    background: ${i % 3 === 0 ? '#00f3ff' : i % 3 === 1 ? '#b967ff' : '#ff2d75'};
                    left: 50%;
                    top: 50%;
                    animation: particle-float ${Math.random() * 3 + 2}s linear forwards;
                    opacity: 0.8;
                `;
                container.appendChild(particle);
                
                setTimeout(() => particle.remove(), 3000);
            }
        }
        
        updateUI() {
            // Add additional UI enhancements
            this.addHolographicEffects();
            this.addGlowEffects();
        }
        
        addHolographicEffects() {
            // Add holographic scan to sidebar
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                const scan = document.createElement('div');
                scan.className = 'hologram-scan';
                scan.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: linear-gradient(90deg, transparent, #00f3ff, transparent);
                    animation: hologram-scan 8s linear infinite;
                    pointer-events: none;
                    z-index: 1;
                `;
                sidebar.appendChild(scan);
            }
        }
        
        addGlowEffects() {
            // Add glow to stat cards
            document.querySelectorAll('.stat-card').forEach(card => {
                card.style.boxShadow = '0 0 30px rgba(0, 243, 255, 0.2)';
            });
        }
        
        getAppointmentStatusColor(status) {
            const colors = {
                'scheduled': 'status-scheduled',
                'confirmed': 'status-confirmed',
                'completed': 'status-completed',
                'cancelled': 'status-cancelled'
            };
            return colors[status] || 'status-scheduled';
        }
        
        loadEmergencyData() {
            // Load emergency data
            console.log('🚨 LOADING EMERGENCY DATA');
            
            const emergencyStats = {
                todayAppointments: 0,
                totalPatients: 0,
                monthlyEarnings: 0,
                avgRating: 5.0
            };
            
            this.updateStatsUI(emergencyStats);
            this.renderTodaysAppointments([]);
            this.renderUpcomingSchedule([]);
            this.renderRecentPatients([]);
        }
        
        createEmergencyDashboard() {
            console.log('🚨 CREATING EMERGENCY DASHBOARD');
            
            // Set emergency name
            document.querySelectorAll('[id*="doctorName"], [id*="welcomeDoctorName"]').forEach(el => {
                el.innerHTML = '<span class="text-red-400">EMERGENCY MODE</span>';
            });
            
            this.loadEmergencyData();
            
            window.MarhamAI.showNotification('⚠️ EMERGENCY DASHBOARD ACTIVATED', 'warning');
        }
    }
    
    // 🌟 GLOBAL FUNCTIONS
    
    window.startQuantumConsultation = function(appointmentId) {
        window.MarhamAI.showNotification('🚀 INITIATING QUANTUM CONSULTATION...', 'info');
        // Quantum consultation logic
    };
    
    window.viewAppointmentDetails = function(appointmentId) {
        window.MarhamAI.showModal('🔮 APPOINTMENT DETAILS', `
            <div class="space-y-4">
                <div class="text-center">
                    <i class="fas fa-atom text-4xl text-cyan-500 animate-spin-slow mb-2"></i>
                    <p class="text-gray-400">QUANTUM APPOINTMENT VIEWER</p>
                </div>
                <p class="text-center text-gray-300">ULTRA PREMIUM PRO MAX+++ DETAILS VIEW</p>
            </div>
        `, [
            {
                text: '<i class="fas fa-times mr-2"></i> CLOSE',
                class: 'quantum-btn-outline',
                onclick: "this.closest('.fixed').remove()"
            }
        ]);
    };
    
    window.bookSlot = function(slotId) {
        window.MarhamAI.showModal('BOOK QUANTUM SLOT', `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-400 mb-2">SELECT PATIENT</label>
                    <select class="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2">
                        <option value="">QUANTUM PATIENT SELECTION...</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-400 mb-2">REASON FOR VISIT</label>
                    <textarea class="w-full bg-gray-900 border border-gray-700 text-white rounded-lg px-3 py-2 h-24" placeholder="QUANTUM SYMPTOMS DESCRIPTION"></textarea>
                </div>
            </div>
        `, [
            {
                text: '<i class="fas fa-times mr-2"></i> CANCEL',
                class: 'quantum-btn-outline',
                onclick: "this.closest('.fixed').remove()"
            },
            {
                text: '<i class="fas fa-calendar-check mr-2"></i> CONFIRM BOOKING',
                class: 'quantum-btn-primary',
                onclick: "window.MarhamAI.showNotification('QUANTUM APPOINTMENT BOOKED!', 'success'); this.closest('.fixed').remove();"
            }
        ]);
    };
    
    window.deleteSlot = function(slotId) {
        if (confirm('DELETE QUANTUM SLOT?')) {
            window.MarhamAI.showNotification('QUANTUM SLOT DELETED', 'success');
        }
    };
    
    window.viewPatientDetails = function(patientName) {
        window.MarhamAI.showNotification(`VIEWING QUANTUM PATIENT: ${patientName}`, 'info');
    };
    
    // Initialize dashboard on page load
    document.addEventListener('DOMContentLoaded', () => {
        console.log('🚀 ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD LOADING...');
        
        const user = window.MarhamAI?.requireAuth?.('doctor');
        if (user) {
            console.log('👑 USER FOUND:', user);
            
            // Create dashboard instance
            window.doctorDashboard = new DoctorDashboard(user);
        } else {
            console.error('❌ NO USER FOUND - REDIRECTING');
            
            // Show error message
            window.MarhamAI.showNotification('DOCTOR AUTHENTICATION REQUIRED', 'error');
            
            // Redirect to login
            setTimeout(() => {
                window.location.href = '../login.html';
            }, 3000);
        }
    });
    
    // Export class
    window.DoctorDashboard = DoctorDashboard;
    
    console.log('👑 ULTRA PREMIUM PRO MAX+++ DOCTOR DASHBOARD LOADED');
    
})();