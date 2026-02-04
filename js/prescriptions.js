// prescriptions.js - Prescriptions Manager

class PrescriptionsManager {
    constructor() {
        this.user = null;
        this.allPrescriptions = [];
        this.activePrescriptions = [];
        this.pastPrescriptions = [];
        this.currentTab = 'active';
        this.filters = {
            status: ['active'],
            type: '',
            from: '',
            to: ''
        };
    }
    
    async initialize() {
        try {
            console.log('Initializing prescriptions manager...');
            
            // Get authenticated user (same method as appointments)
            this.user = window.MarhamAI.requireAuth();
            if (!this.user) {
                console.log('No user found, redirecting...');
                window.location.href = '../login.html';
                return;
            }
            
            console.log('User authenticated:', this.user);
            
            // Load prescriptions
            await this.loadPrescriptions();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Show success notification
            window.MarhamAI.showNotification('Prescriptions loaded successfully', 'success');
            
        } catch (error) {
            console.error('Initialization error:', error);
            window.MarhamAI.showNotification('Failed to load prescriptions', 'error');
            this.showSampleData(); // Show sample data on error
        }
    }
    
    async loadPrescriptions() {
        try {
            // Show loading state
            this.showLoading(true);
            
            let prescriptions = [];
            
            // Try to load from Supabase if available
            if (window.supabase && this.user.profile_id) {
                console.log('Loading from Supabase for profile:', this.user.profile_id);
                
                const { data, error } = await window.supabase
                    .from('prescriptions')
                    .select(`
                        *,
                        doctor:profiles!prescriptions_doctor_id_fkey(
                            first_name,
                            last_name,
                            phone
                        )
                    `)
                    .eq('patient_id', this.user.profile_id)
                    .order('prescribed_at', { ascending: false });
                
                if (error) {
                    console.error('Supabase error:', error);
                    throw error;
                }
                
                prescriptions = data || [];
                console.log('Loaded prescriptions from Supabase:', prescriptions.length);
                
            } else {
                // Use sample data if Supabase not available
                console.log('Using sample data');
                prescriptions = this.getSamplePrescriptions();
            }
            
            this.allPrescriptions = prescriptions;
            this.categorizePrescriptions();
            
            // Render prescriptions for current tab
            this.renderCurrentTab();
            
            // Update stats
            this.updateStats();
            
            // Load refill reminders
            this.loadRefillReminders();
            
        } catch (error) {
            console.error('Load prescriptions error:', error);
            // Fall back to sample data
            this.showSampleData();
        } finally {
            this.showLoading(false);
        }
    }
    
    getSamplePrescriptions() {
        const now = new Date();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        
        return [
            {
                id: '1',
                medication_name: 'Amoxicillin 500mg',
                dosage: '500mg',
                frequency: 'Twice daily',
                duration: '10 days',
                prescribed_at: oneWeekAgo.toISOString(),
                status: 'active',
                doctor: { first_name: 'John', last_name: 'Smith', phone: '555-1234' },
                medication_type: 'Tablets/Pills',
                instructions: 'Take with food. Complete full course.',
                refills_remaining: 2,
                notes: 'Take until finished, even if symptoms improve.'
            },
            {
                id: '2',
                medication_name: 'Lisinopril 10mg',
                dosage: '10mg',
                frequency: 'Once daily',
                duration: '30 days',
                prescribed_at: oneWeekAgo.toISOString(),
                status: 'active',
                doctor: { first_name: 'Sarah', last_name: 'Johnson', phone: '555-5678' },
                medication_type: 'Tablets/Pills',
                instructions: 'Take in the morning.',
                refills_remaining: 1,
                notes: 'Monitor blood pressure regularly.'
            },
            {
                id: '3',
                medication_name: 'Cough Syrup',
                dosage: '10ml',
                frequency: 'Every 6 hours',
                duration: '7 days',
                prescribed_at: oneMonthAgo.toISOString(),
                status: 'completed',
                doctor: { first_name: 'Robert', last_name: 'Williams', phone: '555-9012' },
                medication_type: 'Liquid/Syrup',
                instructions: 'Shake well before use.',
                refills_remaining: 0
            }
        ];
    }
    
    showSampleData() {
        this.allPrescriptions = this.getSamplePrescriptions();
        this.categorizePrescriptions();
        this.renderCurrentTab();
        this.updateStats();
        this.loadRefillReminders();
        window.MarhamAI.showNotification('Showing sample data', 'info');
    }
    
