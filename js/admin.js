// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ ADMIN DASHBOARD
(function() {
    'use strict';
    
    class AdminDashboard {
        constructor(user) {
            this.user = user;
            this.initialize();
        }
        
        async initialize() {
            try {
                console.log('👑 Initializing Admin Dashboard...');
                
                // Load dashboard data
                await this.loadDashboardData();
                
                // Initialize charts
                this.initCharts();
                
                // Setup real-time updates
                this.setupRealtime();
                
                // Setup event listeners
                this.setupEventListeners();
                
                // Update UI
                this.updateUI();
                
                console.log('✅ Admin Dashboard initialized successfully');
                
            } catch (error) {
                console.error('Admin dashboard initialization error:', error);
                window.MarhamAI.showNotification('Failed to initialize dashboard', 'error');
            }
        }
        
        async loadDashboardData() {
            try {
                window.MarhamAI.showLoading(true, 'Loading admin dashboard...');
                
                await Promise.all([
                    this.loadStats(),
                    this.loadPendingVerifications(),
                    this.loadRecentActivity(),
                    this.loadSystemMetrics()
                ]);
                
            } catch (error) {
                console.error('Dashboard data load error:', error);
                throw error;
            } finally {
                window.MarhamAI.showLoading(false);
            }
        }
        
        async loadStats() {
            try {
                const promises = [
                    // Total users count
                    window.supabase
                        .from('profiles')
                        .select('id', { count: 'exact' }),
                    
                    // Pending verifications count
                    window.supabase
                        .from('doctor_profiles')
                        .select('id', { count: 'exact' })
                        .eq('verification_status', 'pending'),
                    
                    // Today's appointments count
                    window.supabase
                        .from('appointments')
                        .select('id', { count: 'exact' })
                        .eq('appointment_date', new Date().toISOString().split('T')[0]),
                    
                    // System health (simulated)
                    Promise.resolve({ data: 98 })
                ];
                
                const [
                    totalUsersRes,
                    pendingVerificationsRes,
                    todaysAppointmentsRes,
                    systemHealthRes
                ] = await Promise.all(promises);
                
                // Update UI
                this.updateStatsUI({
                    totalUsers: totalUsersRes.count || 0,
                    pendingVerifications: pendingVerificationsRes.count || 0,
                    todaysAppointments: todaysAppointmentsRes.count || 0,
                    systemHealth: systemHealthRes.data
                });
                
            } catch (error) {
                console.error('Stats load error:', error);
            }
        }
        
        async loadPendingVerifications() {
            try {
                const { data: doctors, error } = await window.supabase
                    .from('doctor_profiles')
                    .select(`
                        *,
                        profiles(
                            first_name,
                            last_name,
                            email,
                            phone
                        )
                    `)
                    .eq('verification_status', 'pending')
                    .order('created_at', { ascending: false })
                    .limit(5);
                
                if (error) throw error;
                
                this.renderPendingVerifications(doctors);
                
            } catch (error) {
                console.error('Pending verifications load error:', error);
                this.renderPendingVerifications([]);
            }
        }
        
        async loadRecentActivity() {
            try {
                const { data: logs, error } = await window.supabase
                    .from('admin_actions_log')
                    .select(`
                        *,
                        profiles(
                            first_name,
                            last_name
                        )
                    `)
                    .order('created_at', { ascending: false })
                    .limit(5);
                
                if (error) throw error;
                
                this.renderRecentActivity(logs);
                
            } catch (error) {
                console.error('Recent activity load error:', error);
                this.renderRecentActivity([]);
            }
        }
        
        async loadSystemMetrics() {
            try {
                // Load various system metrics
                const metrics = await this.calculateSystemMetrics();
                this.renderSystemMetrics(metrics);
                
            } catch (error) {
                console.error('System metrics load error:', error);
            }
        }
        
        // 🎨 UI RENDERING FUNCTIONS
        
        updateStatsUI(stats) {
            // Update stats cards
            const elements = {
                'totalUsers': stats.totalUsers.toLocaleString(),
                'pendingVerifications': stats.pendingVerifications,
                'todaysAppointments': stats.todaysAppointments,
                'systemHealth': `${stats.systemHealth}%`
            };
            
            Object.keys(elements).forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.textContent = elements[id];
                }
            });
        }
        
        renderPendingVerifications(doctors) {
            const container = document.getElementById('pendingVerificationsList');
            if (!container) return;
            
            if (!doctors || doctors.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-8">
                        <i class="fas fa-user-check text-4xl text-gray-600 mb-3"></i>
                        <p class="text-gray-400">No pending verifications</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = doctors.map(doctor => {
                const profile = doctor.profiles;
                const createdAt = new Date(doctor.created_at);
                
                return `
                    <div class="flex items-center justify-between p-4 hover:bg-gray-800/30 rounded-xl transition-colors">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-gradient-premium rounded-xl flex items-center justify-center">
                                <i class="fas fa-user-md text-xl text-white"></i>
                            </div>
                            <div>
                                <h4 class="font-semibold">Dr. ${profile.first_name} ${profile.last_name}</h4>
                                <p class="text-sm text-gray-400">${doctor.specialization}</p>
                                <div class="flex items-center gap-3 mt-1">
                                    <span class="text-xs text-gray-500">
                                        <i class="fas fa-envelope mr-1"></i>${profile.email}
                                    </span>
                                    <span class="text-xs text-gray-500">
                                        <i class="fas fa-calendar mr-1"></i>${createdAt.toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="verifyDoctor('${doctor.id}', 'approved')" 
                                    class="px-3 py-1 bg-success/20 text-success text-sm rounded-lg hover:bg-success/30">
                                Approve
                            </button>
                            <button onclick="verifyDoctor('${doctor.id}', 'rejected')" 
                                    class="px-3 py-1 bg-danger/20 text-danger text-sm rounded-lg hover:bg-danger/30">
                                Reject
                            </button>
                            <button onclick="viewDoctorDetails('${doctor.id}')" 
                                    class="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded-lg hover:bg-gray-700">
                                View
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        renderRecentActivity(logs) {
            const container = document.getElementById('recentActivity');
            if (!container) return;
            
            if (!logs || logs.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-8">
                        <i class="fas fa-clipboard-list text-4xl text-gray-600 mb-3"></i>
                        <p class="text-gray-400">No recent activity</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = logs.map(log => {
                const time = new Date(log.created_at);
                const admin = log.profiles;
                
                return `
                    <div class="flex items-start gap-3 p-3 hover:bg-gray-800/30 rounded-lg transition-colors">
                        <div class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                            <i class="fas fa-history text-primary"></i>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium">${log.action_type}</p>
                            <p class="text-sm text-gray-400">
                                ${log.target_entity}: ${log.target_id?.substring(0, 8)}...
                            </p>
                            <p class="text-xs text-gray-500 mt-1">
                                By ${admin?.first_name || 'System'} • 
                                ${time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                `;
            }).join('');
        }
        
        renderSystemMetrics(metrics) {
            const container = document.getElementById('systemMetrics');
            if (!container) return;
            
            container.innerHTML = `
                <div class="space-y-4">
                    ${Object.entries(metrics).map(([key, value]) => `
                        <div class="flex items-center justify-between">
                            <span class="text-gray-400">${this.formatMetricName(key)}</span>
                            <div class="flex items-center gap-2">
                                <span class="font-semibold">${value.value}</span>
                                <span class="text-xs px-2 py-1 rounded-full ${value.trend === 'up' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}">
                                    ${value.trend === 'up' ? '↗' : '↘'} ${value.change}
                                </span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        // 📊 CHARTS
        
        initCharts() {
            this.initUserGrowthChart();
        }
        
        initUserGrowthChart() {
            const ctx = document.getElementById('userGrowthChart');
            if (!ctx) return;
            
            new Chart(ctx.getContext('2d'), {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                    datasets: [
                        {
                            label: 'Patients',
                            data: [120, 145, 180, 210, 250, 290, 340, 400, 460, 520, 590, 670],
                            borderColor: '#6366f1',
                            backgroundColor: 'rgba(99, 102, 241, 0.1)',
                            borderWidth: 3,
                            fill: true,
                            tension: 0.4
                        },
                        {
                            label: 'Doctors',
                            data: [15, 18, 22, 25, 28, 32, 36, 40, 45, 50, 56, 62],
                            borderColor: '#10b981',
                            backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            borderWidth: 3,
                            fill: true,
                            tension: 0.4
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: { color: '#9ca3af' }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(255, 255, 255, 0.1)' },
                            ticks: { color: '#9ca3af' }
                        },
                        x: {
                            grid: { color: 'rgba(255, 255, 255, 0.1)' },
                            ticks: { color: '#9ca3af' }
                        }
                    }
                }
            });
        }
        
        // 🔧 UTILITY FUNCTIONS
        
        async calculateSystemMetrics() {
            // Calculate various system metrics
            const today = new Date();
            const lastMonth = new Date();
            lastMonth.setMonth(lastMonth.getMonth() - 1);
            
            // Get user growth
            const { count: currentUsers } = await window.supabase
                .from('profiles')
                .select('id', { count: 'exact' });
            
            const { count: lastMonthUsers } = await window.supabase
                .from('profiles')
                .select('id', { count: 'exact' })
                .lt('created_at', lastMonth.toISOString());
            
            const userGrowth = currentUsers - lastMonthUsers;
            const userGrowthPercent = lastMonthUsers > 0 ? ((userGrowth / lastMonthUsers) * 100).toFixed(1) : '100';
            
            // Get appointment growth
            const { count: currentAppointments } = await window.supabase
                .from('appointments')
                .select('id', { count: 'exact' })
                .gte('created_at', today.toISOString().split('T')[0]);
            
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            const { count: yesterdayAppointments } = await window.supabase
                .from('appointments')
                .select('id', { count: 'exact' })
                .gte('created_at', yesterday.toISOString().split('T')[0])
                .lt('created_at', today.toISOString().split('T')[0]);
            
            const appointmentGrowth = yesterdayAppointments > 0 ? 
                ((currentAppointments - yesterdayAppointments) / yesterdayAppointments * 100).toFixed(1) : '0';
            
            return {
                userGrowth: {
                    value: `${userGrowth} new users`,
                    trend: userGrowth > 0 ? 'up' : 'down',
                    change: `${Math.abs(userGrowthPercent)}%`
                },
                appointmentGrowth: {
                    value: `${currentAppointments} today`,
                    trend: currentAppointments > yesterdayAppointments ? 'up' : 'down',
                    change: `${Math.abs(appointmentGrowth)}%`
                },
                revenueGrowth: {
                    value: '$12,450',
                    trend: 'up',
                    change: '15%'
                },
                engagementRate: {
                    value: '78%',
                    trend: 'up',
                    change: '5%'
                }
            };
        }
        
        formatMetricName(key) {
            const names = {
                userGrowth: 'User Growth',
                appointmentGrowth: 'Appointment Growth',
                revenueGrowth: 'Revenue Growth',
                engagementRate: 'Engagement Rate'
            };
            return names[key] || key;
        }
        
        // 📡 REALTIME UPDATES
        
        setupRealtime() {
            this.setupRealtimeSubscriptions();
        }
        
        setupRealtimeSubscriptions() {
            // Doctor verification updates
            const verificationsChannel = window.supabase
                .channel('admin_verifications_realtime')
                .on('postgres_changes', {
                    event: '*',
                    schema: 'public',
                    table: 'doctor_profiles',
                    filter: 'verification_status=eq.pending'
                }, (payload) => {
                    console.log('Verification real-time update:', payload);
                    this.handleRealtimeUpdate(payload);
                })
                .subscribe();
            
            // Admin actions logs
            const logsChannel = window.supabase
                .channel('admin_logs_realtime')
                .on('postgres_changes', {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'admin_actions_log'
                }, (payload) => {
                    console.log('New admin action:', payload);
                    this.handleRealtimeUpdate(payload);
                })
                .subscribe();
            
            // Store channels
            this.channels = [verificationsChannel, logsChannel];
        }
        
        handleRealtimeUpdate(payload) {
            switch (payload.table) {
                case 'doctor_profiles':
                    this.loadPendingVerifications();
                    this.loadStats();
                    break;
                case 'admin_actions_log':
                    this.loadRecentActivity();
                    break;
            }
        }
        
        // 🎪 EVENT HANDLERS
        
        setupEventListeners() {
            this.setupDashboardEvents();
        }
        
        setupDashboardEvents() {
            // Refresh button
            const refreshBtn = document.getElementById('refreshDashboard');
            if (refreshBtn) {
                refreshBtn.addEventListener('click', () => this.refreshDashboard());
            }
        }
        
        async refreshDashboard() {
            try {
                await this.loadDashboardData();
                window.MarhamAI.showNotification('Dashboard refreshed!', 'success');
            } catch (error) {
                console.error('Refresh error:', error);
                window.MarhamAI.showNotification('Refresh failed', 'error');
            }
        }
        
        // 🎨 UI UPDATES
        
        updateUI() {
            // Update admin info
            this.updateAdminInfo();
            
            // Update last login
            this.updateLastLogin();
        }
        
        updateAdminInfo() {
            // Update admin name
            const adminNameElements = document.querySelectorAll('[id*="adminName"], [id*="welcomeAdminName"]');
            adminNameElements.forEach(el => {
                el.textContent = this.user.name;
            });
            
            // Update admin initial
            const adminInitialElements = document.querySelectorAll('[id*="adminInitial"]');
            adminInitialElements.forEach(el => {
                el.textContent = this.user.name.charAt(0).toUpperCase();
            });
        }
        
        updateLastLogin() {
            const lastLoginElement = document.getElementById('lastLogin');
            if (lastLoginElement) {
                const now = new Date();
                lastLoginElement.textContent = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            }
        }
        
        // 🧹 CLEANUP
        
        cleanup() {
            // Unsubscribe from real-time channels
            if (this.channels) {
                this.channels.forEach(channel => {
                    window.supabase.removeChannel(channel);
                });
            }
        }
    }
    
    // 🌟 GLOBAL FUNCTIONS
    
    window.verifyDoctor = async function(doctorId, status) {
        const confirmed = confirm(`Are you sure you want to ${status} this doctor?`);
        if (!confirmed) return;
        
        try {
            window.MarhamAI.showLoading(true, 'Processing verification...');
            
            const { error } = await window.supabase
                .from('doctor_profiles')
                .update({
                    verification_status: status,
                    verified_at: status === 'verified' ? new Date().toISOString() : null,
                    verified_by: window.adminDashboard?.user?.profile_id
                })
                .eq('id', doctorId);
            
            if (error) throw error;
            
            // Log the action
            await window.supabase
                .from('admin_actions_log')
                .insert([{
                    admin_id: window.adminDashboard?.user?.profile_id,
                    action_type: `doctor_${status}`,
                    target_entity: 'doctor_profiles',
                    target_id: doctorId,
                    created_at: new Date().toISOString()
                }]);
            
            // Send notification to doctor
            const { data: doctor } = await window.supabase
                .from('doctor_profiles')
                .select('profile_id')
                .eq('id', doctorId)
                .single();
            
            if (doctor) {
                await window.supabase
                    .from('notifications')
                    .insert([{
                        user_id: doctor.profile_id,
                        type: 'system_alert',
                        title: 'Verification Status Updated',
                        message: `Your verification has been ${status}. ${status === 'verified' ? 'You can now start accepting patients.' : 'Please contact admin for more information.'}`,
                        created_at: new Date().toISOString()
                    }]);
            }
            
            window.MarhamAI.showNotification(`Doctor ${status} successfully!`, 'success');
            
            // Refresh dashboard
            if (window.adminDashboard) {
                await window.adminDashboard.loadPendingVerifications();
                await window.adminDashboard.loadStats();
            }
            
        } catch (error) {
            console.error('Verify doctor error:', error);
            window.MarhamAI.showNotification('Failed to update verification', 'error');
        } finally {
            window.MarhamAI.showLoading(false);
        }
    };
    
    window.viewDoctorDetails = async function(doctorId) {
        try {
            window.MarhamAI.showLoading(true, 'Loading doctor details...');
            
            const { data: doctor, error } = await window.supabase
                .from('doctor_profiles')
                .select(`
                    *,
                    profiles(
                        first_name,
                        last_name,
                        email,
                        phone,
                        address,
                        city,
                        country
                    )
                `)
                .eq('id', doctorId)
                .single();
            
            if (error) throw error;
            
            showDoctorDetailsModal(doctor);
            
        } catch (error) {
            console.error('View doctor error:', error);
            window.MarhamAI.showNotification('Failed to load doctor details', 'error');
        } finally {
            window.MarhamAI.showLoading(false);
        }
    };
    
    function showDoctorDetailsModal(doctor) {
        const profile = doctor.profiles;
        
        const modalContent = `
            <div class="space-y-6">
                <div class="flex items-center gap-4">
                    <div class="w-16 h-16 bg-gradient-premium rounded-xl flex items-center justify-center">
                        <i class="fas fa-user-md text-2xl text-white"></i>
                    </div>
                    <div>
                        <h4 class="text-xl font-bold">Dr. ${profile.first_name} ${profile.last_name}</h4>
                        <p class="text-gray-400">${doctor.specialization}</p>
                        <div class="flex items-center gap-3 mt-1">
                            <span class="text-sm text-gray-500">
                                <i class="fas fa-envelope mr-1"></i>${profile.email}
                            </span>
                            <span class="text-sm text-gray-500">
                                <i class="fas fa-phone mr-1"></i>${profile.phone}
                            </span>
                        </div>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div class="premium-card p-4">
                        <p class="text-sm text-gray-500">License Number</p>
                        <p class="font-semibold">${doctor.license_number}</p>
                    </div>
                    <div class="premium-card p-4">
                        <p class="text-sm text-gray-500">Experience</p>
                        <p class="font-semibold">${doctor.experience_years} years</p>
                    </div>
                    <div class="premium-card p-4">
                        <p class="text-sm text-gray-500">Consultation Fee</p>
                        <p class="font-semibold">$${doctor.consultation_fee}</p>
                    </div>
                    <div class="premium-card p-4">
                        <p class="text-sm text-gray-500">Status</p>
                        <span class="badge ${doctor.verification_status === 'pending' ? 'badge-warning' : 
                                          doctor.verification_status === 'verified' ? 'badge-success' : 'badge-danger'}">
                            ${doctor.verification_status}
                        </span>
                    </div>
                </div>
                
                ${doctor.about_me ? `
                    <div>
                        <h5 class="font-semibold mb-2">About</h5>
                        <p class="text-gray-300">${doctor.about_me}</p>
                    </div>
                ` : ''}
                
                ${doctor.qualifications && doctor.qualifications.length > 0 ? `
                    <div>
                        <h5 class="font-semibold mb-2">Qualifications</h5>
                        <div class="space-y-2">
                            ${doctor.qualifications.map(q => `
                                <div class="premium-card p-3">
                                    <p class="font-medium">${q.degree}</p>
                                    <p class="text-sm text-gray-400">${q.year}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${doctor.hospital_affiliation ? `
                    <div>
                        <h5 class="font-semibold mb-2">Hospital Affiliation</h5>
                        <p class="text-gray-300">${doctor.hospital_affiliation}</p>
                    </div>
                ` : ''}
                
                ${doctor.clinic_address ? `
                    <div>
                        <h5 class="font-semibold mb-2">Clinic Address</h5>
                        <p class="text-gray-300">${doctor.clinic_address}</p>
                    </div>
                ` : ''}
                
                <div class="flex justify-end gap-3 pt-4 border-t border-gray-800">
                    <button onclick="this.closest('.fixed').remove()" 
                            class="btn-outline">
                        Close
                    </button>
                    ${doctor.verification_status === 'pending' ? `
                        <button onclick="verifyDoctor('${doctor.id}', 'approved')" 
                                class="btn-primary">
                            Approve
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
        
        window.MarhamAI.showModal('Doctor Details', modalContent);
    }
    
    // Initialize dashboard on page load
    document.addEventListener('DOMContentLoaded', () => {
        const user = window.MarhamAI.requireAuth('admin');
        if (user) {
            window.adminDashboard = new AdminDashboard(user);
        }
    });
    
    // Export class
    window.AdminDashboard = AdminDashboard;
    
    console.log('👑 Admin Dashboard Ultra Premium Pro Max+++ loaded');
    
})();