// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ DOCTOR SEARCH
(function() {
    'use strict';
    
    class DoctorSearch {
        constructor(user) {
            this.user = user;
            this.doctors = [];
            this.filteredDoctors = [];
            this.currentPage = 0;
            this.pageSize = 9;
            this.filters = {};
            this.premiumEffects = true;
            this.initialize();
        }
        
        async initialize() {
            try {
                console.log('🔍 Initializing Doctor Search...');
                
                // Add premium loading animation
                this.showPremiumLoading();
                
                // Initialize premium animations
                this.initializePremiumAnimations();
                
                // Load doctors
                await this.loadDoctors();
                
                // Setup event listeners
                this.setupEventListeners();
                
                // Initialize search tips animation
                this.initializeSearchTips();
                
                console.log('✅ Doctor Search initialized successfully');
                
            } catch (error) {
                console.error('Doctor search initialization error:', error);
                window.MarhamAI.showPremiumNotification('Failed to initialize doctor search', 'error');
            } finally {
                this.hidePremiumLoading();
            }
        }
        
        showPremiumLoading() {
            const loadingHtml = `
                <div class="premium-search-loading">
                    <div class="premium-search-spinner">
                        <div class="search-spinner-ring"></div>
                        <div class="search-spinner-dot"></div>
                    </div>
                    <div class="premium-loading-text">
                        <p class="text-xl font-bold gradient-text mb-2">Searching Premium Doctors</p>
                        <p class="text-gray-400">Finding the best healthcare professionals for you</p>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', loadingHtml);
        }
        
        hidePremiumLoading() {
            const loading = document.querySelector('.premium-search-loading');
            if (loading) {
                loading.style.opacity = '0';
                setTimeout(() => loading.remove(), 300);
            }
        }
        
        async loadDoctors() {
            try {
                // ✅ FIXED QUERY: Use the correct relationship path
                const { data: doctorProfiles, error } = await window.supabase
                    .from('doctor_profiles')
                    .select(`
                        *,
                        profiles!doctor_profiles_profile_id_fkey(
                            first_name,
                            last_name,
                            city,
                            phone,
                            avatar_url
                        )
                    `)
                    .eq('verification_status', 'verified')
                    .eq('is_accepting_new_patients', true);
                
                if (error) {
                    console.error('Database error:', error);
                    // Fallback to simple query
                    await this.loadDoctorsFallback();
                    return;
                }
                
                // Get availability for each doctor
                this.doctors = await Promise.all(
                    (doctorProfiles || []).map(async (doctor) => {
                        const nextAvailable = await this.getNextAvailableSlot(doctor.id);
                        const reviews = await this.getDoctorReviews(doctor.id);
                        
                        return {
                            ...doctor,
                            avgRating: this.calculateAverageRating(reviews),
                            reviewCount: reviews.length,
                            nextAvailable: nextAvailable,
                            availabilityStatus: this.getAvailabilityStatus(nextAvailable)
                        };
                    })
                );
                
                // Apply initial filters
                this.applyFilters();
                
                // Render doctors with premium animation
                this.renderDoctorsWithAnimation();
                
                // Update count
                this.updateDoctorCount();
                
            } catch (error) {
                console.error('Load doctors error:', error);
                await this.loadDoctorsFallback();
            }
        }
        
        async loadDoctorsFallback() {
            try {
                console.log('Using fallback method to load doctors...');
                
                // Get profiles with doctor role
                const { data: profiles, error: profilesError } = await window.supabase
                    .from('profiles')
                    .select('*')
                    .eq('role', 'doctor');
                
                if (profilesError) throw profilesError;
                
                // Get doctor profiles
                const { data: doctorProfiles, error: doctorError } = await window.supabase
                    .from('doctor_profiles')
                    .select('*');
                
                if (doctorError) throw doctorError;
                
                // Combine data manually
                this.doctors = profiles.map(profile => {
                    const doctorProfile = doctorProfiles.find(dp => dp.profile_id === profile.id);
                    
                    return {
                        id: profile.id,
                        profile_id: profile.id,
                        first_name: profile.first_name,
                        last_name: profile.last_name,
                        city: profile.city,
                        phone: profile.phone,
                        avatar_url: profile.avatar_url,
                        specialization: doctorProfile?.specialization || 'General Physician',
                        experience_years: doctorProfile?.experience_years || 0,
                        consultation_fee: doctorProfile?.consultation_fee || 50,
                        rating: doctorProfile?.rating || 4.5,
                        verification_status: doctorProfile?.verification_status || 'pending',
                        is_accepting_new_patients: doctorProfile?.is_accepting_new_patients || true,
                        languages_spoken: doctorProfile?.languages_spoken || ['English', 'Urdu'],
                        avgRating: doctorProfile?.rating || 4.5,
                        reviewCount: 0,
                        nextAvailable: null,
                        availabilityStatus: { status: 'available', nextAvailable: 'Tomorrow' }
                    };
                }).filter(doctor => 
                    doctor.verification_status === 'verified' && 
                    doctor.is_accepting_new_patients === true
                );
                
                this.applyFilters();
                this.renderDoctorsWithAnimation();
                this.updateDoctorCount();
                
            } catch (error) {
                console.error('Fallback load error:', error);
                this.showNoDoctors();
            }
        }
        
        async getNextAvailableSlot(doctorId) {
            try {
                const today = new Date().toISOString().split('T')[0];
                
                const { data: slots, error } = await window.supabase
                    .from('appointment_slots')
                    .select('*')
                    .eq('doctor_id', doctorId)
                    .eq('is_booked', false)
                    .gte('slot_date', today)
                    .order('slot_date', { ascending: true })
                    .order('start_time', { ascending: true })
                    .limit(1)
                    .single();
                
                if (error) return null;
                return slots;
                
            } catch (error) {
                console.error('Get availability error:', error);
                return null;
            }
        }
        
        async getDoctorReviews(doctorId) {
            try {
                const { data: reviews, error } = await window.supabase
                    .from('reviews')
                    .select('rating')
                    .eq('doctor_id', doctorId);
                
                if (error) return [];
                return reviews;
                
            } catch (error) {
                console.error('Get reviews error:', error);
                return [];
            }
        }
        
        calculateAverageRating(reviews) {
            if (!reviews || reviews.length === 0) return 4.5;
            const sum = reviews.reduce((total, review) => total + review.rating, 0);
            return (sum / reviews.length).toFixed(1);
        }
        
        getAvailabilityStatus(slot) {
            if (!slot) {
                return { status: 'offline', nextAvailable: null, color: 'text-danger' };
            }
            
            const slotDate = new Date(slot.slot_date);
            const today = new Date();
            const diffTime = slotDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays === 0) {
                return { 
                    status: 'available', 
                    nextAvailable: 'Today', 
                    color: 'text-success',
                    icon: 'fas fa-bolt'
                };
            } else if (diffDays === 1) {
                return { 
                    status: 'available', 
                    nextAvailable: 'Tomorrow', 
                    color: 'text-success',
                    icon: 'fas fa-calendar-check'
                };
            } else if (diffDays <= 3) {
                return { 
                    status: 'available', 
                    nextAvailable: `in ${diffDays} days`, 
                    color: 'text-warning',
                    icon: 'fas fa-clock'
                };
            } else {
                return { 
                    status: 'busy', 
                    nextAvailable: `in ${diffDays} days`, 
                    color: 'text-gray-400',
                    icon: 'fas fa-calendar'
                };
            }
        }
        
        applyFilters() {
            // Get filter values
            this.filters = {
                specialization: document.getElementById('specializationFilter')?.value || '',
                location: document.getElementById('locationFilter')?.value || '',
                availability: document.getElementById('availabilityFilter')?.value || '',
                rating: parseFloat(document.getElementById('ratingFilter')?.value) || 0,
                sortBy: document.getElementById('sortBy')?.value || 'rating',
                minFee: parseFloat(document.querySelector('input[placeholder="Min"]')?.value) || 0,
                maxFee: parseFloat(document.querySelector('input[placeholder="Max"]')?.value) || 1000
            };
            
            // Apply filters with premium animations
            this.animateFilterChange();
            
            // Filter doctors
            this.filteredDoctors = this.doctors.filter(doctor => {
                // Specialization filter
                if (this.filters.specialization && 
                    doctor.specialization?.toLowerCase() !== this.filters.specialization.toLowerCase()) {
                    return false;
                }
                
                // Location filter
                if (this.filters.location && 
                    doctor.city?.toLowerCase() !== this.filters.location.toLowerCase()) {
                    return false;
                }
                
                // Rating filter
                if (this.filters.rating > 0 && doctor.avgRating < this.filters.rating) {
                    return false;
                }
                
                // Availability filter
                if (this.filters.availability) {
                    if (this.filters.availability === 'today' && 
                        doctor.availabilityStatus.nextAvailable !== 'Today') {
                        return false;
                    }
                    if (this.filters.availability === 'tomorrow' && 
                        doctor.availabilityStatus.nextAvailable !== 'Tomorrow') {
                        return false;
                    }
                    if (this.filters.availability === 'this_week' && 
                        (!doctor.nextAvailable || 
                         new Date(doctor.nextAvailable.slot_date) > new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))) {
                        return false;
                    }
                }
                
                // Fee filter
                if (doctor.consultation_fee < this.filters.minFee || 
                    doctor.consultation_fee > this.filters.maxFee) {
                    return false;
                }
                
                return true;
            });
            
            // Sort doctors
            this.sortDoctors();
            
            // Update count with animation
            this.animateDoctorCount();
            
            // Reset pagination
            this.currentPage = 0;
            
            // Render doctors
            this.renderDoctorsWithAnimation();
        }
        
        animateFilterChange() {
            const filterCard = document.querySelector('.filter-card');
            if (filterCard) {
                filterCard.classList.add('premium-filter-active');
                setTimeout(() => {
                    filterCard.classList.remove('premium-filter-active');
                }, 500);
            }
        }
        
        animateDoctorCount() {
            const countElement = document.getElementById('doctorCount');
            if (countElement) {
                countElement.classList.add('premium-count-change');
                setTimeout(() => {
                    countElement.classList.remove('premium-count-change');
                }, 500);
            }
        }
        
        sortDoctors() {
            const sortBy = this.filters.sortBy || 'rating';
            
            this.filteredDoctors.sort((a, b) => {
                switch (sortBy) {
                    case 'rating':
                        return b.avgRating - a.avgRating;
                    case 'experience':
                        return b.experience_years - a.experience_years;
                    case 'fee':
                        return a.consultation_fee - b.consultation_fee;
                    case 'availability':
                        if (!a.nextAvailable && !b.nextAvailable) return 0;
                        if (!a.nextAvailable) return 1;
                        if (!b.nextAvailable) return -1;
                        return new Date(a.nextAvailable.slot_date) - new Date(b.nextAvailable.slot_date);
                    default:
                        return 0;
                }
            });
        }
        
        renderDoctorsWithAnimation() {
            const container = document.getElementById('doctorsGrid');
            if (!container) return;
            
            // Add fade out animation
            container.style.opacity = '0.5';
            container.style.transform = 'scale(0.98)';
            
            setTimeout(() => {
                this.renderDoctors();
                
                // Add fade in animation
                container.style.opacity = '1';
                container.style.transform = 'scale(1)';
                container.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            }, 200);
        }
        
        renderDoctors() {
            const container = document.getElementById('doctorsGrid');
            const loadMoreBtn = document.getElementById('loadMoreBtn');
            
            if (!container) return;
            
            // Calculate pagination
            const startIndex = this.currentPage * this.pageSize;
            const endIndex = startIndex + this.pageSize;
            const doctorsToShow = this.filteredDoctors.slice(startIndex, endIndex);
            
            if (doctorsToShow.length === 0) {
                this.showNoDoctors();
                return;
            }
            
            // Show/hide load more button
            if (loadMoreBtn) {
                if (endIndex < this.filteredDoctors.length) {
                    loadMoreBtn.style.display = 'inline-flex';
                    loadMoreBtn.classList.add('premium-load-more');
                } else {
                    loadMoreBtn.style.display = 'none';
                }
            }
            
            // Render doctors with premium effects
            container.innerHTML = doctorsToShow.map((doctor, index) => {
                const availability = doctor.availabilityStatus;
                
                return `
                    <div class="premium-doctor-card" style="animation-delay: ${index * 100}ms">
                        <div class="premium-card doctor-card p-6 relative overflow-hidden group">
                            <!-- Premium Glow Effect -->
                            <div class="premium-card-glow"></div>
                            
                            <!-- Premium Badge -->
                            ${doctor.verification_status === 'verified' ? `
                                <div class="premium-badge absolute top-4 right-4 z-10">
                                    <i class="fas fa-check-circle text-success"></i>
                                    <span>Verified</span>
                                </div>
                            ` : ''}
                            
                            <!-- Doctor Header -->
                            <div class="flex items-start justify-between mb-4 relative z-10">
                                <div class="flex items-center gap-3">
                                    <div class="premium-avatar-container w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-secondary group-hover:scale-110 transition-transform duration-300">
                                        ${doctor.avatar_url ? 
                                            `<img src="${doctor.avatar_url}" class="w-full h-full object-cover" alt="Dr. ${doctor.first_name}">` :
                                            `<div class="w-full h-full flex items-center justify-center">
                                                <span class="text-2xl font-bold text-white">${doctor.first_name?.charAt(0) || 'D'}</span>
                                            </div>`
                                        }
                                    </div>
                                    <div>
                                        <h3 class="font-bold text-xl premium-text-gradient">Dr. ${doctor.first_name} ${doctor.last_name}</h3>
                                        <p class="text-gray-400">${doctor.specialization || 'General Physician'}</p>
                                        <div class="flex items-center gap-1 mt-1">
                                            <div class="premium-stars">
                                                ${this.generatePremiumStars(doctor.avgRating)}
                                            </div>
                                            <span class="text-sm text-gray-300">${doctor.avgRating}</span>
                                            <span class="text-sm text-gray-500">(${doctor.reviewCount} reviews)</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="premium-availability-indicator ${availability.color}">
                                    <i class="${availability.icon || 'fas fa-calendar'} mr-1"></i>
                                    <span class="text-xs font-semibold">${availability.nextAvailable || 'Unavailable'}</span>
                                </div>
                            </div>
                            
                            <!-- Doctor Info -->
                            <div class="space-y-3 mb-6 relative z-10">
                                <div class="flex items-center text-sm">
                                    <div class="premium-info-icon">
                                        <i class="fas fa-map-marker-alt"></i>
                                    </div>
                                    <span class="text-gray-300">${doctor.city || 'Location not specified'}</span>
                                </div>
                                <div class="flex items-center text-sm">
                                    <div class="premium-info-icon">
                                        <i class="fas fa-briefcase-medical"></i>
                                    </div>
                                    <span class="text-gray-300">${doctor.experience_years} years experience</span>
                                </div>
                                <div class="flex items-center text-sm">
                                    <div class="premium-info-icon">
                                        <i class="fas fa-comments"></i>
                                    </div>
                                    <span class="text-gray-300">${doctor.languages_spoken?.join(', ') || 'English, Urdu'}</span>
                                </div>
                                ${doctor.nextAvailable ? `
                                    <div class="flex items-center text-sm premium-available-soon">
                                        <div class="premium-info-icon">
                                            <i class="fas fa-calendar-check"></i>
                                        </div>
                                        <span>Available ${availability.nextAvailable}</span>
                                    </div>
                                ` : ''}
                            </div>
                            
                            <!-- Action Section -->
                            <div class="flex items-center justify-between pt-4 border-t border-gray-800 relative z-10">
                                <div>
                                    <p class="text-sm text-gray-500">Consultation Fee</p>
                                    <p class="text-2xl font-bold premium-fee-gradient">$${doctor.consultation_fee}</p>
                                </div>
                                <div class="flex gap-2 premium-action-buttons">
                                    <button onclick="viewPremiumDoctorProfile('${doctor.id}')" 
                                            class="premium-action-btn btn-secondary-action">
                                        <i class="fas fa-eye"></i>
                                        <span>View</span>
                                    </button>
                                    <button onclick="bookPremiumAppointment('${doctor.id}')" 
                                            class="premium-action-btn btn-primary-action">
                                        <i class="fas fa-calendar-plus"></i>
                                        <span>Book Now</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            
            // Initialize card animations
            this.initializeCardAnimations();
        }
        
        generatePremiumStars(rating) {
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            
            let stars = '';
            
            // Full stars
            for (let i = 0; i < fullStars; i++) {
                stars += `<i class="fas fa-star premium-star"></i>`;
            }
            
            // Half star
            if (hasHalfStar) {
                stars += `<i class="fas fa-star-half-alt premium-star"></i>`;
            }
            
            // Empty stars
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            for (let i = 0; i < emptyStars; i++) {
                stars += `<i class="far fa-star premium-star"></i>`;
            }
            
            return stars;
        }
        
        initializeCardAnimations() {
            setTimeout(() => {
                const cards = document.querySelectorAll('.premium-doctor-card');
                cards.forEach(card => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, parseInt(card.style.animationDelay || 0));
                    
                    // Add hover effect
                    card.addEventListener('mouseenter', () => {
                        card.classList.add('premium-card-hover');
                    });
                    
                    card.addEventListener('mouseleave', () => {
                        card.classList.remove('premium-card-hover');
                    });
                });
            }, 100);
        }
        
        updateDoctorCount() {
            const countElement = document.getElementById('doctorCount');
            if (countElement) {
                // Animate count change
                const currentCount = parseInt(countElement.textContent) || 0;
                const targetCount = this.filteredDoctors.length;
                
                this.animateCounter(countElement, currentCount, targetCount, 1000);
                
                // Update stats
                this.updatePremiumStats();
            }
        }
        
        animateCounter(element, start, end, duration) {
            const startTime = Date.now();
            const endTime = startTime + duration;
            
            const animate = () => {
                const now = Date.now();
                const progress = Math.min((now - startTime) / duration, 1);
                
                // Easing function
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                const currentValue = Math.floor(start + (end - start) * easeOutQuart);
                
                element.textContent = currentValue;
                
                if (now < endTime) {
                    requestAnimationFrame(animate);
                } else {
                    element.textContent = end;
                }
            };
            
            animate();
        }
        
        updatePremiumStats() {
            if (this.filteredDoctors.length === 0) return;
            
            // Calculate average rating
            const avgRating = (this.filteredDoctors.reduce((sum, doctor) => 
                sum + parseFloat(doctor.avgRating), 0) / this.filteredDoctors.length).toFixed(1);
            
            // Calculate average fee
            const avgFee = Math.round(this.filteredDoctors.reduce((sum, doctor) => 
                sum + doctor.consultation_fee, 0) / this.filteredDoctors.length);
            
            // Update stats elements
            const statElements = {
                'averageRating': document.querySelector('.premium-stats .text-accent'),
                'averageFee': document.querySelector('.premium-stats .text-primary'),
                'responseTime': document.querySelector('.premium-stats .text-success')
            };
            
            if (statElements.averageRating) {
                statElements.averageRating.textContent = avgRating;
            }
            
            if (statElements.averageFee) {
                statElements.averageFee.textContent = `$${avgFee}`;
            }
        }
        
        showLoading(show) {
            const loadingElement = document.getElementById('loadingDoctors');
            const gridElement = document.getElementById('doctorsGrid');
            const noResultsElement = document.getElementById('noDoctorsFound');
            
            if (loadingElement) {
                if (show) {
                    loadingElement.innerHTML = `
                        <div class="premium-loading-content">
                            <div class="premium-search-spinner">
                                <div class="search-spinner-ring"></div>
                                <div class="search-spinner-dot"></div>
                            </div>
                            <p class="text-gray-400 mt-4">Searching premium doctors...</p>
                        </div>
                    `;
                    loadingElement.style.display = 'block';
                } else {
                    loadingElement.style.display = 'none';
                }
            }
            
            if (gridElement) gridElement.style.display = show ? 'none' : 'grid';
            if (noResultsElement) noResultsElement.style.display = 'none';
        }
        
        showNoDoctors() {
            const gridElement = document.getElementById('doctorsGrid');
            const noResultsElement = document.getElementById('noDoctorsFound');
            const loadMoreBtn = document.getElementById('loadMoreBtn');
            
            if (gridElement) gridElement.style.display = 'none';
            
            if (noResultsElement) {
                noResultsElement.innerHTML = `
                    <div class="premium-no-results">
                        <div class="premium-no-results-icon">
                            <i class="fas fa-user-md"></i>
                        </div>
                        <h3 class="text-xl font-bold gradient-text mb-2">No Doctors Found</h3>
                        <p class="text-gray-400 mb-6">Try adjusting your filters or search criteria</p>
                        <div class="flex gap-3">
                            <button onclick="resetPremiumFilters()" 
                                    class="premium-action-btn btn-primary-action">
                                <i class="fas fa-redo mr-2"></i> Reset Filters
                            </button>
                            <button onclick="window.location.href='../features/ai-symptom-checker.html'" 
                                    class="premium-action-btn btn-secondary-action">
                                <i class="fas fa-robot mr-2"></i> Try AI Symptom Checker
                            </button>
                        </div>
                    </div>
                `;
                noResultsElement.style.display = 'block';
            }
            
            if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        }
        
        async performAISearch(query) {
            try {
                this.showLoading(true);
                
                // Add premium AI search animation
                const aiSection = document.getElementById('aiRecommendations');
                if (aiSection) {
                    aiSection.style.display = 'block';
                    aiSection.classList.add('premium-ai-section');
                    
                    // Add AI thinking animation
                    const titleElement = aiSection.querySelector('h3');
                    if (titleElement) {
                        titleElement.innerHTML = `
                            <i class="fas fa-robot animate-pulse mr-2"></i>
                            AI is analyzing "${query}"
                        `;
                    }
                }
                
                // Simulate AI processing with premium animation
                await new Promise(resolve => {
                    setTimeout(resolve, 1500);
                    
                    // Show processing animation
                    const recommendationsDiv = document.getElementById('recommendedDoctors');
                    if (recommendationsDiv) {
                        recommendationsDiv.innerHTML = `
                            <div class="premium-ai-processing">
                                <div class="ai-thinking-dots">
                                    <span></span><span></span><span></span>
                                </div>
                                <p class="text-gray-400 mt-4">Analyzing symptoms and matching with specialists...</p>
                            </div>
                        `;
                    }
                });
                
                // Filter doctors based on symptoms (premium AI logic)
                const relevantDoctors = this.doctors.filter(doctor => {
                    const queryLower = query.toLowerCase();
                    const specialization = doctor.specialization?.toLowerCase() || '';
                    
                    // Premium symptom to specialization mapping
                    const symptomMapping = {
                        'headache': ['neurologist', 'general physician', 'ent specialist'],
                        'fever': ['general physician', 'pediatrician', 'infectious disease'],
                        'cough': ['pulmonologist', 'general physician', 'allergist'],
                        'pain': ['orthopedic', 'neurologist', 'general physician', 'rheumatologist'],
                        'skin': ['dermatologist'],
                        'heart': ['cardiologist'],
                        'stomach': ['gastroenterologist'],
                        'eyes': ['ophthalmologist'],
                        'ear': ['ent specialist'],
                        'nose': ['ent specialist'],
                        'throat': ['ent specialist'],
                        'mental': ['psychiatrist', 'psychologist'],
                        'women': ['gynecologist'],
                        'children': ['pediatrician'],
                        'bone': ['orthopedic'],
                        'nerve': ['neurologist'],
                        'lung': ['pulmonologist'],
                        'digest': ['gastroenterologist'],
                        'kidney': ['urologist'],
                        'hormone': ['endocrinologist']
                    };
                    
                    // Check if doctor's specialization matches any symptoms
                    for (const [symptom, specializations] of Object.entries(symptomMapping)) {
                        if (queryLower.includes(symptom) && specializations.some(s => 
                            specialization.includes(s.toLowerCase()))) {
                            return true;
                        }
                    }
                    
                    // Check for common keywords
                    const commonKeywords = {
                        'cardio': 'cardiologist',
                        'derma': 'dermatologist',
                        'neuro': 'neurologist',
                        'ortho': 'orthopedic',
                        'gyneco': 'gynecologist',
                        'psych': 'psychiatrist',
                        'dental': 'dentist',
                        'ent': 'ent specialist',
                        'gastro': 'gastroenterologist',
                        'pulmo': 'pulmonologist'
                    };
                    
                    for (const [keyword, spec] of Object.entries(commonKeywords)) {
                        if (queryLower.includes(keyword) && specialization.includes(spec.toLowerCase())) {
                            return true;
                        }
                    }
                    
                    return false;
                }).sort((a, b) => b.avgRating - a.avgRating)
                  .slice(0, 3); // Show top 3 AI recommendations
                
                // Render AI recommendations with premium effects
                this.renderPremiumAIRecommendations(relevantDoctors, query);
                
                // Also filter the main list
                this.filteredDoctors = relevantDoctors;
                this.currentPage = 0;
                this.renderDoctorsWithAnimation();
                this.updateDoctorCount();
                
                // Show success message
                window.MarhamAI.showPremiumNotification(
                    `AI found ${relevantDoctors.length} specialist${relevantDoctors.length !== 1 ? 's' : ''} for your symptoms`,
                    'success',
                    { icon: 'fas fa-robot', duration: 3000 }
                );
                
            } catch (error) {
                console.error('AI search error:', error);
                window.MarhamAI.showPremiumNotification('AI search failed. Try manual filters.', 'error');
            } finally {
                this.showLoading(false);
            }
        }
        
        renderPremiumAIRecommendations(doctors, query) {
            const container = document.getElementById('recommendedDoctors');
            if (!container) return;
            
            if (doctors.length === 0) {
                container.innerHTML = `
                    <div class="premium-ai-no-results">
                        <div class="premium-ai-icon">
                            <i class="fas fa-robot"></i>
                        </div>
                        <p class="text-gray-400">No specific recommendations found for "${query}"</p>
                        <p class="text-sm text-gray-500 mt-2">Try consulting a General Physician or refine your symptoms</p>
                        <button onclick="window.location.href='../features/ai-symptom-checker.html'" 
                                class="premium-action-btn btn-secondary-action mt-4">
                            <i class="fas fa-stethoscope mr-2"></i> Use AI Symptom Checker
                        </button>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = doctors.map((doctor, index) => {
                const availability = doctor.availabilityStatus;
                
                return `
                    <div class="premium-ai-recommendation" style="animation-delay: ${index * 200}ms">
                        <div class="flex items-center justify-between p-4 premium-ai-card hover:bg-gradient-to-r hover:from-primary/5 hover:to-secondary/5 rounded-xl transition-all duration-300 group">
                            <div class="flex items-center gap-3">
                                <div class="premium-ai-avatar">
                                    ${doctor.avatar_url ? 
                                        `<img src="${doctor.avatar_url}" class="w-12 h-12 rounded-xl" alt="Dr. ${doctor.first_name}">` :
                                        `<div class="premium-ai-avatar-default">
                                            <span class="text-lg font-bold text-white">${doctor.first_name?.charAt(0) || 'D'}</span>
                                        </div>`
                                    }
                                    <div class="premium-ai-badge">
                                        <i class="fas fa-robot"></i>
                                    </div>
                                </div>
                                <div>
                                    <h4 class="font-semibold premium-text-gradient">Dr. ${doctor.first_name} ${doctor.last_name}</h4>
                                    <p class="text-sm text-gray-400">${doctor.specialization}</p>
                                    <div class="flex items-center gap-2 mt-1">
                                        <span class="premium-ai-tag">
                                            <i class="fas fa-brain mr-1"></i> AI Recommended
                                        </span>
                                        <span class="text-xs text-gray-500">
                                            <i class="fas fa-star text-yellow-400 mr-1"></i>${doctor.avgRating}
                                        </span>
                                        <span class="text-xs ${availability.color}">
                                            <i class="${availability.icon} mr-1"></i>${availability.nextAvailable}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="flex gap-2 premium-ai-actions">
                                <button onclick="viewPremiumDoctorProfile('${doctor.id}')" 
                                        class="premium-ai-btn btn-secondary-action">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button onclick="bookPremiumAppointment('${doctor.id}')" 
                                        class="premium-ai-btn btn-primary-action">
                                    <i class="fas fa-calendar-plus"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            
            // Add entrance animations
            setTimeout(() => {
                const recommendations = container.querySelectorAll('.premium-ai-recommendation');
                recommendations.forEach((rec, idx) => {
                    rec.style.opacity = '0';
                    rec.style.transform = 'translateX(-20px)';
                    
                    setTimeout(() => {
                        rec.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        rec.style.opacity = '1';
                        rec.style.transform = 'translateX(0)';
                    }, idx * 200);
                });
            }, 100);
        }
        
        loadMoreDoctors() {
            this.currentPage++;
            
            // Add load more animation
            const loadMoreBtn = document.getElementById('loadMoreBtn');
            if (loadMoreBtn) {
                loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Loading...';
                loadMoreBtn.disabled = true;
            }
            
            setTimeout(() => {
                this.renderDoctors();
                
                if (loadMoreBtn) {
                    loadMoreBtn.innerHTML = '<i class="fas fa-plus mr-2"></i> Load More Doctors';
                    loadMoreBtn.disabled = false;
                }
            }, 500);
        }
        
        resetFilters() {
            // Reset all filter selects with animation
            const filterIds = ['specializationFilter', 'locationFilter', 'availabilityFilter', 'ratingFilter', 'sortBy'];
            filterIds.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.value = element.querySelector('option')?.value || '';
                    element.classList.add('premium-reset-animation');
                    setTimeout(() => element.classList.remove('premium-reset-animation'), 500);
                }
            });
            
            // Reset search input
            const searchInput = document.getElementById('aiSearchInput');
            if (searchInput) {
                searchInput.value = '';
                searchInput.classList.add('premium-reset-animation');
                setTimeout(() => searchInput.classList.remove('premium-reset-animation'), 500);
            }
            
            // Reset price inputs
            const priceInputs = document.querySelectorAll('input[type="number"]');
            priceInputs.forEach(input => {
                if (input.placeholder === 'Min') input.value = '0';
                if (input.placeholder === 'Max') input.value = '200';
                input.classList.add('premium-reset-animation');
                setTimeout(() => input.classList.remove('premium-reset-animation'), 500);
            });
            
            // Hide AI recommendations with animation
            const aiSection = document.getElementById('aiRecommendations');
            if (aiSection) {
                aiSection.style.opacity = '0.5';
                aiSection.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    aiSection.style.display = 'none';
                    aiSection.style.opacity = '1';
                    aiSection.style.transform = 'scale(1)';
                }, 300);
            }
            
            // Reset filters and reload all doctors
            this.currentPage = 0;
            this.applyFilters();
            
            // Show reset notification
            window.MarhamAI.showPremiumNotification('Filters reset successfully!', 'success');
        }
        
        initializePremiumAnimations() {
            // Add floating animation to premium elements
            setTimeout(() => {
                const premiumElements = document.querySelectorAll('.premium-avatar-container, .premium-badge');
                premiumElements.forEach((element, index) => {
                    element.style.animationDelay = `${index * 200}ms`;
                    element.classList.add('premium-float');
                });
            }, 1000);
            
            // Initialize particle effects for premium feel
            this.initPremiumParticles();
        }
        
        initPremiumParticles() {
            // Create particle container
            const particleContainer = document.createElement('div');
            particleContainer.className = 'premium-particle-container';
            document.body.appendChild(particleContainer);
            
            // Add particles
            for (let i = 0; i < 15; i++) {
                const particle = document.createElement('div');
                particle.className = 'premium-particle';
                particle.style.left = `${Math.random() * 100}%`;
                particle.style.top = `${Math.random() * 100}%`;
                particle.style.animationDelay = `${Math.random() * 5}s`;
                particle.style.width = particle.style.height = `${Math.random() * 3 + 1}px`;
                particle.style.backgroundColor = i % 3 === 0 ? '#6366f1' : i % 3 === 1 ? '#10b981' : '#8b5cf6';
                particleContainer.appendChild(particle);
            }
        }
        
        initializeSearchTips() {
            const tips = document.querySelectorAll('.text-center');
            tips.forEach((tip, index) => {
                tip.style.animationDelay = `${index * 300}ms`;
                tip.classList.add('premium-tip-animation');
            });
        }
        
        setupEventListeners() {
            // Setup filter change listeners with premium effects
            const filterIds = ['specializationFilter', 'locationFilter', 'availabilityFilter', 'ratingFilter', 'sortBy'];
            filterIds.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.addEventListener('change', () => {
                        element.classList.add('premium-filter-change');
                        setTimeout(() => element.classList.remove('premium-filter-change'), 500);
                        this.applyFilters();
                    });
                }
            });
            
            // Search input enter key with premium effect
            const searchInput = document.getElementById('aiSearchInput');
            if (searchInput) {
                searchInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        searchInput.classList.add('premium-ai-search-active');
                        setTimeout(() => searchInput.classList.remove('premium-ai-search-active'), 1000);
                        this.performAISearch(searchInput.value);
                    }
                });
            }
            
            // Price input changes
            const priceInputs = document.querySelectorAll('input[type="number"]');
            priceInputs.forEach(input => {
                input.addEventListener('input', () => {
                    input.classList.add('premium-price-change');
                    setTimeout(() => input.classList.remove('premium-price-change'), 300);
                    setTimeout(() => this.applyFilters(), 500);
                });
            });
            
            // Add ripple effect to buttons
            document.addEventListener('click', (e) => {
                if (e.target.closest('.premium-action-btn, .btn-primary, .premium-ai-btn')) {
                    this.createPremiumRipple(e);
                }
            });
        }
        
        createPremiumRipple(event) {
            const button = event.target.closest('.premium-action-btn, .btn-primary, .premium-ai-btn');
            if (!button) return;
            
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('premium-ripple');
            
            button.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        }
    }
    
    // 🌟 PREMIUM GLOBAL FUNCTIONS
    
    window.viewPremiumDoctorProfile = async function(doctorId) {
        window.MarhamAI.showPremiumLoading('Loading premium doctor profile...');
        
        try {
            // Try to get complete doctor data
            let doctor = null;
            
            try {
                // First try with the complex query
                const { data: doctorData, error } = await window.supabase
                    .from('doctor_profiles')
                    .select(`
                        *,
                        profiles!doctor_profiles_profile_id_fkey(
                            first_name,
                            last_name,
                            email,
                            phone,
                            city,
                            address,
                            avatar_url
                        )
                    `)
                    .eq('id', doctorId)
                    .single();
                
                if (error) throw error;
                doctor = doctorData;
                
            } catch (error) {
                console.log('Complex query failed, using fallback:', error);
                // Fallback to separate queries
                const [doctorProfile, profile] = await Promise.all([
                    window.supabase.from('doctor_profiles').select('*').eq('id', doctorId).single(),
                    window.supabase.from('profiles').select('*').eq('id', doctorId).single()
                ]);
                
                if (doctorProfile.error || profile.error) {
                    throw new Error('Failed to load doctor data');
                }
                
                doctor = {
                    ...doctorProfile.data,
                    profiles: profile.data
                };
            }
            
            showPremiumDoctorProfileModal(doctor);
            
        } catch (error) {
            console.error('View doctor profile error:', error);
            window.MarhamAI.showPremiumNotification('Failed to load doctor profile', 'error');
        } finally {
            window.MarhamAI.hidePremiumLoading();
        }
    };
    
    window.bookPremiumAppointment = async function(doctorId) {
        try {
            const user = window.MarhamAI.requireAuth('patient');
            if (!user) {
                window.MarhamAI.showPremiumNotification('Please login to book appointments', 'warning');
                window.location.href = '../login.html';
                return;
            }
            
            window.MarhamAI.showPremiumLoading('Loading premium availability...');
            
            // Get doctor details
            const { data: doctor, error } = await window.supabase
                .from('doctor_profiles')
                .select(`
                    *,
                    profiles(first_name, last_name)
                `)
                .eq('id', doctorId)
                .single();
            
            if (error) throw error;
            
            // Get available slots
            const { data: slots, error: slotsError } = await window.supabase
                .from('appointment_slots')
                .select('*')
                .eq('doctor_id', doctorId)
                .eq('is_booked', false)
                .gte('slot_date', new Date().toISOString().split('T')[0])
                .order('slot_date')
                .order('start_time')
                .limit(10);
            
            if (slotsError) throw slotsError;
            
            showPremiumBookingModal(doctor, slots);
            
        } catch (error) {
            console.error('Book appointment error:', error);
            window.MarhamAI.showPremiumNotification('Failed to load availability', 'error');
        } finally {
            window.MarhamAI.hidePremiumLoading();
        }
    };
    
    function showPremiumDoctorProfileModal(doctor) {
        const profile = doctor.profiles || {};
        const avgRating = doctor.rating || 4.5;
        const reviewCount = doctor.total_reviews || 0;
        
        const modalContent = `
            <div class="premium-profile-modal">
                <!-- Premium Header -->
                <div class="premium-profile-header">
                    <div class="premium-profile-avatar">
                        ${profile.avatar_url ? 
                            `<img src="${profile.avatar_url}" class="w-24 h-24 rounded-2xl" alt="Dr. ${profile.first_name}">` :
                            `<div class="premium-profile-avatar-default">
                                <span class="text-3xl font-bold text-white">${profile.first_name?.charAt(0) || 'D'}</span>
                            </div>`
                        }
                        <div class="premium-verified-badge">
                            <i class="fas fa-shield-alt"></i>
                        </div>
                    </div>
                    <div class="premium-profile-info">
                        <h4 class="text-2xl font-bold premium-text-gradient">Dr. ${profile.first_name} ${profile.last_name}</h4>
                        <p class="text-gray-400">${doctor.specialization || 'General Physician'}</p>
                        <div class="flex items-center gap-4 mt-2">
                            <div class="premium-rating-display">
                                <div class="premium-stars-large">
                                    ${[...Array(5)].map((_, i) => `
                                        <i class="fas fa-star ${i < Math.floor(avgRating) ? 'text-yellow-400' : 'text-gray-600'}"></i>
                                    `).join('')}
                                </div>
                                <span class="font-semibold">${avgRating}</span>
                                <span class="text-gray-500">(${reviewCount} reviews)</span>
                            </div>
                            <div class="premium-experience-badge">
                                <i class="fas fa-award"></i>
                                <span>${doctor.experience_years || 0} years</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Premium Stats -->
                <div class="premium-profile-stats">
                    <div class="premium-stat-card">
                        <div class="premium-stat-icon">
                            <i class="fas fa-dollar-sign"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">Fee</p>
                            <p class="text-xl font-bold premium-fee-gradient">$${doctor.consultation_fee || 50}</p>
                        </div>
                    </div>
                    
                    <div class="premium-stat-card">
                        <div class="premium-stat-icon">
                            <i class="fas fa-map-marker-alt"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">Location</p>
                            <p class="font-semibold">${profile.city || 'Not specified'}</p>
                        </div>
                    </div>
                    
                    <div class="premium-stat-card">
                        <div class="premium-stat-icon">
                            <i class="fas fa-comments"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">Languages</p>
                            <p class="font-semibold">${doctor.languages_spoken?.join(', ') || 'English, Urdu'}</p>
                        </div>
                    </div>
                    
                    <div class="premium-stat-card">
                        <div class="premium-stat-icon">
                            <i class="fas fa-calendar-check"></i>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">Availability</p>
                            <p class="font-semibold ${doctor.is_accepting_new_patients ? 'text-success' : 'text-gray-400'}">
                                ${doctor.is_accepting_new_patients ? 'Accepting Patients' : 'Not Accepting'}
                            </p>
                        </div>
                    </div>
                </div>
                
                <!-- About Section -->
                ${doctor.about_me ? `
                    <div class="premium-profile-section">
                        <h5 class="text-lg font-semibold premium-section-title">
                            <i class="fas fa-user-md mr-2"></i> About Dr. ${profile.first_name}
                        </h5>
                        <div class="premium-content-box">
                            <p class="text-gray-300">${doctor.about_me}</p>
                        </div>
                    </div>
                ` : ''}
                
                <!-- Qualifications -->
                ${doctor.qualifications ? `
                    <div class="premium-profile-section">
                        <h5 class="text-lg font-semibold premium-section-title">
                            <i class="fas fa-graduation-cap mr-2"></i> Qualifications
                        </h5>
                        <div class="premium-qualifications">
                            ${Array.isArray(doctor.qualifications) ? 
                                doctor.qualifications.map(q => `
                                    <div class="premium-qualification-card">
                                        <div class="premium-qualification-icon">
                                            <i class="fas fa-certificate"></i>
                                        </div>
                                        <div>
                                            <p class="font-medium">${q.degree || 'Medical Degree'}</p>
                                            <p class="text-sm text-gray-400">${q.year || ''} ${q.institution || ''}</p>
                                        </div>
                                    </div>
                                `).join('') : 
                                `<div class="premium-qualification-card">
                                    <div class="premium-qualification-icon">
                                        <i class="fas fa-certificate"></i>
                                    </div>
                                    <div>
                                        <p class="font-medium">${doctor.qualifications}</p>
                                    </div>
                                </div>`
                            }
                        </div>
                    </div>
                ` : ''}
                
                <!-- Action Buttons -->
                <div class="premium-profile-actions">
                    <button onclick="this.closest('.premium-modal').remove()" 
                            class="premium-action-btn btn-outline-action">
                        <i class="fas fa-times mr-2"></i> Close
                    </button>
                    <button onclick="bookPremiumAppointment('${doctor.id}')" 
                            class="premium-action-btn btn-primary-action">
                        <i class="fas fa-calendar-plus mr-2"></i> Book Premium Appointment
                    </button>
                </div>
            </div>
        `;
        
        window.MarhamAI.showPremiumModal('Premium Doctor Profile', modalContent, { size: 'large' });
    }
    
    function showPremiumBookingModal(doctor, slots) {
        const profile = doctor.profiles || {};
        
        const modalContent = `
            <div class="premium-booking-modal">
                <!-- Premium Header -->
                <div class="premium-booking-header">
                    <div class="premium-booking-avatar">
                        <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                            <i class="fas fa-user-md text-2xl text-white"></i>
                        </div>
                    </div>
                    <div>
                        <h4 class="text-xl font-bold premium-text-gradient">Dr. ${profile.first_name} ${profile.last_name}</h4>
                        <p class="text-gray-400">${doctor.specialization}</p>
                        <p class="text-sm text-gray-500">
                            <i class="fas fa-dollar-sign mr-1"></i> Fee: $${doctor.consultation_fee || 50}
                        </p>
                    </div>
                </div>
                
                <!-- Time Selection -->
                <div class="premium-booking-section">
                    <h5 class="text-lg font-semibold premium-section-title">
                        <i class="fas fa-clock mr-2"></i> Select Appointment Time
                    </h5>
                    
                    ${slots.length === 0 ? `
                        <div class="premium-no-slots">
                            <div class="premium-no-slots-icon">
                                <i class="fas fa-calendar-times"></i>
                            </div>
                            <p class="text-gray-400">No available slots</p>
                            <p class="text-sm text-gray-500 mt-2">Please check back later or contact directly</p>
                        </div>
                    ` : `
                        <div class="premium-slots-grid">
                            ${slots.map(slot => {
                                const slotDate = new Date(slot.slot_date);
                                const startTime = slot.start_time ? 
                                    new Date(slot.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 
                                    '--:--';
                                
                                return `
                                    <button onclick="selectPremiumAppointmentSlot('${slot.id}', '${doctor.id}')" 
                                            class="premium-slot-card">
                                        <div class="premium-slot-date">
                                            <span class="premium-slot-day">
                                                ${slotDate.toLocaleDateString('en-US', { weekday: 'short' })}
                                            </span>
                                            <span class="premium-slot-number">
                                                ${slotDate.getDate()}
                                            </span>
                                            <span class="premium-slot-month">
                                                ${slotDate.toLocaleDateString('en-US', { month: 'short' })}
                                            </span>
                                        </div>
                                        <div class="premium-slot-time">
                                            <i class="fas fa-clock"></i>
                                            <span>${startTime}</span>
                                        </div>
                                        <div class="premium-slot-status">
                                            <i class="fas fa-check-circle text-success"></i>
                                            <span>Available</span>
                                        </div>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    `}
                </div>
                
                <!-- Appointment Details (Initially hidden) -->
                <div id="premiumAppointmentDetails" class="premium-booking-section" style="display: none;">
                    <h5 class="text-lg font-semibold premium-section-title">
                        <i class="fas fa-file-medical-alt mr-2"></i> Appointment Details
                    </h5>
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-2">
                                <i class="fas fa-stethoscope mr-2"></i> Symptoms / Reason for Visit
                            </label>
                            <textarea id="premiumSymptomsInput" 
                                      class="premium-textarea" 
                                      rows="3" 
                                      placeholder="Describe your symptoms or reason for visit"></textarea>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-2">
                                <i class="fas fa-notes-medical mr-2"></i> Additional Notes (Optional)
                            </label>
                            <textarea id="premiumNotesInput" 
                                      class="premium-textarea" 
                                      rows="2" 
                                      placeholder="Any additional information for the doctor"></textarea>
                        </div>
                    </div>
                </div>
                
                <!-- Action Buttons -->
                <div class="premium-booking-actions">
                    <button onclick="this.closest('.premium-modal').remove()" 
                            class="premium-action-btn btn-outline-action">
                        <i class="fas fa-times mr-2"></i> Cancel
                    </button>
                    <button id="premiumConfirmBookingBtn" 
                            onclick="confirmPremiumAppointmentBooking('${doctor.id}')" 
                            class="premium-action-btn btn-primary-action" disabled>
                        <i class="fas fa-calendar-check mr-2"></i> Confirm Premium Booking
                    </button>
                </div>
            </div>
        `;
        
        window.MarhamAI.showPremiumModal('Book Premium Appointment', modalContent);
    }
    
    window.selectPremiumAppointmentSlot = function(slotId, doctorId) {
        // Store selected slot
        window.premiumSelectedSlot = slotId;
        window.premiumSelectedDoctor = doctorId;
        
        // Show appointment details with animation
        const detailsSection = document.getElementById('premiumAppointmentDetails');
        if (detailsSection) {
            detailsSection.style.display = 'block';
            detailsSection.style.opacity = '0';
            detailsSection.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                detailsSection.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                detailsSection.style.opacity = '1';
                detailsSection.style.transform = 'translateY(0)';
            }, 100);
        }
        
        // Enable confirm button
        const confirmBtn = document.getElementById('premiumConfirmBookingBtn');
        if (confirmBtn) {
            confirmBtn.disabled = false;
            confirmBtn.classList.add('premium-confirm-active');
        }
        
        // Highlight selected slot
        document.querySelectorAll('.premium-slot-card').forEach(card => {
            card.classList.remove('premium-slot-selected');
        });
        event.target.closest('.premium-slot-card').classList.add('premium-slot-selected');
        
        // Add selection animation
        event.target.closest('.premium-slot-card').classList.add('premium-slot-selection-animation');
        setTimeout(() => {
            event.target.closest('.premium-slot-card').classList.remove('premium-slot-selection-animation');
        }, 500);
    };
    
    window.confirmPremiumAppointmentBooking = async function(doctorId) {
        const symptoms = document.getElementById('premiumSymptomsInput')?.value.trim();
        
        if (!symptoms) {
            window.MarhamAI.showPremiumNotification('Please describe your symptoms', 'warning');
            return;
        }
        
        try {
            window.MarhamAI.showPremiumLoading('Processing premium booking...');
            
            // Get slot details
            const { data: slot, error: slotError } = await window.supabase
                .from('appointment_slots')
                .select('*')
                .eq('id', window.premiumSelectedSlot)
                .single();
            
            if (slotError) throw slotError;
            
            // Get user profile
            const user = window.MarhamAI.requireAuth('patient');
            if (!user) throw new Error('Authentication required');
            
            // Use profile_id (INTEGER) from user object
            const profileId = user.profile_id || user.id;
            if (!profileId) throw new Error('User profile not found');
            
            // Create appointment
            const { data: appointment, error: appointmentError } = await window.supabase
                .from('appointments')
                .insert([{
                    patient_id: profileId, // ✅ Use INTEGER profile_id
                    doctor_id: doctorId,
                    appointment_date: slot.slot_date,
                    start_time: slot.start_time,
                    end_time: slot.end_time,
                    symptoms: symptoms,
                    notes: document.getElementById('premiumNotesInput')?.value.trim() || '',
                    consultation_fee: slot.consultation_fee || doctorId.consultation_fee || 50,
                    status: 'scheduled',
                    payment_status: 'pending',
                    appointment_type: 'video',
                    created_at: new Date().toISOString(),
                    updated_at: new Date().toISOString()
                }])
                .select()
                .single();
            
            if (appointmentError) throw appointmentError;
            
            // Update slot to booked
            await window.supabase
                .from('appointment_slots')
                .update({
                    is_booked: true,
                    appointment_id: appointment.id,
                    updated_at: new Date().toISOString()
                })
                .eq('id', window.premiumSelectedSlot);
            
            // Show premium success animation
            window.MarhamAI.showPremiumNotification('Premium appointment booked successfully!', 'success', {
                icon: 'fas fa-calendar-check',
                duration: 3000
            });
            
            // Close modal with animation
            const modal = document.querySelector('.premium-modal');
            if (modal) {
                modal.style.opacity = '0';
                modal.style.transform = 'scale(0.95)';
                setTimeout(() => modal.remove(), 300);
            }
            
            // Redirect to appointments page
            setTimeout(() => {
                window.location.href = 'appointments.html';
            }, 1500);
            
        } catch (error) {
            console.error('Premium booking error:', error);
            window.MarhamAI.showPremiumNotification('Failed to book appointment', 'error');
        } finally {
            window.MarhamAI.hidePremiumLoading();
        }
    };
    
    // Initialize search on page load
    document.addEventListener('DOMContentLoaded', () => {
        const user = window.MarhamAI.requireAuth('patient');
        if (user) {
            window.doctorSearch = new DoctorSearch(user);
        }
    });
    
    // Export class
    window.DoctorSearch = DoctorSearch;
    
    // Global helper functions
    window.performAISearch = function() {
        if (window.doctorSearch) {
            const query = document.getElementById('aiSearchInput')?.value.trim();
            if (query) {
                window.doctorSearch.performAISearch(query);
            }
        }
    };
    
    window.applyFilters = function() {
        if (window.doctorSearch) {
            window.doctorSearch.applyFilters();
        }
    };
    
    window.resetPremiumFilters = function() {
        if (window.doctorSearch) {
            window.doctorSearch.resetFilters();
        }
    };
    
    window.loadMoreDoctors = function() {
        if (window.doctorSearch) {
            window.doctorSearch.loadMoreDoctors();
        }
    };
    
    console.log('🔍 Doctor Search ULTRA PREMIUM PRO MAXER THAN MAX loaded');
    
})();