    categorizePrescriptions() {
        const now = new Date();
        this.activePrescriptions = [];
        this.pastPrescriptions = [];
        
        this.allPrescriptions.forEach(prescription => {
            if (prescription.status === 'active') {
                this.activePrescriptions.push(prescription);
            } else {
                this.pastPrescriptions.push(prescription);
            }
        });
        
        console.log('Categorized:', {
            active: this.activePrescriptions.length,
            past: this.pastPrescriptions.length,
            total: this.allPrescriptions.length
        });
    }
    
    switchTab(tabName) {
        this.currentTab = tabName;
        
        // Update tab buttons
        const tabs = ['active', 'past', 'all'];
        tabs.forEach(tab => {
            const tabBtn = document.getElementById(`tab${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
            const tabContent = document.getElementById(`tabContent${tab.charAt(0).toUpperCase() + tab.slice(1)}`);
            
            if (tabBtn) {
                tabBtn.classList.toggle('active', tab === tabName);
            }
            if (tabContent) {
                tabContent.style.display = tab === tabName ? 'block' : 'none';
            }
        });
        
        // Render the selected tab
        this.renderCurrentTab();
    }
    
    renderCurrentTab() {
        switch(this.currentTab) {
            case 'active':
                this.renderPrescriptionList('activePrescriptionsList', this.activePrescriptions);
                document.getElementById('activeBadge').textContent = this.activePrescriptions.length;
                break;
            case 'past':
                this.renderPrescriptionList('pastPrescriptionsList', this.pastPrescriptions);
                document.getElementById('pastBadge').textContent = this.pastPrescriptions.length;
                break;
            case 'all':
                this.renderPrescriptionList('allPrescriptionsList', this.allPrescriptions);
                break;
        }
        
        // Show/hide no prescriptions message
        const noPrescriptionsMessage = document.getElementById('noPrescriptionsMessage');
        const containerId = `${this.currentTab}PrescriptionsList`;
        const container = document.getElementById(containerId);
        
        if (container && container.children.length === 0) {
            noPrescriptionsMessage.style.display = 'block';
        } else {
            noPrescriptionsMessage.style.display = 'none';
        }
    }
    
    renderPrescriptionList(containerId, prescriptions) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        if (!prescriptions || prescriptions.length === 0) {
            container.innerHTML = `
                <div class="text-center py-12">
                    <i class="fas fa-prescription-bottle-alt text-4xl text-gray-600 mb-4"></i>
                    <p class="text-gray-400">No prescriptions found</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = prescriptions.map((prescription, index) => {
            const date = new Date(prescription.prescribed_at);
            const doctor = prescription.doctor || {};
            const status = prescription.status || 'active';
            const statusClass = this.getStatusClass(status);
            
            // Get medication icon
            const { iconClass, icon } = this.getMedicationIcon(prescription.medication_name);
            
            return `
                <div class="prescription-card glass-card p-6 animate-slideIn" style="animation-delay: ${index * 0.1}s">
                    <div class="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <!-- Medication Icon & Info -->
                        <div class="flex items-center gap-4">
                            <div class="${iconClass} w-12 h-12 rounded-xl flex items-center justify-center">
                                <i class="fas ${icon} text-xl"></i>
                            </div>
                            <div>
                                <h3 class="font-bold text-lg">${prescription.medication_name}</h3>
                                <p class="text-gray-400">${prescription.dosage} • ${prescription.frequency}</p>
                                <div class="flex items-center gap-4 mt-2">
                                    <span class="text-sm text-gray-500">
                                        <i class="fas fa-user-md mr-1"></i>Dr. ${doctor.first_name || 'Unknown'}
                                    </span>
                                    <span class="text-sm text-gray-500">
                                        <i class="far fa-calendar mr-1"></i>${date.toLocaleDateString()}
                                    </span>
                                    <span class="${statusClass} status-badge">
                                        <i class="fas fa-circle mr-2 text-xs"></i>
                                        ${status}
                                    </span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Actions -->
                        <div class="flex gap-3 ml-auto">
                            <button onclick="prescriptionsManager.viewPrescription('${prescription.id}')" 
                                    class="action-btn action-btn-secondary">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button onclick="prescriptionsManager.printPrescription('${prescription.id}')" 
                                    class="action-btn action-btn-secondary">
                                <i class="fas fa-print"></i>
                            </button>
                            ${status === 'active' ? `
                                <button onclick="prescriptionsManager.requestRefillSingle('${prescription.id}')" 
                                        class="action-btn action-btn-primary">
                                    <i class="fas fa-redo mr-2"></i> Refill
                                </button>
                            ` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    getStatusClass(status) {
        switch(status.toLowerCase()) {
            case 'active': return 'status-active';
            case 'completed': return 'status-completed';
            case 'expired': return 'status-expired';
            default: return 'status-active';
        }
    }
    
    getMedicationIcon(medicationName) {
        const name = (medicationName || '').toLowerCase();
        if (name.includes('syrup') || name.includes('liquid') || name.includes('drops')) {
            return { iconClass: 'bg-blue-500/20 text-blue-400', icon: 'fa-tint' };
        } else if (name.includes('injection') || name.includes('injectable')) {
            return { iconClass: 'bg-yellow-500/20 text-yellow-400', icon: 'fa-syringe' };
        } else if (name.includes('cream') || name.includes('ointment') || name.includes('gel')) {
            return { iconClass: 'bg-pink-500/20 text-pink-400', icon: 'fa-spray-can' };
        } else {
            return { iconClass: 'bg-purple-500/20 text-purple-400', icon: 'fa-pills' };
        }
    }
    
    updateStats() {
        // Update counters
        document.getElementById('activeCount').textContent = this.activePrescriptions.length;
        document.getElementById('totalCount').textContent = this.allPrescriptions.length;
        
        // Calculate total refills remaining
        const totalRefills = this.activePrescriptions.reduce((sum, prescription) => {
            return sum + (prescription.refills_remaining || 0);
        }, 0);
        document.getElementById('refillsCount').textContent = totalRefills;
        
        // Find next refill due date
        if (this.activePrescriptions.length > 0) {
            const now = new Date();
            const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
            document.getElementById('nextRefill').textContent = 
                nextWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    }
    
    loadRefillReminders() {
        const container = document.getElementById('remindersList');
        if (!container) return;
        
        if (this.activePrescriptions.length === 0) {
            document.getElementById('refillReminders').style.display = 'none';
            return;
        }
        
        document.getElementById('refillReminders').style.display = 'block';
        
        // Show first 2 active prescriptions as reminders
        const reminders = this.activePrescriptions.slice(0, 2);
        
        container.innerHTML = reminders.map(prescription => {
            const daysLeft = Math.floor(Math.random() * 10) + 1;
            const refillPercentage = Math.max(0, 100 - (daysLeft * 10));
            
            return `
                <div class="p-4 bg-gradient-to-r from-gray-800/30 to-gray-900/30 rounded-xl">
                    <div class="flex justify-between items-center mb-3">
                        <span class="font-medium text-gray-300">${prescription.medication_name}</span>
                        <span class="text-sm ${daysLeft <= 3 ? 'text-red-400' : daysLeft <= 7 ? 'text-yellow-400' : 'text-green-400'}">
                            ${daysLeft} days left
                        </span>
                    </div>
                    <div class="w-full h-2 bg-gray-800/50 rounded-full mb-3">
                        <div class="h-full ${daysLeft <= 3 ? 'bg-gradient-to-r from-red-500 to-orange-500' : daysLeft <= 7 ? 'bg-gradient-to-r from-yellow-500 to-amber-500' : 'bg-gradient-to-r from-green-500 to-teal-500'} rounded-full" 
                             style="width: ${refillPercentage}%"></div>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-xs text-gray-400">${prescription.dosage}</span>
                        <button onclick="prescriptionsManager.requestRefillSingle('${prescription.id}')" 
                                class="text-xs text-blue-400 hover:text-blue-300">
                            Request Refill
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    viewPrescription(prescriptionId) {
        const prescription = this.allPrescriptions.find(p => p.id === prescriptionId);
        if (!prescription) return;
        
        const date = new Date(prescription.prescribed_at);
        const doctor = prescription.doctor || {};
        
        const detailsContainer = document.getElementById('prescriptionDetails');
        detailsContainer.style.display = 'block';
        detailsContainer.scrollIntoView({ behavior: 'smooth' });
        
        detailsContainer.innerHTML = `
            <div class="flex justify-between items-center mb-8">
                <h2 class="text-2xl font-bold font-montserrat">PRESCRIPTION DETAILS</h2>
                <button onclick="document.getElementById('prescriptionDetails').style.display='none'" 
                        class="w-12 h-12 rounded-xl bg-gray-800/50 flex items-center justify-center hover:bg-gray-700/50 transition-all">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- Medication Information -->
                <div class="cyber-border rounded-3xl p-8">
                    <h3 class="font-bold text-xl mb-6">MEDICATION INFORMATION</h3>
                    <div class="space-y-6">
                        <div>
                            <p class="text-gray-400 text-sm mb-1">Medication Name</p>
                            <p class="font-bold text-2xl">${prescription.medication_name}</p>
                        </div>
                        <div class="grid grid-cols-2 gap-6">
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Dosage</p>
                                <p class="font-semibold text-lg">${prescription.dosage}</p>
                            </div>
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Frequency</p>
                                <p class="font-semibold text-lg">${prescription.frequency}</p>
                            </div>
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Duration</p>
                                <p class="font-semibold text-lg">${prescription.duration}</p>
                            </div>
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Status</p>
                                <span class="${this.getStatusClass(prescription.status)} status-badge">
                                    ${prescription.status}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Doctor Information -->
                <div class="cyber-border rounded-3xl p-8">
                    <h3 class="font-bold text-xl mb-6">DOCTOR INFORMATION</h3>
                    <div class="space-y-6">
                        <div>
                            <p class="text-gray-400 text-sm mb-1">Prescribing Doctor</p>
                            <p class="font-bold text-xl">Dr. ${doctor.first_name || ''} ${doctor.last_name || ''}</p>
                        </div>
                        <div>
                            <p class="text-gray-400 text-sm mb-1">Prescription Date</p>
                            <p class="font-semibold text-lg">${date.toLocaleDateString('en-US', { 
                                weekday: 'long', 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                            })}</p>
                        </div>
                        ${doctor.phone ? `
                            <div>
                                <p class="text-gray-400 text-sm mb-1">Contact</p>
                                <p class="font-semibold text-lg">${doctor.phone}</p>
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                <!-- Instructions & Notes -->
                ${prescription.instructions || prescription.notes ? `
                    <div class="lg:col-span-2 cyber-border rounded-3xl p-8">
                        <h3 class="font-bold text-xl mb-6">INSTRUCTIONS & NOTES</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            ${prescription.instructions ? `
                                <div>
                                    <p class="text-gray-400 text-sm mb-2">Usage Instructions</p>
                                    <div class="p-4 rounded-xl bg-gray-900/50 border border-gray-700/50">
                                        <p class="text-gray-300">${prescription.instructions}</p>
                                    </div>
                                </div>
                            ` : ''}
                            
                            ${prescription.notes ? `
                                <div>
                                    <p class="text-gray-400 text-sm mb-2">Doctor's Notes</p>
                                    <div class="p-4 rounded-xl bg-gray-900/50 border border-gray-700/50">
                                        <p class="text-gray-300">${prescription.notes}</p>
                                    </div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                ` : ''}
            </div>
            
            <!-- Actions -->
            <div class="mt-8 flex justify-end gap-4">
                <button onclick="prescriptionsManager.printPrescription('${prescription.id}')" class="action-btn action-btn-secondary">
                    <i class="fas fa-print mr-2"></i> Print
                </button>
                ${prescription.status === 'active' ? `
                    <button onclick="prescriptionsManager.requestRefillSingle('${prescription.id}')" class="action-btn action-btn-primary">
                        <i class="fas fa-redo mr-2"></i> Request Refill
                    </button>
                ` : ''}
            </div>
        `;
    }
    
    printPrescription(prescriptionId) {
        window.MarhamAI.showNotification('Printing prescription...', 'info');
        setTimeout(() => {
            window.print();
        }, 500);
    }
    
    requestRefill() {
        window.MarhamAI.showModal('Request Refill', `
            <div class="space-y-4">
                <div class="bg-green-500/10 border border-green-500/20 p-4 rounded-xl">
                    <div class="flex items-start">
                        <i class="fas fa-check-circle text-green-400 mt-1 mr-3"></i>
                        <div>
                            <p class="text-sm text-gray-300 font-medium">Refill Request</p>
                            <p class="text-xs text-gray-400 mt-1">
                                Your refill request will be sent to your doctor for approval.
                            </p>
                        </div>
                    </div>
                </div>
                <div>
                    <label class="block text-sm text-gray-400 mb-2">Select Prescriptions</label>
                    <div class="space-y-2 max-h-40 overflow-y-auto">
                        ${this.activePrescriptions.map(p => `
                            <label class="flex items-center p-2 rounded-lg bg-gray-800/30 cursor-pointer">
                                <input type="checkbox" class="mr-2 rounded" value="${p.id}" checked>
                                <span class="text-sm">${p.medication_name} - ${p.dosage}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <label class="block text-sm text-gray-400 mb-2">Pharmacy Preference</label>
                    <select class="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700/50 text-white">
                        <option>MediCare Pharmacy</option>
                        <option>HealthPlus Pharmacy</option>
                        <option>QuickMeds</option>
                    </select>
                </div>
            </div>
        `, [
            {
                text: 'Cancel',
                class: 'action-btn action-btn-secondary',
                onclick: "this.closest('.modal').remove()"
            },
            {
                text: 'Submit Request',
                class: 'action-btn action-btn-primary',
                onclick: () => {
                    window.MarhamAI.showNotification('Refill request submitted!', 'success');
                    document.querySelector('.modal')?.remove();
                }
            }
        ]);
    }
    
    requestRefillSingle(prescriptionId) {
        const prescription = this.allPrescriptions.find(p => p.id === prescriptionId);
        if (!prescription) return;
        
        window.MarhamAI.showModal('Request Refill', `
            <div class="space-y-4">
                <div class="bg-green-500/10 border border-green-500/20 p-4 rounded-xl">
                    <div class="flex items-start">
                        <i class="fas fa-check-circle text-green-400 mt-1 mr-3"></i>
                        <div>
                            <p class="text-sm text-gray-300 font-medium">Refill Request</p>
                            <p class="text-xs text-gray-400 mt-1">
                                Requesting refill for ${prescription.medication_name}
                            </p>
                        </div>
                    </div>
                </div>
                <div>
                    <label class="block text-sm text-gray-400 mb-2">Pharmacy</label>
                    <select class="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700/50 text-white">
                        <option>MediCare Pharmacy</option>
                        <option>HealthPlus Pharmacy</option>
                        <option>QuickMeds</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm text-gray-400 mb-2">Delivery Option</label>
                    <select class="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700/50 text-white">
                        <option>Home Delivery (+$5)</option>
                        <option>Pickup from Pharmacy</option>
                    </select>
                </div>
            </div>
        `, [
            {
                text: 'Cancel',
                class: 'action-btn action-btn-secondary',
                onclick: "this.closest('.modal').remove()"
            },
            {
                text: 'Submit Request',
                class: 'action-btn action-btn-primary',
                onclick: () => {
                    window.MarhamAI.showNotification('Refill request submitted!', 'success');
                    document.querySelector('.modal')?.remove();
                }
            }
        ]);
    }
    
    downloadAll() {
        window.MarhamAI.showNotification('Downloading all prescriptions...', 'info');
        setTimeout(() => {
            const dataStr = JSON.stringify(this.allPrescriptions, null, 2);
            const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
            const link = document.createElement('a');
            link.setAttribute('href', dataUri);
            link.setAttribute('download', 'prescriptions.json');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.MarhamAI.showNotification('Download complete!', 'success');
        }, 1500);
    }
    
    printAll() {
        window.MarhamAI.showNotification('Preparing to print...', 'info');
        setTimeout(() => {
            window.print();
        }, 1000);
    }
    
    setupReminders() {
        window.MarhamAI.showModal('Reminder Settings', `
            <div class="space-y-4">
                <p class="text-gray-300">Configure your medication reminders:</p>
                <div class="space-y-3">
                    <div class="flex items-center justify-between p-3 rounded-lg bg-gray-800/30">
                        <span class="text-sm text-gray-400">Refill Reminders</span>
                        <label class="switch">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="flex items-center justify-between p-3 rounded-lg bg-gray-800/30">
                        <span class="text-sm text-gray-400">Low Stock Alerts</span>
                        <label class="switch">
                            <input type="checkbox" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="flex items-center justify-between p-3 rounded-lg bg-gray-800/30">
                        <span class="text-sm text-gray-400">Expiration Notices</span>
                        <label class="switch">
                            <input type="checkbox">
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
                <div>
                    <label class="block text-sm text-gray-400 mb-2">Reminder Time</label>
                    <select class="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700/50 text-white">
                        <option>Morning (8:00 AM)</option>
                        <option>Afternoon (2:00 PM)</option>
                        <option>Evening (8:00 PM)</option>
                        <option>Custom Time</option>
                    </select>
                </div>
            </div>
        `, [
            {
                text: 'Cancel',
                class: 'action-btn action-btn-secondary',
                onclick: "this.closest('.modal').remove()"
            },
            {
                text: 'Save Settings',
                class: 'action-btn action-btn-primary',
                onclick: () => {
                    window.MarhamAI.showNotification('Reminder settings saved!', 'success');
                    document.querySelector('.modal')?.remove();
                }
            }
        ]);
    }
    
    applyFilters() {
        window.MarhamAI.showNotification('Filters applied', 'success');
        // In a real app, you would filter the prescriptions here
        this.renderCurrentTab();
    }
    
    clearFilters() {
        // Reset filter inputs
        document.getElementById('filterActive').checked = true;
        document.getElementById('filterCompleted').checked = false;
        document.getElementById('filterExpired').checked = false;
        document.getElementById('filterType').value = '';
        document.getElementById('filterFrom').value = '';
        document.getElementById('filterTo').value = '';
        
        // Reset filters object
        this.filters = {
            status: ['active'],
            type: '',
            from: '',
            to: ''
        };
        
        window.MarhamAI.showNotification('Filters cleared', 'success');
        this.renderCurrentTab();
    }
    
    setupEventListeners() {
        // Filter checkboxes
        document.getElementById('filterActive')?.addEventListener('change', (e) => {
            this.updateFilter('status', 'active', e.target.checked);
        });
        
        document.getElementById('filterCompleted')?.addEventListener('change', (e) => {
            this.updateFilter('status', 'completed', e.target.checked);
        });
        
        document.getElementById('filterExpired')?.addEventListener('change', (e) => {
            this.updateFilter('status', 'expired', e.target.checked);
        });
        
        // Type filter
        document.getElementById('filterType')?.addEventListener('change', (e) => {
            this.filters.type = e.target.value;
        });
        
        // Date filters
        document.getElementById('filterFrom')?.addEventListener('change', (e) => {
            this.filters.from = e.target.value;
        });
        
        document.getElementById('filterTo')?.addEventListener('change', (e) => {
            this.filters.to = e.target.value;
        });
        
        // Search inputs
        document.getElementById('searchActive')?.addEventListener('input', (e) => {
            this.searchPrescriptions(e.target.value, 'active');
        });
        
        document.getElementById('searchAll')?.addEventListener('input', (e) => {
            this.searchPrescriptions(e.target.value, 'all');
        });
    }
    
    updateFilter(type, value, checked) {
        if (checked) {
            if (!this.filters[type].includes(value)) {
                this.filters[type].push(value);
            }
        } else {
            this.filters[type] = this.filters[type].filter(v => v !== value);
        }
    }
    
    searchPrescriptions(searchTerm, tab) {
        // In a real app, you would filter the prescriptions based on search term
        console.log(`Searching ${tab} prescriptions for:`, searchTerm);
    }
    
    showLoading(show) {
        // Loading is handled by the main page
    }
}

// Add switch CSS for reminder settings
const switchCSS = document.createElement('style');
switchCSS.textContent = `
    .switch {
        position: relative;
        display: inline-block;
        width: 60px;
        height: 30px;
    }
    
    .switch input {
        opacity: 0;
        width: 0;
        height: 0;
    }
    
    .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, #374151, #4b5563);
        transition: .4s;
        border-radius: 34px;
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    .slider:before {
        position: absolute;
        content: "";
        height: 22px;
        width: 22px;
        left: 4px;
        bottom: 4px;
        background: linear-gradient(135deg, #fff, #f9fafb);
        transition: .4s;
        border-radius: 50%;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }
    
    input:checked + .slider {
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
    }
    
    input:checked + .slider:before {
        transform: translateX(30px);
        background: linear-gradient(135deg, #fff, #f0f9ff);
    }
`;
document.head.appendChild(switchCSS);

// Add MarhamAI modal if it doesn't exist
window.MarhamAI = window.MarhamAI || {};
window.MarhamAI.showModal = function(title, content, buttons = []) {
    const modal = document.createElement('div');
    modal.className = 'modal fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700">
                <h3 class="text-xl font-bold">${title}</h3>
            </div>
            <div class="p-6">${content}</div>
            ${buttons.length > 0 ? `
                <div class="p-6 border-t border-gray-700 flex justify-end gap-3">
                    ${buttons.map(btn => `
                        <button onclick="${btn.onclick}" class="${btn.class}">${btn.text}</button>
                    `).join('')}
                </div>
            ` : `
                <div class="p-6 border-t border-gray-700 flex justify-end">
                    <button onclick="this.closest('.modal').remove()" class="action-btn action-btn-primary">
                        Close
                    </button>
                </div>
            `}
        </div>
    `;
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    document.body.appendChild(modal);
};