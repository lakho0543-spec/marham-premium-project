// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ CORE SYSTEM
(function() {
    'use strict';
    
    const MarhamAI = {
        
        // 🔐 AUTHENTICATION
        currentUser: null,
        
        // Initialize system
        async initialize() {
            try {
                console.log('🚀 Initializing Marham AI Ultra Premium Pro Max+++...');
                
                await this.checkAuth();
                this.setupGlobalListeners();
                
                console.log('✅ Marham AI initialized successfully');
                
            } catch (error) {
                console.error('Initialization error:', error);
            }
        },
        
        // Check authentication status
        async checkAuth() {
            try {
                const { data: { session }, error } = await window.supabase.auth.getSession();
                
                if (error) {
                    console.error('Session error:', error);
                    this.currentUser = null;
                    return;
                }
                
                if (session) {
                    console.log('✅ Session found, loading user profile...');
                    await this.loadUserProfile(session.user.id);
                } else {
                    console.log('ℹ️ No session found');
                    this.currentUser = null;
                }
                
            } catch (error) {
                console.error('Auth check error:', error);
                this.currentUser = null;
            }
        },
        
        // Load user profile
        async loadUserProfile(userId) {
            try {
                console.log(`👤 Loading profile for user ID: ${userId}`);
                
                const { data: profile, error } = await window.supabase
                    .from('profiles')
                    .select('*')
                    .eq('user_id', userId)
                    .single();
                
                if (error) {
                    console.warn('Profile not found, creating basic profile...', error);
                    
                    const { data: authData } = await window.supabase.auth.getUser();
                    
                    const { data: newProfile, error: createError } = await window.supabase
                        .from('profiles')
                        .insert([{
                            user_id: userId,
                            email: authData?.user?.email || 'user@example.com',
                            role: 'patient',
                            first_name: 'User',
                            last_name: '',
                            created_at: new Date().toISOString(),
                            updated_at: new Date().toISOString()
                        }])
                        .select()
                        .single();
                    
                    if (createError) {
                        console.error('Failed to create profile:', createError);
                        throw createError;
                    }
                    
                    this.currentUser = {
                        ...newProfile,
                        name: `${newProfile.first_name} ${newProfile.last_name}`
                    };
                    
                    console.log('✅ Created new profile:', this.currentUser);
                } else {
                    this.currentUser = {
                        ...profile,
                        name: `${profile.first_name} ${profile.last_name}`
                    };
                    
                    console.log('✅ Loaded existing profile:', this.currentUser);
                }
                
                localStorage.setItem('marham_user', JSON.stringify(this.currentUser));
                
            } catch (error) {
                console.error('❌ Profile load error:', error);
                
                try {
                    const { data: authData } = await window.supabase.auth.getUser();
                    if (authData?.user) {
                        this.currentUser = {
                            user_id: authData.user.id,
                            email: authData.user.email,
                            role: 'patient',
                            name: authData.user.user_metadata?.first_name || 'User',
                            first_name: authData.user.user_metadata?.first_name || 'User',
                            last_name: authData.user.user_metadata?.last_name || ''
                        };
                        localStorage.setItem('marham_user', JSON.stringify(this.currentUser));
                        console.log('✅ Created minimal user from auth data:', this.currentUser);
                    }
                } catch (authError) {
                    console.error('Failed to get auth data:', authError);
                }
            }
        },
        
        // Require authentication
        requireAuth(requiredRole = null) {
            const storedUser = localStorage.getItem('marham_user');
            if (storedUser && !this.currentUser) {
                try {
                    this.currentUser = JSON.parse(storedUser);
                    console.log('✅ Loaded user from localStorage:', this.currentUser);
                } catch (e) {
                    console.error('Failed to parse stored user:', e);
                }
            }
            
            if (!this.currentUser) {
                console.log('❌ No user found, redirecting to login');
                window.location.href = 'login.html';
                return null;
            }
            
            if (requiredRole && this.currentUser.role !== requiredRole) {
                console.log(`❌ Access denied. Required: ${requiredRole}, User has: ${this.currentUser.role}`);
                this.showNotification('Access denied. Insufficient permissions.', 'error');
                
                setTimeout(() => {
                    this.redirectToDashboard();
                }, 1500);
                
                return null;
            }
            
            return this.currentUser;
        },
        
        // 🔥 FIXED: Redirect to dashboard WITHOUT double folder
        redirectToDashboard() {
            console.log('🔄 Starting dashboard redirect...');
            
            let user = this.currentUser;
            
            if (!user) {
                const storedUser = localStorage.getItem('marham_user');
                if (storedUser) {
                    try {
                        user = JSON.parse(storedUser);
                        this.currentUser = user;
                        console.log('✅ Loaded user from localStorage:', user);
                    } catch (e) {
                        console.error('Failed to parse stored user:', e);
                        user = null;
                    }
                }
            }
            
            if (!user) {
                console.log('❌ No user data found, redirecting to login');
                window.location.href = 'login.html';
                return;
            }
            
            console.log('🎯 User role detected:', user.role);
            
            // 🔥 CRITICAL FIX: Check if we're already in dashboard folder
            const currentPath = window.location.pathname;
            console.log('📍 Current path:', currentPath);
            
            // If we're already in dashboard folder, use same-file redirect
            if (currentPath.includes('/dashboard/')) {
                console.log('⚠️ Already in dashboard folder, redirecting to correct dashboard file');
                
                if (user.role === 'doctor') {
                    window.location.href = 'doctor-dashboard.html';
                } else if (user.role === 'patient') {
                    window.location.href = 'patient-dashboard.html';
                } else if (user.role === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else {
                    window.location.href = 'patient-dashboard.html';
                }
            } else {
                // 🔥 NORMAL CASE: Go to dashboard folder from root
                console.log('➡️ Redirecting from root to dashboard folder');
                
                if (user.role === 'doctor') {
                    window.location.href = 'dashboard/doctor-dashboard.html';
                } else if (user.role === 'patient') {
                    window.location.href = 'dashboard/patient-dashboard.html';
                } else if (user.role === 'admin') {
                    window.location.href = 'dashboard/admin-dashboard.html';
                } else {
                    window.location.href = 'dashboard/patient-dashboard.html';
                }
            }
        },
        
        // 🔔 NOTIFICATION SYSTEM
        showNotification(message, type = 'info', duration = 5000) {
            const types = {
                success: { icon: 'fas fa-check-circle', class: 'notification-success', color: '#10b981' },
                error: { icon: 'fas fa-times-circle', class: 'notification-error', color: '#ef4444' },
                warning: { icon: 'fas fa-exclamation-triangle', class: 'notification-warning', color: '#f59e0b' },
                info: { icon: 'fas fa-info-circle', class: 'notification-info', color: '#3b82f6' }
            };
            
            const config = types[type] || types.info;
            
            document.querySelectorAll('.notification').forEach(n => n.remove());
            
            const notification = document.createElement('div');
            notification.className = `notification ${config.class} fixed top-4 right-4 z-9999 flex items-center gap-3 px-6 py-4 rounded-xl backdrop-blur-lg border border-white/10 shadow-2xl animate-slide-in`;
            notification.style.background = `linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)`;
            notification.style.borderLeft = `4px solid ${config.color}`;
            
            notification.innerHTML = `
                <i class="${config.icon} text-xl" style="color: ${config.color}"></i>
                <span class="text-white font-medium">${message}</span>
                <button class="ml-4 text-gray-400 hover:text-white transition-colors" onclick="this.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            document.body.appendChild(notification);
            
            if (duration > 0) {
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.style.opacity = '0';
                        notification.style.transform = 'translateX(100px)';
                        notification.style.transition = 'all 0.3s ease';
                        setTimeout(() => {
                            if (notification.parentElement) {
                                notification.remove();
                            }
                        }, 300);
                    }
                }, duration);
            }
            
            return notification;
        },
        
        // ⏳ LOADING SYSTEM
        showLoading(show, message = 'Loading...') {
            let loader = document.getElementById('globalLoader');
            
            if (!loader) {
                loader = document.createElement('div');
                loader.id = 'globalLoader';
                loader.className = 'fixed inset-0 z-9999 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-all duration-300';
                loader.innerHTML = `
                    <div class="text-center animate-pulse">
                        <div class="loading-spinner loading-spinner-lg mx-auto mb-6"></div>
                        <p class="text-white text-xl font-semibold tracking-wide">${message}</p>
                        <p class="text-gray-400 text-sm mt-2">Marham AI Quantum System</p>
                    </div>
                `;
                document.body.appendChild(loader);
                
                if (!document.querySelector('#loader-styles')) {
                    const style = document.createElement('style');
                    style.id = 'loader-styles';
                    style.textContent = `
                        .loading-spinner {
                            width: 60px;
                            height: 60px;
                            border: 4px solid rgba(99, 102, 241, 0.2);
                            border-top-color: #6366f1;
                            border-radius: 50%;
                            animation: spin 1s linear infinite;
                        }
                        .loading-spinner-lg {
                            width: 80px;
                            height: 80px;
                            border-width: 6px;
                        }
                        @keyframes spin {
                            to { transform: rotate(360deg); }
                        }
                        @keyframes slide-in {
                            from { transform: translateX(100px); opacity: 0; }
                            to { transform: translateX(0); opacity: 1; }
                        }
                        .animate-slide-in {
                            animation: slide-in 0.3s ease-out;
                        }
                    `;
                    document.head.appendChild(style);
                }
            }
            
            loader.style.display = show ? 'flex' : 'none';
            loader.style.opacity = show ? '1' : '0';
            loader.style.pointerEvents = show ? 'auto' : 'none';
        },
        
        // 🪟 MODAL SYSTEM
        showModal(title, content, buttons = []) {
            document.querySelectorAll('.modal-overlay').forEach(m => m.remove());
            
            const modal = document.createElement('div');
            modal.className = 'modal-overlay fixed inset-0 z-9999 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in';
            modal.innerHTML = `
                <div class="premium-card max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
                    <div class="flex items-center justify-between mb-6 p-6 border-b border-gray-800">
                        <h3 class="text-2xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">${title}</h3>
                        <button class="text-gray-400 hover:text-white text-xl transition-colors" onclick="this.closest('.modal-overlay').remove()">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="p-6">
                        ${content}
                    </div>
                    ${buttons.length > 0 ? `
                        <div class="flex justify-end gap-3 p-6 border-t border-gray-800">
                            ${buttons.map(btn => `
                                <button class="${btn.class}" onclick="${btn.onclick}">
                                    ${btn.text}
                                </button>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
            
            document.body.appendChild(modal);
            
            const closeHandler = (e) => {
                if (e.key === 'Escape') {
                    modal.remove();
                    document.removeEventListener('keydown', closeHandler);
                }
            };
            
            document.addEventListener('keydown', closeHandler);
            
            return modal;
        },
        
        // 📊 FORMAT FUNCTIONS
        formatDate(dateString) {
            if (!dateString) return 'N/A';
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        },
        
        formatDateTime(dateString) {
            if (!dateString) return 'N/A';
            const date = new Date(dateString);
            return date.toLocaleString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        },
        
        formatCurrency(amount) {
            if (!amount && amount !== 0) return '$0.00';
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(amount);
        },
        
        // 🎪 GLOBAL EVENT LISTENERS
        setupGlobalListeners() {
            // Logout button
            document.addEventListener('click', (e) => {
                if (e.target.closest('[data-logout]')) {
                    e.preventDefault();
                    window.AuthSystem.logout();
                }
            });
            
            // Demo login buttons
            document.addEventListener('click', (e) => {
                if (e.target.closest('[data-demo-login]')) {
                    e.preventDefault();
                    const role = e.target.closest('[data-demo-login]').dataset.demoLogin;
                    console.log(`🎪 Demo login for role: ${role}`);
                    window.AuthSystem.demoLogin(role);
                }
            });
            
            // Back to top button
            window.addEventListener('scroll', () => {
                const backToTop = document.getElementById('backToTop');
                if (backToTop) {
                    backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
                }
            });
            
            // Add back to top button if not exists
            if (!document.getElementById('backToTop')) {
                const backToTopBtn = document.createElement('button');
                backToTopBtn.id = 'backToTop';
                backToTopBtn.className = 'fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-br from-primary to-purple-500 text-white rounded-full shadow-lg hover:scale-110 transition-all duration-300 hidden';
                backToTopBtn.innerHTML = '<i class="fas fa-arrow-up text-lg"></i>';
                backToTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
                document.body.appendChild(backToTopBtn);
            }
        },
        
        // 🎯 UTILITY FUNCTIONS
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },
        
        throttle(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },
        
        // 🔄 RELOAD USER DATA
        async reloadUserData() {
            try {
                const { data: { session } } = await window.supabase.auth.getSession();
                if (session) {
                    await this.loadUserProfile(session.user.id);
                }
            } catch (error) {
                console.error('Reload user data error:', error);
            }
        },
        
        // 🧹 CLEANUP
        cleanup() {
            this.currentUser = null;
            localStorage.removeItem('marham_user');
            console.log('🧹 System cleanup completed');
        }
    };
    
    // Make available globally
    window.MarhamAI = MarhamAI;
    
    // Initialize on load
    document.addEventListener('DOMContentLoaded', () => {
        window.MarhamAI.initialize();
    });
    
    console.log('🚀 Marham AI Core Ultra Premium Pro Max+++ loaded');
    
})();