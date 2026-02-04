// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ MEDICAL RECORDS
(function() {
    'use strict';
    
    class MedicalRecords {
        constructor(user) {
            this.user = user;
            this.records = [];
            this.filteredRecords = [];
            this.currentPage = 0;
            this.pageSize = 12;
            this.viewMode = 'grid';
            this.filters = {};
            this.selectedRecord = null;
            this.isAnimating = false;
            this.initialize();
        }
        
        async initialize() {
            try {
                console.log('🚀 Initializing Medical Records Pro Max+++...');
                
                // Show quantum loading
                this.showQuantumLoading(true, 'Initializing Quantum Interface...');
                
                // Load medical records with dramatic entrance
                setTimeout(async () => {
                    await this.loadMedicalRecords();
                    
                    // Setup event listeners
                    this.setupEventListeners();
                    
                    // Setup drag and drop
                    this.setupDragAndDrop();
                    
                    // Add entrance animations
                    this.animateEntrance();
                    
                    console.log('✅ Medical Records initialized successfully');
                    this.showQuantumLoading(false);
                    
                }, 2000);
                
            } catch (error) {
                console.error('Medical records initialization error:', error);
                window.MarhamAI.showNotification('Failed to initialize medical records', 'error');
                this.showQuantumLoading(false);
            }
        }
        
        async loadMedicalRecords() {
            try {
                this.showLoading(true);
                
                // Add loading animation
                this.animateLoadingStart();
                
                const { data: records, error } = await window.supabase
                    .from('medical_records')
                    .select(`
                        *,
                        doctor_profiles(
                            profiles(
                                first_name,
                                last_name,
                                specialization,
                                avatar_url
                            )
                        ),
                        appointments(
                            appointment_date,
                            symptoms,
                            diagnosis
                        )
                    `)
                    .eq('patient_id', this.user.profile_id)
                    .order('created_at', { ascending: false });
                
                if (error) throw error;
                
                this.records = records || [];
                this.filteredRecords = [...this.records];
                
                // Update stats with animation
                await this.updateStats();
                
                // Render records with animation
                await this.renderRecords();
                
                // Check for shared records
                await this.loadSharedRecords();
                
                // Add success animation
                this.animateLoadingComplete();
                
            } catch (error) {
                console.error('Load medical records error:', error);
                this.showNoRecords();
                this.animateLoadingError();
            } finally {
                this.showLoading(false);
            }
        }
        
        async loadSharedRecords() {
            try {
                const { data: shared, error } = await window.supabase
                    .from('shared_medical_records')
                    .select(`
                        *,
                        medical_records(*),
                        doctors:profiles!shared_medical_records_doctor_id_fkey(
                            first_name,
                            last_name,
                            specialization
                        )
                    `)
                    .eq('patient_id', this.user.profile_id)
                    .eq('is_active', true);
                
                if (error) throw error;
                
                if (shared && shared.length > 0) {
                    this.showSharedRecordsNotification(shared.length);
                }
                
            } catch (error) {
                console.error('Load shared records error:', error);
            }
        }
        
        async updateStats() {
            return new Promise(resolve => {
                const stats = {
                    total: this.records.length,
                    prescriptions: this.records.filter(r => r.record_type === 'prescription').length,
                    lab_reports: this.records.filter(r => r.record_type === 'lab_report').length,
                    scans: this.records.filter(r => r.record_type === 'scan').length,
                    doctor_notes: this.records.filter(r => r.record_type === 'doctor_notes').length,
                    verified: this.records.filter(r => r.status === 'verified').length
                };
                
                // Animate counter updates
                this.animateCounter('totalRecords', stats.total);
                this.animateCounter('prescriptionCount', stats.prescriptions);
                this.animateCounter('labReportCount', stats.lab_reports);
                this.animateCounter('scanCount', stats.scans);
                
                // Update dashboard stats
                this.updateDashboardStats(stats);
                
                // Add particle effects to stats cards
                this.addStatsParticles();
                
                resolve();
            });
        }
        
        animateCounter(elementId, targetValue) {
            const element = document.getElementById(elementId);
            if (!element) return;
            
            const current = parseInt(element.textContent) || 0;
            const diff = targetValue - current;
            const duration = 1000;
            const steps = 60;
            const increment = diff / steps;
            let currentStep = 0;
            
            const timer = setInterval(() => {
                currentStep++;
                const value = current + (increment * currentStep);
                element.textContent = Math.round(value);
                
                // Add animation class every few steps
                if (currentStep % 10 === 0) {
                    element.classList.add('animate__animated', 'animate__pulse');
                    setTimeout(() => {
                        element.classList.remove('animate__animated', 'animate__pulse');
                    }, 300);
                }
                
                if (currentStep >= steps) {
                    element.textContent = targetValue;
                    clearInterval(timer);
                    
                    // Final animation
                    element.classList.add('animate__animated', 'animate__bounce');
                    setTimeout(() => {
                        element.classList.remove('animate__animated', 'animate__bounce');
                    }, 1000);
                }
            }, duration / steps);
        }
        
        updateDashboardStats(stats) {
            const dashboardStats = document.querySelectorAll('.stat-card');
            if (dashboardStats.length >= 4) {
                // Update verification stats
                const verifiedPercentage = stats.total > 0 ? Math.round((stats.verified / stats.total) * 100) : 0;
                const statElement = dashboardStats[0].querySelector('p:last-child');
                if (statElement) {
                    this.animateTextChange(statElement, `${verifiedPercentage}% verified`);
                }
            }
        }
        
        animateTextChange(element, newText) {
            element.classList.add('animate__animated', 'animate__fadeOut');
            setTimeout(() => {
                element.textContent = newText;
                element.classList.remove('animate__fadeOut');
                element.classList.add('animate__fadeIn');
                setTimeout(() => {
                    element.classList.remove('animate__animated', 'animate__fadeIn');
                }, 500);
            }, 300);
        }
        
        addStatsParticles() {
            const statsCards = document.querySelectorAll('.quantum-card');
            statsCards.forEach((card, index) => {
                // Add holographic effect
                card.classList.add('hologram-card');
                
                // Add floating particles
                this.createCardParticles(card, index);
            });
        }
        
        createCardParticles(card, index) {
            const particles = 5;
            for (let i = 0; i < particles; i++) {
                const particle = document.createElement('div');
                particle.className = 'quantum-particle';
                particle.style.width = Math.random() * 4 + 'px';
                particle.style.height = particle.style.width;
                particle.style.background = `hsl(${index * 60 + i * 20}, 100%, 70%)`;
                particle.style.animationDelay = Math.random() * 5 + 's';
                card.appendChild(particle);
            }
        }
        
        renderRecords() {
            return new Promise(resolve => {
                // Add transition animation
                this.animateViewTransition().then(() => {
                    switch (this.viewMode) {
                        case 'grid':
                            this.renderGridView();
                            break;
                        case 'list':
                            this.renderListView();
                            break;
                        case 'timeline':
                            this.renderTimelineView();
                            break;
                    }
                    
                    this.updateLoadMoreButton();
                    resolve();
                });
            });
        }
        
        animateViewTransition() {
            return new Promise(resolve => {
                if (this.isAnimating) {
                    resolve();
                    return;
                }
                
                this.isAnimating = true;
                
                // Get current view container
                let currentView;
                switch (this.viewMode) {
                    case 'grid':
                        currentView = document.getElementById('recordsGridView');
                        break;
                    case 'list':
                        currentView = document.getElementById('recordsListView');
                        break;
                    case 'timeline':
                        currentView = document.getElementById('recordsTimelineView');
                        break;
                }
                
                if (currentView && currentView.style.display !== 'none') {
                    // Fade out current view
                    currentView.classList.add('animate__animated', 'animate__fadeOut');
                    
                    setTimeout(() => {
                        resolve();
                        this.isAnimating = false;
                    }, 300);
                } else {
                    resolve();
                    this.isAnimating = false;
                }
            });
        }
        
        renderGridView() {
            const container = document.getElementById('recordsGridView');
            const listView = document.getElementById('recordsListView');
            const timelineView = document.getElementById('recordsTimelineView');
            
            if (!container) return;
            
            // Show grid, hide others
            container.style.display = 'grid';
            container.classList.remove('animate__fadeOut');
            container.classList.add('animate__animated', 'animate__fadeIn');
            
            if (listView) {
                listView.classList.add('hidden');
                listView.classList.remove('animate__animated', 'animate__fadeIn', 'animate__fadeOut');
            }
            if (timelineView) {
                timelineView.classList.add('hidden');
                timelineView.classList.remove('animate__animated', 'animate__fadeIn', 'animate__fadeOut');
            }
            
            // Calculate pagination
            const startIndex = this.currentPage * this.pageSize;
            const endIndex = startIndex + this.pageSize;
            const recordsToShow = this.filteredRecords.slice(startIndex, endIndex);
            
            if (recordsToShow.length === 0) {
                this.showNoRecords();
                return;
            }
            
            // Hide loading and no records
            document.getElementById('loadingRecords').style.display = 'none';
            document.getElementById('noRecordsFound').classList.add('hidden');
            
            // Create cards with staggered animation
            container.innerHTML = '';
            recordsToShow.forEach((record, index) => {
                setTimeout(() => {
                    const card = this.createRecordCard(record, index);
                    const cardElement = this.stringToHTML(card);
                    container.appendChild(cardElement);
                    
                    // Add entrance animation
                    cardElement.classList.add('animate__animated', 'animate__fadeInUp');
                    cardElement.style.animationDelay = `${index * 0.05}s`;
                    
                    // Add hover effect
                    this.addCardHoverEffects(cardElement);
                    
                }, index * 50);
            });
        }
        
        stringToHTML(str) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(str, 'text/html');
            return doc.body.firstChild;
        }
        
        addCardHoverEffects(cardElement) {
            cardElement.addEventListener('mouseenter', () => {
                cardElement.classList.add('animate__animated', 'animate__pulse');
                cardElement.style.transform = 'translateY(-8px) scale(1.02)';
                
                // Add quantum ripple effect
                this.createRippleEffect(cardElement);
            });
            
            cardElement.addEventListener('mouseleave', () => {
                cardElement.classList.remove('animate__animated', 'animate__pulse');
                cardElement.style.transform = '';
            });
        }
        
        createRippleEffect(element) {
            const ripple = document.createElement('div');
            ripple.className = 'quantum-ripple';
            element.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentElement === element) {
                    element.removeChild(ripple);
                }
            }, 2000);
        }
        
        createRecordCard(record, index) {
            const recordType = record.record_type;
            const date = new Date(record.record_date || record.created_at);
            const doctor = record.doctor_profiles?.profiles || {};
            const status = record.status || 'pending';
            const tags = record.tags || [];
            
            return `
                <div class="record-card quantum-card rounded-3xl p-8 hover-lift" 
                     style="animation-delay: ${index * 0.05}s">
                    <!-- Header -->
                    <div class="flex items-start justify-between mb-6">
                        <div class="record-icon ${this.getRecordIconClass(recordType)}">
                            <i class="${this.getRecordIcon(recordType)}"></i>
                        </div>
                        <div class="flex items-center space-x-2">
                            <span class="status-badge ${status === 'verified' ? 'status-verified' : 'status-pending'}">
                                <i class="fas fa-circle text-xs mr-1"></i>
                                ${status}
                            </span>
                            <button onclick="window.medicalRecords.showRecordActions('${record.id}')" 
                                  class="text-gray-400 hover:text-white cursor-pointer cyber-tooltip" data-tooltip="More Options">
                                <i class="fas fa-ellipsis-v"></i>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Content -->
                    <h3 class="text-xl font-bold mb-3 truncate" title="${record.title}">
                        ${record.title}
                    </h3>
                    
                    ${record.description ? `
                        <p class="text-gray-400 text-sm mb-6 line-clamp-2">
                            ${record.description}
                        </p>
                    ` : ''}
                    
                    <!-- Metadata -->
                    <div class="space-y-4 mb-6">
                        <div class="flex items-center text-sm">
                            <i class="far fa-calendar w-6 text-center mr-3 text-blue-400"></i>
                            <span class="text-gray-300">${date.toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                            })}</span>
                        </div>
                        
                        ${doctor.first_name ? `
                            <div class="flex items-center text-sm">
                                <i class="fas fa-user-md w-6 text-center mr-3 text-green-400"></i>
                                <span class="text-gray-300">Dr. ${doctor.first_name} ${doctor.last_name}</span>
                            </div>
                        ` : ''}
                        
                        ${record.file_size ? `
                            <div class="flex items-center text-sm">
                                <i class="fas fa-file w-6 text-center mr-3 text-purple-400"></i>
                                <span class="text-gray-300">${this.formatFileSize(record.file_size)}</span>
                            </div>
                        ` : ''}
                    </div>
                    
                    <!-- Tags -->
                    ${tags.length > 0 ? `
                        <div class="flex flex-wrap gap-2 mb-6">
                            ${tags.slice(0, 3).map(tag => `
                                <span class="quantum-chip">${tag}</span>
                            `).join('')}
                            ${tags.length > 3 ? `
                                <span class="quantum-chip">
                                    +${tags.length - 3} more
                                </span>
                            ` : ''}
                        </div>
                    ` : ''}
                    
                    <!-- Actions -->
                    <div class="flex justify-between pt-6 border-t border-gray-800/50">
                        <button onclick="window.viewRecordDetails('${record.id}')" 
                                class="cyber-btn text-blue-400 hover:text-blue-300 font-medium flex items-center">
                            <i class="fas fa-eye mr-2"></i> View
                        </button>
                        ${record.file_url ? `
                            <a href="${record.file_url}" 
                               target="_blank" 
                               class="cyber-btn text-gray-400 hover:text-white flex items-center"
                               onclick="event.stopPropagation()">
                                <i class="fas fa-download mr-2"></i> Download
                            </a>
                        ` : ''}
                    </div>
                </div>
            `;
        }
        
        renderListView() {
            const container = document.getElementById('recordsListTable');
            const gridView = document.getElementById('recordsGridView');
            const listView = document.getElementById('recordsListView');
            const timelineView = document.getElementById('recordsTimelineView');
            
            if (!container) return;
            
            // Show list, hide others
            gridView.style.display = 'none';
            listView.classList.remove('hidden');
            listView.classList.remove('animate__fadeOut');
            listView.classList.add('animate__animated', 'animate__fadeIn');
            
            if (timelineView) {
                timelineView.classList.add('hidden');
                timelineView.classList.remove('animate__animated', 'animate__fadeIn', 'animate__fadeOut');
            }
            
            // Calculate pagination
            const startIndex = this.currentPage * this.pageSize;
            const endIndex = startIndex + this.pageSize;
            const recordsToShow = this.filteredRecords.slice(startIndex, endIndex);
            
            if (recordsToShow.length === 0) {
                this.showNoRecords();
                return;
            }
            
            // Create table rows with animation
            container.innerHTML = '';
            recordsToShow.forEach((record, index) => {
                setTimeout(() => {
                    const row = this.createListRow(record);
                    const rowElement = this.stringToHTML(row);
                    container.appendChild(rowElement);
                    
                    // Add entrance animation
                    rowElement.classList.add('animate__animated', 'animate__fadeInLeft');
                    rowElement.style.animationDelay = `${index * 0.05}s`;
                    
                }, index * 50);
            });
        }
        
        createListRow(record) {
            const recordType = record.record_type;
            const date = new Date(record.record_date || record.created_at);
            const doctor = record.doctor_profiles?.profiles || {};
            const status = record.status || 'pending';
            
            return `
                <tr class="cyber-table-row border-b border-gray-800/50 hover:bg-gray-800/30 transition-all duration-300">
                    <td class="p-6">
                        <div class="flex items-center gap-4">
                            <div class="record-icon ${this.getRecordIconClass(recordType)}">
                                <i class="${this.getRecordIcon(recordType)}"></i>
                            </div>
                            <div>
                                <p class="font-bold">${record.title}</p>
                                ${record.description ? `
                                    <p class="text-sm text-gray-400 truncate max-w-md">${record.description}</p>
                                ` : ''}
                            </div>
                        </div>
                    </td>
                    <td class="p-6">
                        <span class="cyber-badge">
                            ${recordType.replace('_', ' ')}
                        </span>
                    </td>
                    <td class="p-6">
                        <p class="font-medium">${date.toLocaleDateString()}</p>
                        <p class="text-sm text-gray-400">${date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </td>
                    <td class="p-6">
                        ${doctor.first_name ? `
                            <div class="flex items-center gap-3">
                                ${doctor.avatar_url ? `
                                    <img src="${doctor.avatar_url}" alt="Doctor" class="w-8 h-8 rounded-full">
                                ` : `
                                    <div class="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                                        ${doctor.first_name.charAt(0)}
                                    </div>
                                `}
                                <div>
                                    <p class="font-medium">Dr. ${doctor.first_name}</p>
                                    <p class="text-xs text-gray-400">${doctor.specialization || 'Doctor'}</p>
                                </div>
                            </div>
                        ` : '<p class="text-gray-400">-</p>'}
                    </td>
                    <td class="p-6">
                        <span class="status-badge ${status === 'verified' ? 'status-verified' : 'status-pending'}">
                            <i class="fas fa-circle text-xs mr-1"></i>
                            ${status}
                        </span>
                    </td>
                    <td class="p-6">
                        <div class="flex gap-3">
                            <button onclick="window.viewRecordDetails('${record.id}')" 
                                    class="cyber-btn px-4 py-2 text-blue-400 rounded-lg transition-all">
                                <i class="fas fa-eye"></i>
                            </button>
                            ${record.file_url ? `
                                <a href="${record.file_url}" 
                                   target="_blank" 
                                   class="cyber-btn px-4 py-2 text-gray-300 rounded-lg transition-all">
                                    <i class="fas fa-download"></i>
                                </a>
                            ` : ''}
                            <button onclick="window.medicalRecords.showRecordActions('${record.id}')" 
                                    class="cyber-btn px-4 py-2 text-gray-300 rounded-lg transition-all">
                                <i class="fas fa-ellipsis-v"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }
        
        renderTimelineView() {
            const container = document.getElementById('recordsTimelineView');
            const gridView = document.getElementById('recordsGridView');
            const listView = document.getElementById('recordsListView');
            
            if (!container) return;
            
            // Show timeline, hide others
            gridView.style.display = 'none';
            listView.classList.add('hidden');
            container.classList.remove('hidden');
            container.classList.remove('animate__fadeOut');
            container.classList.add('animate__animated', 'animate__fadeIn');
            
            // Calculate pagination
            const startIndex = this.currentPage * this.pageSize;
            const endIndex = startIndex + this.pageSize;
            const recordsToShow = this.filteredRecords.slice(startIndex, endIndex);
            
            if (recordsToShow.length === 0) {
                this.showNoRecords();
                return;
            }
            
            // Group records by month
            const groupedRecords = this.groupRecordsByMonth(recordsToShow);
            
            // Create timeline with animation
            container.innerHTML = '';
            Object.entries(groupedRecords).forEach(([month, records], monthIndex) => {
                setTimeout(() => {
                    const monthSection = this.createTimelineMonth(month, records, monthIndex);
                    const sectionElement = this.stringToHTML(monthSection);
                    container.appendChild(sectionElement);
                    
                    // Add entrance animation
                    sectionElement.classList.add('animate__animated', 'animate__fadeInUp');
                    sectionElement.style.animationDelay = `${monthIndex * 0.1}s`;
                    
                }, monthIndex * 100);
            });
        }
        
        createTimelineMonth(month, records, monthIndex) {
            return `
                <div class="timeline-item mb-8">
                    <div class="cyber-border rounded-3xl p-8">
                        <div class="flex items-center justify-between mb-6">
                            <div>
                                <h3 class="text-2xl font-bold font-montserrat">${month}</h3>
                                <p class="text-gray-400">${records.length} medical records</p>
                            </div>
                            <div class="quantum-orb"></div>
                        </div>
                        
                        <div class="space-y-4">
                            ${records.map((record, index) => this.createTimelineItem(record, index)).join('')}
                        </div>
                    </div>
                </div>
            `;
        }
        
        createTimelineItem(record, index) {
            const recordType = record.record_type;
            const date = new Date(record.record_date || record.created_at);
            
            return `
                <div class="flex items-center justify-between p-4 hover:bg-gray-800/30 rounded-xl transition-all duration-300 group animate__animated animate__fadeInLeft"
                     style="animation-delay: ${index * 0.05}s">
                    <div class="flex items-center gap-4">
                        <div class="record-icon ${this.getRecordIconClass(recordType)} group-hover:scale-110 transition-transform">
                            <i class="${this.getRecordIcon(recordType)}"></i>
                        </div>
                        <div>
                            <p class="font-bold">${record.title}</p>
                            <div class="flex items-center gap-3 mt-1">
                                <span class="cyber-badge">
                                    ${recordType.replace('_', ' ')}
                                </span>
                                <span class="text-xs text-gray-400">
                                    ${date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onclick="window.viewRecordDetails('${record.id}')" 
                                class="cyber-btn w-10 h-10 text-blue-400 rounded-lg flex items-center justify-center">
                            <i class="fas fa-eye"></i>
                        </button>
                        ${record.file_url ? `
                            <a href="${record.file_url}" 
                               target="_blank" 
                               class="cyber-btn w-10 h-10 text-gray-300 rounded-lg flex items-center justify-center">
                                <i class="fas fa-download"></i>
                            </a>
                        ` : ''}
                    </div>
                </div>
            `;
        }
        
        groupRecordsByMonth(records) {
            const groups = {};
            
            records.forEach(record => {
                const date = new Date(record.record_date || record.created_at);
                const monthYear = date.toLocaleDateString('en-US', { 
                    year: 'numeric',
                    month: 'long'
                });
                
                if (!groups[monthYear]) {
                    groups[monthYear] = [];
                }
                
                groups[monthYear].push(record);
            });
            
            return groups;
        }
        
        getRecordIcon(recordType) {
            const icons = {
                'prescription': 'fas fa-prescription',
                'lab_report': 'fas fa-flask',
                'scan': 'fas fa-x-ray',
                'doctor_notes': 'fas fa-file-medical',
                'vaccination': 'fas fa-syringe',
                'allergy': 'fas fa-allergies',
                'surgical': 'fas fa-scalpel',
                'emergency': 'fas fa-ambulance'
            };
            return icons[recordType] || 'fas fa-file-medical';
        }
        
        getRecordIconClass(recordType) {
            const classes = {
                'prescription': 'record-prescription',
                'lab_report': 'record-lab',
                'scan': 'record-scan',
                'doctor_notes': 'record-notes',
                'vaccination': 'record-vaccination',
                'allergy': 'record-allergy'
            };
            return classes[recordType] || 'record-notes';
        }
        
        formatFileSize(bytes) {
            if (!bytes || bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }
        
        applyFilters() {
            // Get filter values
            this.filters = {
                search: document.getElementById('recordsSearch')?.value.toLowerCase() || '',
                type: document.getElementById('recordTypeFilter')?.value || '',
                date: document.getElementById('dateFilter')?.value || '',
                doctor: document.getElementById('doctorFilter')?.value.toLowerCase() || '',
                hospital: document.getElementById('hospitalFilter')?.value.toLowerCase() || '',
                status: document.getElementById('statusFilter')?.value || ''
            };
            
            // Show filtering animation
            this.showFilteringAnimation();
            
            // Apply filters
            this.filteredRecords = this.records.filter(record => {
                // Search filter
                if (this.filters.search) {
                    const searchLower = this.filters.search.toLowerCase();
                    const matchesSearch = 
                        record.title.toLowerCase().includes(searchLower) ||
                        (record.description && record.description.toLowerCase().includes(searchLower)) ||
                        record.record_type.toLowerCase().includes(searchLower) ||
                        (record.doctor_name && record.doctor_name.toLowerCase().includes(searchLower));
                    
                    if (!matchesSearch) return false;
                }
                
                // Type filter
                if (this.filters.type && record.record_type !== this.filters.type) {
                    return false;
                }
                
                // Date filter
                if (this.filters.date) {
                    const recordDate = new Date(record.record_date || record.created_at);
                    const today = new Date();
                    
                    switch (this.filters.date) {
                        case 'today':
                            if (recordDate.toDateString() !== today.toDateString()) return false;
                            break;
                        case 'week':
                            const weekAgo = new Date();
                            weekAgo.setDate(weekAgo.getDate() - 7);
                            if (recordDate < weekAgo) return false;
                            break;
                        case 'month':
                            const monthAgo = new Date();
                            monthAgo.setMonth(monthAgo.getMonth() - 1);
                            if (recordDate < monthAgo) return false;
                            break;
                        case 'quarter':
                            const quarterAgo = new Date();
                            quarterAgo.setMonth(quarterAgo.getMonth() - 3);
                            if (recordDate < quarterAgo) return false;
                            break;
                        case 'year':
                            const yearAgo = new Date();
                            yearAgo.setFullYear(yearAgo.getFullYear() - 1);
                            if (recordDate < yearAgo) return false;
                            break;
                    }
                }
                
                // Doctor filter
                if (this.filters.doctor) {
                    const doctorName = record.doctor_name || 
                                     (record.doctor_profiles?.profiles?.first_name + ' ' + 
                                      record.doctor_profiles?.profiles?.last_name);
                    
                    if (!doctorName || !doctorName.toLowerCase().includes(this.filters.doctor)) {
                        return false;
                    }
                }
                
                // Hospital filter
                if (this.filters.hospital && record.hospital_name) {
                    if (!record.hospital_name.toLowerCase().includes(this.filters.hospital)) {
                        return false;
                    }
                }
                
                // Status filter
                if (this.filters.status && record.status !== this.filters.status) {
                    return false;
                }
                
                return true;
            });
            
            // Reset pagination
            this.currentPage = 0;
            
            // Render filtered records with animation
            setTimeout(() => {
                this.renderRecords();
                this.updateFilteredStats();
                this.showFilteringComplete();
            }, 500);
        }
        
        showFilteringAnimation() {
            const gridView = document.getElementById('recordsGridView');
            const listView = document.getElementById('recordsListView');
            const timelineView = document.getElementById('recordsTimelineView');
            
            // Add filtering animation to current view
            let currentView;
            switch (this.viewMode) {
                case 'grid':
                    currentView = gridView;
                    break;
                case 'list':
                    currentView = listView;
                    break;
                case 'timeline':
                    currentView = timelineView;
                    break;
            }
            
            if (currentView) {
                currentView.classList.add('animate__animated', 'animate__pulse');
            }
            
            // Show AI thinking indicator
            const thinkingDiv = document.createElement('div');
            thinkingDiv.className = 'ai-thinking mt-4';
            thinkingDiv.innerHTML = '<span></span><span></span><span></span>';
            
            const filterPanel = document.querySelector('.cyber-border');
            if (filterPanel) {
                filterPanel.appendChild(thinkingDiv);
            }
        }
        
        showFilteringComplete() {
            // Remove animation classes
            const gridView = document.getElementById('recordsGridView');
            const listView = document.getElementById('recordsListView');
            const timelineView = document.getElementById('recordsTimelineView');
            
            [gridView, listView, timelineView].forEach(view => {
                if (view) {
                    view.classList.remove('animate__animated', 'animate__pulse');
                }
            });
            
            // Remove AI thinking indicator
            const thinkingDiv = document.querySelector('.ai-thinking');
            if (thinkingDiv) {
                thinkingDiv.remove();
            }
        }
        
        updateFilteredStats() {
            const stats = {
                total: this.filteredRecords.length,
                prescriptions: this.filteredRecords.filter(r => r.record_type === 'prescription').length,
                lab_reports: this.filteredRecords.filter(r => r.record_type === 'lab_report').length,
                scans: this.filteredRecords.filter(r => r.record_type === 'scan').length
            };
            
            // Update UI with filtered stats
            this.animateCounter('totalRecords', stats.total);
            this.animateCounter('prescriptionCount', stats.prescriptions);
            this.animateCounter('labReportCount', stats.lab_reports);
            this.animateCounter('scanCount', stats.scans);
        }
        
        setViewMode(mode) {
            this.viewMode = mode;
            this.currentPage = 0;
            this.renderRecords();
        }
        
        loadMoreRecords() {
            this.currentPage++;
            this.renderRecords();
        }
        
        updateLoadMoreButton() {
            const loadMoreBtn = document.getElementById('loadMoreRecordsBtn');
            if (!loadMoreBtn) return;
            
            const startIndex = this.currentPage * this.pageSize;
            if (startIndex + this.pageSize < this.filteredRecords.length) {
                loadMoreBtn.style.display = 'inline-flex';
                loadMoreBtn.classList.add('animate__animated', 'animate__bounceIn');
            } else {
                loadMoreBtn.style.display = 'none';
                loadMoreBtn.classList.remove('animate__animated', 'animate__bounceIn');
            }
        }
        
        showLoading(show) {
            const loadingElement = document.getElementById('loadingRecords');
            const noRecordsElement = document.getElementById('noRecordsFound');
            const gridView = document.getElementById('recordsGridView');
            const listView = document.getElementById('recordsListView');
            const timelineView = document.getElementById('recordsTimelineView');
            
            if (loadingElement) {
                loadingElement.style.display = show ? 'block' : 'none';
            }
            if (noRecordsElement) {
                noRecordsElement.classList.add('hidden');
            }
            if (gridView) {
                gridView.style.display = show ? 'none' : 'grid';
            }
            if (listView) {
                listView.classList.toggle('hidden', show || this.viewMode !== 'list');
            }
            if (timelineView) {
                timelineView.classList.toggle('hidden', show || this.viewMode !== 'timeline');
            }
        }
        
        showNoRecords() {
            const noRecordsElement = document.getElementById('noRecordsFound');
            const gridView = document.getElementById('recordsGridView');
            const listView = document.getElementById('recordsListView');
            const timelineView = document.getElementById('recordsTimelineView');
            const loadMoreBtn = document.getElementById('loadMoreRecordsBtn');
            
            if (noRecordsElement) {
                noRecordsElement.classList.remove('hidden');
                noRecordsElement.classList.add('animate__animated', 'animate__bounceIn');
            }
            if (gridView) {
                gridView.style.display = 'none';
            }
            if (listView) {
                listView.classList.add('hidden');
            }
            if (timelineView) {
                timelineView.classList.add('hidden');
            }
            if (loadMoreBtn) {
                loadMoreBtn.style.display = 'none';
            }
        }
        
        showQuantumLoading(show, message = 'Processing...') {
            const quantumLoading = document.getElementById('quantumLoading');
            if (quantumLoading) {
                if (show) {
                    quantumLoading.classList.remove('hidden');
                    quantumLoading.classList.add('animate__animated', 'animate__fadeIn');
                    
                    // Update message
                    const messageElement = quantumLoading.querySelector('p');
                    if (messageElement) {
                        messageElement.textContent = message;
                    }
                } else {
                    quantumLoading.classList.add('animate__animated', 'animate__fadeOut');
                    setTimeout(() => {
                        quantumLoading.classList.add('hidden');
                        quantumLoading.classList.remove('animate__animated', 'animate__fadeOut', 'animate__fadeIn');
                    }, 500);
                }
            }
        }
        
        showSharedRecordsNotification(count) {
            // Create cyber notification
            const notification = document.createElement('div');
            notification.className = 'cyber-alert fixed top-6 right-6 p-4 rounded-xl z-50 animate__animated animate__bounceInRight';
            notification.innerHTML = `
                <div class="flex items-center gap-3">
                    <div class="quantum-node"></div>
                    <div>
                        <p class="font-bold">New Shared Records</p>
                        <p class="text-sm text-gray-400">You have ${count} new shared medical records</p>
                    </div>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Remove notification after delay
            setTimeout(() => {
                notification.classList.add('animate__animated', 'animate__bounceOutRight');
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.parentElement.removeChild(notification);
                    }
                }, 500);
            }, 5000);
        }
        
        showRecordActions(recordId) {
            const record = this.records.find(r => r.id === recordId);
            if (!record) return;
            
            this.selectedRecord = record;
            
            // Create cyber action menu
            window.MarhamAI.showModal('Record Actions', `
                <div class="space-y-4">
                    <h3 class="text-lg font-bold mb-4 holographic-text">${record.title}</h3>
                    <div class="grid grid-cols-2 gap-4">
                        <button onclick="window.medicalRecords.animateAction('edit', '${recordId}')" 
                                class="cyber-btn p-4 text-blue-400 rounded-xl transition-all animate__animated animate__bounceIn">
                            <i class="fas fa-edit mb-2 text-2xl"></i>
                            <p class="text-sm">Edit</p>
                        </button>
                        <button onclick="window.medicalRecords.animateAction('share', '${recordId}')" 
                                class="cyber-btn p-4 text-green-400 rounded-xl transition-all animate__animated animate__bounceIn" style="animation-delay: 0.1s;">
                            <i class="fas fa-share mb-2 text-2xl"></i>
                            <p class="text-sm">Share</p>
                        </button>
                        <button onclick="window.medicalRecords.animateAction('download', '${recordId}')" 
                                class="cyber-btn p-4 text-purple-400 rounded-xl transition-all animate__animated animate__bounceIn" style="animation-delay: 0.2s;">
                            <i class="fas fa-download mb-2 text-2xl"></i>
                            <p class="text-sm">Download</p>
                        </button>
                        <button onclick="window.medicalRecords.animateAction('delete', '${recordId}')" 
                                class="cyber-btn p-4 text-red-400 rounded-xl transition-all animate__animated animate__bounceIn" style="animation-delay: 0.3s;">
                            <i class="fas fa-trash mb-2 text-2xl"></i>
                            <p class="text-sm">Delete</p>
                        </button>
                    </div>
                </div>
            `, [
                {
                    text: 'Close',
                    class: 'cyber-btn px-6 py-3 rounded-xl border border-gray-700/50 hover:bg-gray-700/50',
                    onclick: "this.closest('.fixed').remove()"
                }
            ]);
        }
        
        animateAction(action, recordId) {
            const button = event?.target?.closest('button');
            if (button) {
                // Add click animation
                button.classList.add('animate__animated', 'animate__rubberBand');
                
                // Execute action after animation
                setTimeout(() => {
                    switch (action) {
                        case 'edit':
                            this.editRecord(recordId);
                            break;
                        case 'share':
                            this.shareRecord(recordId);
                            break;
                        case 'download':
                            this.downloadRecord(recordId);
                            break;
                        case 'delete':
                            this.deleteRecord(recordId);
                            break;
                    }
                }, 500);
            }
        }
        
        async editRecord(recordId) {
            const record = this.records.find(r => r.id === recordId);
            if (!record) return;
            
            window.MarhamAI.showModal('Edit Medical Record', `
                <div class="space-y-4">
                    <div class="animate__animated animate__fadeInLeft">
                        <label class="block text-sm font-medium text-gray-400 mb-2">Title</label>
                        <input type="text" 
                               id="editRecordTitle" 
                               value="${record.title}"
                               class="cyber-input w-full px-4 py-3 rounded-xl">
                    </div>
                    <div class="animate__animated animate__fadeInRight">
                        <label class="block text-sm font-medium text-gray-400 mb-2">Description</label>
                        <textarea id="editRecordDescription" 
                                  rows="3"
                                  class="cyber-input w-full px-4 py-3 rounded-xl">${record.description || ''}</textarea>
                    </div>
                    <div class="animate__animated animate__fadeInUp">
                        <label class="block text-sm font-medium text-gray-400 mb-2">Tags</label>
                        <input type="text" 
                               id="editRecordTags" 
                               value="${record.tags ? record.tags.join(', ') : ''}"
                               placeholder="Enter tags separated by commas"
                               class="cyber-input w-full px-4 py-3 rounded-xl">
                    </div>
                </div>
            `, [
                {
                    text: 'Cancel',
                    class: 'cyber-btn px-6 py-3 rounded-xl border border-gray-700/50 hover:bg-gray-700/50',
                    onclick: "this.closest('.fixed').remove()"
                },
                {
                    text: 'Save Changes',
                    class: 'cyber-btn px-8 py-3 rounded-xl font-semibold neon-glow',
                    onclick: `window.medicalRecords.saveRecordChanges('${recordId}')`
                }
            ]);
        }
        
        async saveRecordChanges(recordId) {
            const title = document.getElementById('editRecordTitle').value;
            const description = document.getElementById('editRecordDescription').value;
            const tags = document.getElementById('editRecordTags').value;
            
            try {
                this.showQuantumLoading(true, 'Saving changes...');
                
                const { error } = await window.supabase
                    .from('medical_records')
                    .update({
                        title: title,
                        description: description,
                        tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
                        updated_at: new Date().toISOString()
                    })
                    .eq('id', recordId);
                
                if (error) throw error;
                
                // Success animation
                this.showQuantumLoading(false);
                window.MarhamAI.showNotification('Record updated successfully', 'success');
                
                // Reload records with animation
                setTimeout(async () => {
                    await this.loadMedicalRecords();
                }, 500);
                
            } catch (error) {
                console.error('Update record error:', error);
                this.showQuantumLoading(false);
                window.MarhamAI.showNotification('Failed to update record', 'error');
            }
        }
        
        async shareRecord(recordId) {
            window.MarhamAI.showModal('Share Medical Record', `
                <div class="space-y-4">
                    <div class="animate__animated animate__fadeInLeft">
                        <label class="block text-sm font-medium text-gray-400 mb-2">Share with Doctor</label>
                        <select id="shareDoctorSelect" class="cyber-input w-full px-4 py-3 rounded-xl">
                            <option value="">Select a doctor...</option>
                        </select>
                    </div>
                    <div class="animate__animated animate__fadeInRight">
                        <label class="block text-sm font-medium text-gray-400 mb-2">Access Duration</label>
                        <select id="shareDuration" class="cyber-input w-full px-4 py-3 rounded-xl">
                            <option value="7">7 days</option>
                            <option value="30" selected>30 days</option>
                            <option value="90">90 days</option>
                            <option value="365">1 year</option>
                            <option value="permanent">Permanent</option>
                        </select>
                    </div>
                    <div class="animate__animated animate__fadeInUp">
                        <label class="block text-sm font-medium text-gray-400 mb-2">Access Level</label>
                        <select id="accessLevel" class="cyber-input w-full px-4 py-3 rounded-xl">
                            <option value="view">View Only</option>
                            <option value="download">View & Download</option>
                            <option value="edit">Full Access</option>
                        </select>
                    </div>
                </div>
            `, [
                {
                    text: 'Cancel',
                    class: 'cyber-btn px-6 py-3 rounded-xl border border-gray-700/50 hover:bg-gray-700/50',
                    onclick: "this.closest('.fixed').remove()"
                },
                {
                    text: 'Share Record',
                    class: 'cyber-btn px-8 py-3 rounded-xl font-semibold neon-glow',
                    onclick: `window.medicalRecords.confirmShareRecord('${recordId}')`
                }
            ]);
        }
        
        async confirmShareRecord(recordId) {
            try {
                this.showQuantumLoading(true, 'Sharing record...');
                
                const doctorId = document.getElementById('shareDoctorSelect').value;
                const duration = document.getElementById('shareDuration').value;
                const accessLevel = document.getElementById('accessLevel').value;
                
                if (!doctorId) {
                    this.showQuantumLoading(false);
                    window.MarhamAI.showNotification('Please select a doctor', 'warning');
                    return;
                }
                
                const { error } = await window.supabase
                    .from('shared_medical_records')
                    .insert([{
                        medical_record_id: recordId,
                        patient_id: this.user.profile_id,
                        doctor_id: doctorId,
                        access_level: accessLevel,
                        expires_at: duration === 'permanent' ? null : 
                                   new Date(Date.now() + (parseInt(duration) * 24 * 60 * 60 * 1000)),
                        is_active: true
                    }]);
                
                if (error) throw error;
                
                this.showQuantumLoading(false);
                window.MarhamAI.showNotification('Record shared successfully', 'success');
                
            } catch (error) {
                console.error('Share record error:', error);
                this.showQuantumLoading(false);
                window.MarhamAI.showNotification('Failed to share record', 'error');
            }
        }
        
        async downloadRecord(recordId) {
            const record = this.records.find(r => r.id === recordId);
            if (!record || !record.file_url) {
                window.MarhamAI.showNotification('No file available for download', 'warning');
                return;
            }
            
            try {
                this.showQuantumLoading(true, 'Preparing download...');
                
                // Create quantum download effect
                this.createDownloadEffect(recordId);
                
                // Simulate download processing
                setTimeout(() => {
                    // Create a temporary link and trigger download
                    const link = document.createElement('a');
                    link.href = record.file_url;
                    link.download = record.file_name || 'medical_record.pdf';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    this.showQuantumLoading(false);
                    window.MarhamAI.showNotification('Download started', 'success');
                    
                }, 1000);
                
            } catch (error) {
                console.error('Download error:', error);
                this.showQuantumLoading(false);
                window.MarhamAI.showNotification('Failed to download file', 'error');
            }
        }
        
        createDownloadEffect(recordId) {
            // Create particle effect for download
            const recordCard = document.querySelector(`[onclick*="${recordId}"]`)?.closest('.record-card');
            if (recordCard) {
                for (let i = 0; i < 10; i++) {
                    setTimeout(() => {
                        const particle = document.createElement('div');
                        particle.className = 'quantum-particle';
                        particle.style.position = 'absolute';
                        particle.style.left = '50%';
                        particle.style.top = '50%';
                        particle.style.width = '4px';
                        particle.style.height = '4px';
                        particle.style.background = 'var(--neon-blue)';
                        particle.style.animation = 'quantum-burst 1s ease-out';
                        
                        recordCard.appendChild(particle);
                        
                        setTimeout(() => {
                            if (particle.parentElement) {
                                particle.parentElement.removeChild(particle);
                            }
                        }, 1000);
                    }, i * 100);
                }
            }
        }
        
        async deleteRecord(recordId) {
            // Create cyber confirmation
            const confirmDelete = await this.showCyberConfirmation(
                'Delete Medical Record',
                'Are you sure you want to delete this medical record? This action cannot be undone.',
                'Delete',
                'Cancel'
            );
            
            if (!confirmDelete) return;
            
            try {
                this.showQuantumLoading(true, 'Deleting record...');
                
                const { error } = await window.supabase
                    .from('medical_records')
                    .delete()
                    .eq('id', recordId);
                
                if (error) throw error;
                
                // Create deletion animation
                this.createDeletionEffect(recordId);
                
                setTimeout(() => {
                    this.showQuantumLoading(false);
                    window.MarhamAI.showNotification('Record deleted successfully', 'success');
                    
                    // Reload records
                    setTimeout(async () => {
                        await this.loadMedicalRecords();
                    }, 500);
                    
                }, 1000);
                
            } catch (error) {
                console.error('Delete record error:', error);
                this.showQuantumLoading(false);
                window.MarhamAI.showNotification('Failed to delete record', 'error');
            }
        }
        
        async showCyberConfirmation(title, message, confirmText, cancelText) {
            return new Promise(resolve => {
                window.MarhamAI.showModal(title, `
                    <div class="space-y-4">
                        <div class="cyber-alert p-6 rounded-xl">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="quantum-node alert-pulse"></div>
                                <h3 class="text-lg font-bold">${title}</h3>
                            </div>
                            <p class="text-gray-300">${message}</p>
                        </div>
                    </div>
                `, [
                    {
                        text: cancelText,
                        class: 'cyber-btn px-6 py-3 rounded-xl border border-gray-700/50 hover:bg-gray-700/50',
                        onclick: `this.closest('.fixed').remove(); window.dispatchEvent(new CustomEvent('confirmation', { detail: false }));`
                    },
                    {
                        text: confirmText,
                        class: 'cyber-btn px-8 py-3 rounded-xl font-semibold bg-red-500/20 text-red-400 border-red-500/30',
                        onclick: `this.closest('.fixed').remove(); window.dispatchEvent(new CustomEvent('confirmation', { detail: true }));`
                    }
                ]);
                
                window.addEventListener('confirmation', function handler(e) {
                    window.removeEventListener('confirmation', handler);
                    resolve(e.detail);
                }, { once: true });
            });
        }
        
        createDeletionEffect(recordId) {
            // Find and animate the record card
            const recordCard = document.querySelector(`[onclick*="${recordId}"]`)?.closest('.record-card');
            if (recordCard) {
                recordCard.classList.add('animate__animated', 'animate__zoomOut');
                recordCard.style.animationDuration = '1s';
                
                // Add particle explosion
                for (let i = 0; i < 20; i++) {
                    setTimeout(() => {
                        const particle = document.createElement('div');
                        particle.className = 'quantum-particle';
                        particle.style.position = 'absolute';
                        particle.style.left = '50%';
                        particle.style.top = '50%';
                        particle.style.width = Math.random() * 6 + 'px';
                        particle.style.height = particle.style.width;
                        particle.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
                        particle.style.animation = 'neon-burst 1.5s ease-out';
                        
                        recordCard.appendChild(particle);
                        
                        setTimeout(() => {
                            if (particle.parentElement) {
                                particle.parentElement.removeChild(particle);
                            }
                        }, 1500);
                    }, i * 50);
                }
            }
        }
        
        setupEventListeners() {
            // Search input with cyber effects
            const searchInput = document.getElementById('recordsSearch');
            if (searchInput) {
                let timeout;
                searchInput.addEventListener('input', () => {
                    // Add typing animation
                    searchInput.classList.add('animate__animated', 'animate__pulse');
                    setTimeout(() => {
                        searchInput.classList.remove('animate__animated', 'animate__pulse');
                    }, 300);
                    
                    clearTimeout(timeout);
                    timeout = setTimeout(() => this.applyFilters(), 500);
                });
                
                // Add focus effect
                searchInput.addEventListener('focus', () => {
                    searchInput.classList.add('cyber-glow');
                });
                
                searchInput.addEventListener('blur', () => {
                    searchInput.classList.remove('cyber-glow');
                });
            }
            
            // Filter change listeners with animation
            const filterIds = ['recordTypeFilter', 'dateFilter', 'doctorFilter', 'hospitalFilter', 'statusFilter'];
            filterIds.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.addEventListener('change', () => {
                        element.classList.add('animate__animated', 'animate__bounce');
                        setTimeout(() => {
                            element.classList.remove('animate__animated', 'animate__bounce');
                            this.applyFilters();
                        }, 300);
                    });
                }
            });
            
            // Add keyboard navigation
            document.addEventListener('keydown', (e) => {
                // Navigation between records
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    this.navigateRecords(e.key);
                }
            });
        }
        
        navigateRecords(direction) {
            const currentIndex = this.records.findIndex(r => r.id === this.selectedRecord?.id);
            if (currentIndex === -1) return;
            
            let newIndex;
            if (direction === 'ArrowRight') {
                newIndex = (currentIndex + 1) % this.records.length;
            } else {
                newIndex = (currentIndex - 1 + this.records.length) % this.records.length;
            }
            
            this.selectedRecord = this.records[newIndex];
            window.viewRecordDetails(this.selectedRecord.id);
        }
        
        setupDragAndDrop() {
            document.addEventListener('dragover', (e) => {
                e.preventDefault();
                // Add cyber effect during drag
                document.body.classList.add('data-flow');
            });
            
            document.addEventListener('dragleave', () => {
                document.body.classList.remove('data-flow');
            });
            
            document.addEventListener('drop', (e) => {
                e.preventDefault();
                document.body.classList.remove('data-flow');
                
                // Add success effect
                const files = e.dataTransfer.files;
                if (files.length > 0 && files[0].type !== '') {
                    // Create upload notification
                    this.showUploadNotification(files.length);
                    setTimeout(() => {
                        showUploadModal();
                    }, 1000);
                }
            });
        }
        
        showUploadNotification(fileCount) {
            const notification = document.createElement('div');
            notification.className = 'cyber-alert fixed bottom-6 right-6 p-4 rounded-xl z-50 animate__animated animate__bounceInUp';
            notification.innerHTML = `
                <div class="flex items-center gap-3">
                    <div class="quantum-orb"></div>
                    <div>
                        <p class="font-bold">Files Detected</p>
                        <p class="text-sm text-gray-400">Ready to upload ${fileCount} file(s)</p>
                    </div>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('animate__animated', 'animate__bounceOutDown');
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.parentElement.removeChild(notification);
                    }
                }, 500);
            }, 3000);
        }
        
        // AI-powered record analysis with enhanced animations
        async analyzeRecord(recordId) {
            try {
                const record = this.records.find(r => r.id === recordId);
                if (!record) return;
                
                this.showQuantumLoading(true, 'AI analyzing record...');
                
                // Create analysis animation
                this.createAnalysisAnimation(recordId);
                
                // Simulate AI analysis
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                const analysis = {
                    insights: [
                        'Lab results show normal ranges',
                        'No abnormalities detected in scan',
                        'Medication adherence: 92%',
                        'Recommended follow-up in 6 months'
                    ],
                    recommendations: [
                        'Continue current treatment plan',
                        'Schedule next checkup',
                        'Monitor blood pressure weekly'
                    ],
                    risk_factors: [],
                    overall_health: 'Good'
                };
                
                this.showQuantumLoading(false);
                this.showAnalysisModal(record, analysis);
                
            } catch (error) {
                console.error('Analysis error:', error);
                this.showQuantumLoading(false);
                window.MarhamAI.showNotification('Analysis failed', 'error');
            }
        }
        
        createAnalysisAnimation(recordId) {
            const recordCard = document.querySelector(`[onclick*="${recordId}"]`)?.closest('.record-card');
            if (recordCard) {
                // Create scanning effect
                const scanLine = document.createElement('div');
                scanLine.className = 'scan-line';
                scanLine.style.position = 'absolute';
                scanLine.style.top = '0';
                scanLine.style.left = '0';
                scanLine.style.right = '0';
                scanLine.style.height = '2px';
                scanLine.style.background = 'linear-gradient(90deg, transparent, var(--neon-green), transparent)';
                scanLine.style.animation = 'cyber-scan 2s linear infinite';
                scanLine.style.zIndex = '10';
                
                recordCard.appendChild(scanLine);
                
                // Add data points
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => {
                        const dataPoint = document.createElement('div');
                        dataPoint.className = 'data-point';
                        dataPoint.style.position = 'absolute';
                        dataPoint.style.left = Math.random() * 100 + '%';
                        dataPoint.style.top = Math.random() * 100 + '%';
                        
                        recordCard.appendChild(dataPoint);
                        
                        setTimeout(() => {
                            if (dataPoint.parentElement) {
                                dataPoint.parentElement.removeChild(dataPoint);
                            }
                        }, 1000);
                    }, i * 200);
                }
                
                // Clean up after animation
                setTimeout(() => {
                    if (scanLine.parentElement) {
                        scanLine.parentElement.removeChild(scanLine);
                    }
                }, 2000);
            }
        }
        
        showAnalysisModal(record, analysis) {
            window.MarhamAI.showModal('AI Analysis Report', `
                <div class="space-y-6">
                    <div class="flex items-center gap-4 mb-6 animate__animated animate__bounceIn">
                        <div class="record-icon ${this.getRecordIconClass(record.record_type)}">
                            <i class="${this.getRecordIcon(record.record_type)}"></i>
                        </div>
                        <div>
                            <h3 class="text-xl font-bold">${record.title}</h3>
                            <p class="text-gray-400">AI Health Analysis</p>
                        </div>
                    </div>
                    
                    <!-- Overall Health -->
                    <div class="p-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20 animate__animated animate__fadeInLeft">
                        <h4 class="font-bold text-lg mb-2">Overall Health Status</h4>
                        <p class="text-2xl font-bold text-green-400 animate__animated animate__pulse animate__infinite">${analysis.overall_health}</p>
                    </div>
                    
                    <!-- Insights -->
                    <div class="animate__animated animate__fadeInRight">
                        <h4 class="font-bold text-lg mb-4">Key Insights</h4>
                        <div class="space-y-3">
                            ${analysis.insights.map((insight, index) => `
                                <div class="flex items-start gap-3 p-4 bg-gray-800/30 rounded-xl animate__animated animate__fadeInUp" style="animation-delay: ${index * 0.1}s">
                                    <i class="fas fa-check-circle text-green-400 mt-1"></i>
                                    <p>${insight}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Recommendations -->
                    <div class="animate__animated animate__fadeInUp">
                        <h4 class="font-bold text-lg mb-4">Recommendations</h4>
                        <div class="space-y-3">
                            ${analysis.recommendations.map((rec, index) => `
                                <div class="flex items-start gap-3 p-4 bg-blue-500/10 rounded-xl animate__animated animate__fadeInUp" style="animation-delay: ${index * 0.1}s">
                                    <i class="fas fa-lightbulb text-blue-400 mt-1"></i>
                                    <p>${rec}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `, [
                {
                    text: 'Close',
                    class: 'cyber-btn px-6 py-3 rounded-xl border border-gray-700/50 hover:bg-gray-700/50',
                    onclick: "this.closest('.fixed').remove()"
                },
                {
                    text: 'Export Report',
                    class: 'cyber-btn px-8 py-3 rounded-xl font-semibold neon-glow',
                    onclick: "window.MarhamAI.showNotification('Report exported', 'success')"
                }
            ]);
        }
        
        animateEntrance() {
            // Add entrance animation to all elements
            document.querySelectorAll('.quantum-card, .cyber-border, .record-card').forEach((el, index) => {
                el.classList.add('animate__animated', 'animate__fadeInUp');
                el.style.animationDelay = `${index * 0.05}s`;
            });
            
            // Add floating animation to stats cards
            document.querySelectorAll('.quantum-card').forEach((card, index) => {
                card.classList.add('animate__animated', 'animate__float');
                card.style.animationDelay = `${index * 0.2}s`;
            });
        }
        
        animateLoadingStart() {
            const loadingElement = document.getElementById('loadingRecords');
            if (loadingElement) {
                loadingElement.classList.add('animate__animated', 'animate__pulse');
            }
        }
        
        animateLoadingComplete() {
            const loadingElement = document.getElementById('loadingRecords');
            if (loadingElement) {
                loadingElement.classList.remove('animate__animated', 'animate__pulse');
                loadingElement.classList.add('animate__animated', 'animate__fadeOut');
                
                setTimeout(() => {
                    loadingElement.classList.remove('animate__animated', 'animate__fadeOut');
                }, 500);
            }
            
            // Add success particle effect
            this.createSuccessParticles();
        }
        
        animateLoadingError() {
            const loadingElement = document.getElementById('loadingRecords');
            if (loadingElement) {
                loadingElement.classList.remove('animate__animated', 'animate__pulse');
                loadingElement.classList.add('animate__animated', 'animate__shakeX');
                
                setTimeout(() => {
                    loadingElement.classList.remove('animate__animated', 'animate__shakeX');
                }, 1000);
            }
        }
        
        createSuccessParticles() {
            // Create particle explosion at center of screen
            for (let i = 0; i < 50; i++) {
                setTimeout(() => {
                    const particle = document.createElement('div');
                    particle.className = 'quantum-particle';
                    particle.style.position = 'fixed';
                    particle.style.left = '50vw';
                    particle.style.top = '50vh';
                    particle.style.width = Math.random() * 8 + 'px';
                    particle.style.height = particle.style.width;
                    particle.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
                    particle.style.animation = 'quantum-burst 2s ease-out';
                    particle.style.zIndex = '1000';
                    
                    document.body.appendChild(particle);
                    
                    setTimeout(() => {
                        if (particle.parentElement) {
                            particle.parentElement.removeChild(particle);
                        }
                    }, 2000);
                }, i * 20);
            }
        }
    }
    
    // 🌟 GLOBAL FUNCTIONS WITH ENHANCED ANIMATIONS
    
    window.viewRecordDetails = async function(recordId) {
        try {
            // Show quantum loading
            window.medicalRecords?.showQuantumLoading(true, 'Loading record details...');
            
            const { data: record, error } = await window.supabase
                .from('medical_records')
                .select(`
                    *,
                    doctor_profiles(
                        profiles(
                            first_name,
                            last_name,
                            specialization,
                            phone,
                            email
                        )
                    ),
                    appointments(
                        appointment_date,
                        symptoms,
                        diagnosis,
                        notes
                    )
                `)
                .eq('id', recordId)
                .single();
            
            if (error) throw error;
            
            window.medicalRecords?.showQuantumLoading(false);
            showRecordDetailsModal(record);
            
        } catch (error) {
            console.error('View record error:', error);
            window.medicalRecords?.showQuantumLoading(false);
            window.MarhamAI.showNotification('Failed to load record', 'error');
        }
    };
    
    function showRecordDetailsModal(record) {
        const recordType = record.record_type;
        const date = new Date(record.record_date || record.created_at);
        const doctor = record.doctor_profiles?.profiles;
        const appointment = record.appointments;
        
        window.MarhamAI.showModal('Medical Record Details', `
            <div class="space-y-8 max-h-[80vh] overflow-y-auto premium-scrollbar pr-4">
                <!-- Header -->
                <div class="flex items-center gap-6 animate__animated animate__bounceIn">
                    <div class="record-icon ${window.medicalRecords.getRecordIconClass(recordType)}">
                        <i class="${window.medicalRecords.getRecordIcon(recordType)} text-2xl"></i>
                    </div>
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold font-montserrat">${record.title}</h3>
                        <div class="flex items-center gap-3 mt-2">
                            <span class="cyber-badge">
                                ${recordType.replace('_', ' ')}
                            </span>
                            <span class="text-gray-400">•</span>
                            <span class="text-gray-400">Created: ${date.toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
                
                ${record.description ? `
                    <div class="cyber-border rounded-2xl p-6 animate__animated animate__fadeInLeft">
                        <h4 class="font-bold text-lg mb-4">Description</h4>
                        <p class="text-gray-300 leading-relaxed">${record.description}</p>
                    </div>
                ` : ''}
                
                <!-- Metadata Grid -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Date & Time -->
                    <div class="quantum-card p-6 animate__animated animate__fadeInUp">
                        <h4 class="font-bold mb-3">Date & Time</h4>
                        <div class="space-y-2">
                            <div class="flex justify-between">
                                <span class="text-gray-400">Created:</span>
                                <span class="font-medium">${new Date(record.created_at).toLocaleString()}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-400">Last Updated:</span>
                                <span class="font-medium">${new Date(record.updated_at).toLocaleString()}</span>
                            </div>
                            ${record.record_date ? `
                                <div class="flex justify-between">
                                    <span class="text-gray-400">Record Date:</span>
                                    <span class="font-medium">${new Date(record.record_date).toLocaleDateString()}</span>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                    
                    <!-- Status & Security -->
                    <div class="quantum-card p-6 animate__animated animate__fadeInUp" style="animation-delay: 0.1s">
                        <h4 class="font-bold mb-3">Status & Security</h4>
                        <div class="space-y-2">
                            <div class="flex justify-between">
                                <span class="text-gray-400">Status:</span>
                                <span class="status-badge ${record.status === 'verified' ? 'status-verified' : 'status-pending'}">
                                    ${record.status}
                                </span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-400">Encryption:</span>
                                <span class="font-medium text-green-400 animate__animated animate__pulse animate__infinite">
                                    ${record.is_encrypted ? 'AES-256' : 'Not Encrypted'}
                                </span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-400">Sharing:</span>
                                <span class="font-medium">
                                    ${record.allow_sharing ? 'Enabled' : 'Disabled'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Doctor Information -->
                ${doctor ? `
                    <div class="cyber-border rounded-2xl p-6 animate__animated animate__fadeInRight">
                        <h4 class="font-bold text-lg mb-4">Doctor Information</h4>
                        <div class="flex items-center gap-4">
                            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center animate__animated animate__rotateIn">
                                <i class="fas fa-user-md text-2xl text-green-400"></i>
                            </div>
                            <div class="flex-1">
                                <h5 class="font-bold text-lg">Dr. ${doctor.first_name} ${doctor.last_name}</h5>
                                <p class="text-gray-400">${doctor.specialization || 'General Physician'}</p>
                                <div class="flex items-center gap-4 mt-2">
                                    ${doctor.phone ? `
                                        <div class="flex items-center gap-2 text-sm">
                                            <i class="fas fa-phone text-gray-400"></i>
                                            <span class="text-gray-300">${doctor.phone}</span>
                                        </div>
                                    ` : ''}
                                    ${doctor.email ? `
                                        <div class="flex items-center gap-2 text-sm">
                                            <i class="fas fa-envelope text-gray-400"></i>
                                            <span class="text-gray-300">${doctor.email}</span>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                <!-- Related Appointment -->
                ${appointment ? `
                    <div class="quantum-card p-6 animate__animated animate__fadeInLeft">
                        <h4 class="font-bold text-lg mb-4">Related Appointment</h4>
                        <div class="space-y-3">
                            <div class="flex justify-between">
                                <span class="text-gray-400">Date:</span>
                                <span class="font-medium">${new Date(appointment.appointment_date).toLocaleDateString()}</span>
                            </div>
                            ${appointment.symptoms ? `
                                <div>
                                    <span class="text-gray-400 block mb-1">Symptoms:</span>
                                    <p class="text-gray-300">${appointment.symptoms}</p>
                                </div>
                            ` : ''}
                            ${appointment.diagnosis ? `
                                <div>
                                    <span class="text-gray-400 block mb-1">Diagnosis:</span>
                                    <p class="text-gray-300">${appointment.diagnosis}</p>
                                </div>
                            ` : ''}
                            ${appointment.notes ? `
                                <div>
                                    <span class="text-gray-400 block mb-1">Doctor's Notes:</span>
                                    <p class="text-gray-300">${appointment.notes}</p>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                ` : ''}
                
                <!-- File Information -->
                ${record.file_url ? `
                    <div class="cyber-border rounded-2xl p-6 animate__animated animate__fadeInRight">
                        <h4 class="font-bold text-lg mb-4">File Information</h4>
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="font-medium">${record.file_name || 'Download File'}</p>
                                ${record.file_size ? `
                                    <p class="text-sm text-gray-400 mt-1">
                                        ${window.medicalRecords.formatFileSize(record.file_size)}
                                        ${record.file_type ? `• ${record.file_type}` : ''}
                                    </p>
                                ` : ''}
                            </div>
                            <div class="flex gap-3">
                                <a href="${record.file_url}" 
                                   target="_blank" 
                                   class="cyber-btn px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center">
                                    <i class="fas fa-download mr-2"></i>Download
                                </a>
                                <button onclick="window.medicalRecords.analyzeRecord('${record.id}')" 
                                        class="cyber-btn px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center neon-glow">
                                    <i class="fas fa-brain mr-2"></i>AI Analysis
                                </button>
                            </div>
                        </div>
                    </div>
                ` : ''}
                
                <!-- Tags -->
                ${record.tags && record.tags.length > 0 ? `
                    <div class="animate__animated animate__fadeInUp">
                        <h4 class="font-bold text-lg mb-4">Tags</h4>
                        <div class="flex flex-wrap gap-3">
                            ${record.tags.map((tag, index) => `
                                <span class="quantum-chip animate__animated animate__bounceIn" style="animation-delay: ${index * 0.1}s">${tag}</span>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `, [
            {
                text: 'Close',
                class: 'cyber-btn px-6 py-3 rounded-xl border border-gray-700/50 hover:bg-gray-700/50',
                onclick: "this.closest('.fixed').remove()"
            },
            {
                text: 'Edit Record',
                class: 'cyber-btn px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700',
                onclick: `window.medicalRecords.editRecord('${record.id}')`
            }
        ]);
    }
    
    // Initialize with enhanced entrance
    document.addEventListener('DOMContentLoaded', () => {
        // Add quantum loading effect
        setTimeout(() => {
            const user = window.MarhamAI.requireAuth();
            if (user) {
                // Create dramatic entrance
                document.body.classList.add('animate__animated', 'animate__fadeIn');
                
                // Add quantum particles
                createQuantumParticles();
                
                // Initialize medical records
                window.medicalRecords = new MedicalRecords(user);
                
                // Add cyber cursor
                addCyberCursor();
            }
        }, 500);
    });
    
    function createQuantumParticles() {
        const particles = 30;
        for (let i = 0; i < particles; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'quantum-particle';
                particle.style.left = Math.random() * 100 + 'vw';
                particle.style.top = Math.random() * 100 + 'vh';
                particle.style.width = Math.random() * 4 + 'px';
                particle.style.height = particle.style.width;
                particle.style.animationDelay = Math.random() * 10 + 's';
                particle.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
                document.body.appendChild(particle);
            }, i * 100);
        }
    }
    
    function addCyberCursor() {
        // Remove existing cursor
        const existingCursor = document.querySelector('.cyber-cursor');
        if (existingCursor) existingCursor.remove();
        
        // Create new cursor
        const cursor = document.createElement('div');
        cursor.className = 'cyber-cursor';
        document.body.appendChild(cursor);
        
        // Update cursor position
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.pageX + 'px';
            cursor.style.top = e.pageY + 'px';
        });
        
        // Add click effect
        document.addEventListener('click', () => {
            cursor.classList.add('animate__animated', 'animate__pulse');
            setTimeout(() => {
                cursor.classList.remove('animate__animated', 'animate__pulse');
            }, 300);
        });
    }
    
    // Export class
    window.MedicalRecords = MedicalRecords;
    
    console.log('🚀 Medical Records Ultra Premium Pro Max+++ loaded with enhanced animations');
    
})();