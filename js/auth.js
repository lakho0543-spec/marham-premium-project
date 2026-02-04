// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ AUTHENTICATION SYSTEM - FIXED
(function() {
    'use strict';
    
    const AuthSystem = {
        
        // 🔐 LOGIN USER - FIXED WITH CORRECT DASHBOARD PATHS
        async login(email, password) {
            try {
                window.MarhamAI.showLoading(true, 'Signing in...');
                
                const { data: authData, error: authError } = await window.supabase.auth.signInWithPassword({
                    email: email.trim().toLowerCase(),
                    password: password
                });
                
                if (authError) throw authError;
                
                console.log('✅ Login successful, fetching user profile...');
                
                // Fetch user profile with role
                const { data: profile, error: profileError } = await window.supabase
                    .from('profiles')
                    .select('*')
                    .eq('user_id', authData.user.id)
                    .single();
                
                let finalProfile = profile;
                
                if (profileError) {
                    console.warn('Profile not found, creating default...', profileError);
                    
                    // Create default profile
                    const { data: newProfile, error: createError } = await window.supabase
                        .from('profiles')
                        .insert([{
                            user_id: authData.user.id,
                            email: authData.user.email,
                            first_name: authData.user.user_metadata?.first_name || 'User',
                            last_name: authData.user.user_metadata?.last_name || '',
                            role: 'patient',
                            created_at: new Date().toISOString(),
                            updated_at: new Date().toISOString()
                        }])
                        .select()
                        .single();
                    
                    if (createError) {
                        console.error('Failed to create profile:', createError);
                        throw new Error('Could not create user profile');
                    }
                    
                    finalProfile = newProfile;
                }
                
                // Store user data with role
                const userData = {
                    id: authData.user.id,
                    email: authData.user.email,
                    profile_id: finalProfile.id,
                    first_name: finalProfile.first_name,
                    last_name: finalProfile.last_name,
                    role: finalProfile.role,
                    phone: finalProfile.phone,
                    city: finalProfile.city,
                    country: finalProfile.country,
                    created_at: finalProfile.created_at
                };
                
                localStorage.setItem('marham_user', JSON.stringify(userData));
                window.MarhamAI.currentUser = userData;
                
                console.log('✅ User data stored with role:', userData.role);
                
                window.MarhamAI.showNotification(`Welcome back, ${finalProfile.first_name}! Redirecting...`, 'success');
                
                // 🔥 CRITICAL: REDIRECT TO CORRECT DASHBOARD IN dashboard/ FOLDER
                setTimeout(() => {
                    console.log('🔄 Redirecting based on role:', userData.role);
                    
                    if (userData.role === 'doctor') {
                        console.log('➡️ Redirecting to dashboard/doctor-dashboard.html');
                        window.location.href = 'dashboard/doctor-dashboard.html';
                    } else if (userData.role === 'patient') {
                        console.log('➡️ Redirecting to dashboard/patient-dashboard.html');
                        window.location.href = 'dashboard/patient-dashboard.html';
                    } else if (userData.role === 'admin') {
                        console.log('➡️ Redirecting to dashboard/admin-dashboard.html');
                        window.location.href = 'dashboard/admin-dashboard.html';
                    } else {
                        console.log('⚠️ Unknown role, using default');
                        window.location.href = 'dashboard/patient-dashboard.html';
                    }
                }, 1500);
                
                return { 
                    success: true, 
                    data: { 
                        auth: authData, 
                        profile: finalProfile 
                    }, 
                    error: null 
                };
                
            } catch (error) {
                console.error('❌ Login error:', error);
                
                let errorMessage = 'Login failed. ';
                
                if (error.message.includes('Invalid login credentials')) {
                    errorMessage += 'Invalid email or password.';
                } else if (error.message.includes('Email not confirmed')) {
                    errorMessage += 'Please verify your email first.';
                } else if (error.message.includes('Too many requests')) {
                    errorMessage += 'Too many attempts. Please try again later.';
                } else {
                    errorMessage += error.message;
                }
                
                window.MarhamAI.showNotification(errorMessage, 'error');
                return { success: false, data: null, error: errorMessage };
                
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 📝 REGISTER PATIENT - FIXED
        async registerPatient(userData) {
            try {
                window.MarhamAI.showLoading(true, 'Creating your account...');
                
                const validation = this.validatePatientData(userData);
                if (!validation.valid) {
                    throw new Error(validation.message);
                }
                
                const { data: authData, error: authError } = await window.supabase.auth.signUp({
                    email: userData.email.trim().toLowerCase(),
                    password: userData.password,
                    options: {
                        data: {
                            first_name: userData.firstName,
                            last_name: userData.lastName,
                            phone: userData.phone
                        },
                        emailRedirectTo: `${window.location.origin}/verify-success.html`
                    }
                });
                
                if (authError) throw authError;
                
                // Create profile WITH ROLE SET TO 'patient'
                const { error: profileError } = await window.supabase
                    .from('profiles')
                    .insert([{
                        user_id: authData.user.id,
                        email: userData.email.trim().toLowerCase(),
                        first_name: userData.firstName,
                        last_name: userData.lastName,
                        phone: userData.phone,
                        role: 'patient',
                        address: userData.address,
                        city: userData.city,
                        country: userData.country || 'Pakistan',
                        date_of_birth: userData.dateOfBirth || null,
                        gender: userData.gender || null,
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    }]);
                
                if (profileError) {
                    console.error('Profile creation failed:', profileError);
                    throw profileError;
                }
                
                // Get profile ID
                const { data: profile, error: getProfileError } = await window.supabase
                    .from('profiles')
                    .select('id')
                    .eq('user_id', authData.user.id)
                    .single();
                
                if (getProfileError) throw getProfileError;
                
                // Create patient profile
                const { error: patientError } = await window.supabase
                    .from('patient_profiles')
                    .insert([{
                        profile_id: profile.id,
                        blood_group: userData.bloodGroup || null,
                        height_cm: userData.height ? parseFloat(userData.height) : null,
                        weight_kg: userData.weight ? parseFloat(userData.weight) : null,
                        emergency_contact_name: userData.emergencyName || null,
                        emergency_contact_phone: userData.emergencyPhone || null,
                        insurance_provider: userData.insuranceProvider || null,
                        insurance_policy_number: userData.insurancePolicy || null,
                        medical_conditions: userData.conditions ? 
                            userData.conditions.split(',').map(c => c.trim()).filter(c => c) : [],
                        allergies: userData.allergies ? 
                            userData.allergies.split(',').map(a => a.trim()).filter(a => a) : [],
                        current_medications: userData.medications ? 
                            userData.medications.split(',').map(m => m.trim()).filter(m => m) : [],
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    }]);
                
                if (patientError) {
                    console.error('Patient profile creation failed:', patientError);
                }
                
                // Store user data
                const storedUserData = {
                    id: authData.user.id,
                    email: authData.user.email,
                    profile_id: profile.id,
                    first_name: userData.firstName,
                    last_name: userData.lastName,
                    role: 'patient',
                    phone: userData.phone,
                    created_at: new Date().toISOString()
                };
                
                localStorage.setItem('marham_user', JSON.stringify(storedUserData));
                
                window.MarhamAI.showNotification(
                    'Registration successful! Please check your email to verify your account.',
                    'success'
                );
                
                // Redirect to login after 3 seconds
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 3000);
                
                return { success: true, data: authData, error: null };
                
            } catch (error) {
                console.error('Patient registration error:', error);
                
                let errorMessage = 'Registration failed. ';
                
                if (error.message.includes('User already registered')) {
                    errorMessage = 'Email already registered. Please login or use a different email.';
                } else if (error.message.includes('Password')) {
                    errorMessage = 'Password is too weak. Please use at least 6 characters.';
                } else {
                    errorMessage += error.message;
                }
                
                window.MarhamAI.showNotification(errorMessage, 'error');
                return { success: false, data: null, error: errorMessage };
                
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 👨‍⚕️ REGISTER DOCTOR - FIXED
        async registerDoctor(doctorData) {
            try {
                window.MarhamAI.showLoading(true, 'Creating your professional account...');
                
                const validation = this.validateDoctorData(doctorData);
                if (!validation.valid) {
                    throw new Error(validation.message);
                }
                
                const { data: authData, error: authError } = await window.supabase.auth.signUp({
                    email: doctorData.email.trim().toLowerCase(),
                    password: doctorData.password,
                    options: {
                        data: {
                            first_name: doctorData.firstName,
                            last_name: doctorData.lastName,
                            phone: doctorData.phone,
                            role: 'doctor'
                        },
                        emailRedirectTo: `${window.location.origin}/verify-success.html`
                    }
                });
                
                if (authError) throw authError;
                
                // Create profile WITH ROLE SET TO 'doctor'
                const { error: profileError } = await window.supabase
                    .from('profiles')
                    .insert([{
                        user_id: authData.user.id,
                        email: doctorData.email.trim().toLowerCase(),
                        first_name: doctorData.firstName,
                        last_name: doctorData.lastName,
                        phone: doctorData.phone,
                        role: 'doctor',
                        address: doctorData.clinicAddress,
                        city: doctorData.city,
                        country: doctorData.country || 'Pakistan',
                        date_of_birth: doctorData.dateOfBirth || null,
                        gender: doctorData.gender || null,
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    }]);
                
                if (profileError) {
                    console.error('Doctor profile creation failed:', profileError);
                    throw profileError;
                }
                
                // Get profile ID
                const { data: profile, error: getProfileError } = await window.supabase
                    .from('profiles')
                    .select('id')
                    .eq('user_id', authData.user.id)
                    .single();
                
                if (getProfileError) throw getProfileError;
                
                // Create doctor profile
                const { error: doctorError } = await window.supabase
                    .from('doctor_profiles')
                    .insert([{
                        profile_id: profile.id,
                        specialization: doctorData.specialization,
                        qualifications: doctorData.qualifications ? 
                            JSON.parse(doctorData.qualifications) : [],
                        experience_years: parseInt(doctorData.experience) || 0,
                        license_number: doctorData.licenseNumber,
                        consultation_fee: parseFloat(doctorData.consultationFee) || 0,
                        about_me: doctorData.aboutMe || '',
                        hospital_affiliation: doctorData.hospitalAffiliation || '',
                        clinic_address: doctorData.clinicAddress,
                        languages_spoken: doctorData.languages ? 
                            doctorData.languages.split(',').map(l => l.trim()).filter(l => l) : ['English', 'Urdu'],
                        verification_status: 'pending',
                        rating: 0,
                        total_reviews: 0,
                        is_accepting_new_patients: true,
                        created_at: new Date().toISOString(),
                        updated_at: new Date().toISOString()
                    }]);
                
                if (doctorError) {
                    console.error('Doctor details creation failed:', doctorError);
                }
                
                // Store user data
                const storedUserData = {
                    id: authData.user.id,
                    email: authData.user.email,
                    profile_id: profile.id,
                    first_name: doctorData.firstName,
                    last_name: doctorData.lastName,
                    role: 'doctor',
                    phone: doctorData.phone,
                    created_at: new Date().toISOString()
                };
                
                localStorage.setItem('marham_user', JSON.stringify(storedUserData));
                
                window.MarhamAI.showNotification(
                    'Registration submitted successfully! Your account will be activated after admin verification.',
                    'success'
                );
                
                // Send notification to admin
                await this.notifyAdmin('New Doctor Registration', 
                    `Dr. ${doctorData.firstName} ${doctorData.lastName} has registered for verification.`);
                
                // Redirect to login after 3 seconds
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 3000);
                
                return { success: true, data: authData, error: null };
                
            } catch (error) {
                console.error('Doctor registration error:', error);
                
                let errorMessage = 'Registration failed. ';
                
                if (error.message.includes('User already registered')) {
                    errorMessage = 'Email already registered. Please login or use a different email.';
                } else if (error.message.includes('duplicate key')) {
                    errorMessage = 'License number already exists. Please use a different license number.';
                } else {
                    errorMessage += error.message;
                }
                
                window.MarhamAI.showNotification(errorMessage, 'error');
                return { success: false, data: null, error: errorMessage };
                
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 🔄 VALIDATE PATIENT DATA
        validatePatientData(data) {
            const errors = [];
            
            if (!data.email || !this.isValidEmail(data.email)) {
                errors.push('Valid email is required');
            }
            
            if (!data.password || data.password.length < 6) {
                errors.push('Password must be at least 6 characters');
            }
            
            if (data.password !== data.confirmPassword) {
                errors.push('Passwords do not match');
            }
            
            if (!data.firstName || data.firstName.length < 2) {
                errors.push('First name is required');
            }
            
            if (!data.lastName || data.lastName.length < 2) {
                errors.push('Last name is required');
            }
            
            if (!data.phone || !this.isValidPhone(data.phone)) {
                errors.push('Valid phone number is required');
            }
            
            if (errors.length > 0) {
                return {
                    valid: false,
                    message: errors.join(', ')
                };
            }
            
            return { valid: true, message: '' };
        },
        
        // 🔄 VALIDATE DOCTOR DATA
        validateDoctorData(data) {
            const errors = [];
            
            if (!data.email || !this.isValidEmail(data.email)) {
                errors.push('Valid email is required');
            }
            
            if (!data.password || data.password.length < 6) {
                errors.push('Password must be at least 6 characters');
            }
            
            if (data.password !== data.confirmPassword) {
                errors.push('Passwords do not match');
            }
            
            if (!data.firstName || data.firstName.length < 2) {
                errors.push('First name is required');
            }
            
            if (!data.lastName || data.lastName.length < 2) {
                errors.push('Last name is required');
            }
            
            if (!data.phone || !this.isValidPhone(data.phone)) {
                errors.push('Valid phone number is required');
            }
            
            if (!data.licenseNumber || data.licenseNumber.length < 3) {
                errors.push('Valid license number is required');
            }
            
            if (!data.specialization) {
                errors.push('Specialization is required');
            }
            
            if (!data.qualifications) {
                errors.push('Qualifications are required');
            }
            
            if (errors.length > 0) {
                return {
                    valid: false,
                    message: errors.join(', ')
                };
            }
            
            return { valid: true, message: '' };
        },
        
        // 📧 FORGOT PASSWORD
        async forgotPassword(email) {
            try {
                window.MarhamAI.showLoading(true, 'Sending reset email...');
                
                if (!email || !this.isValidEmail(email)) {
                    throw new Error('Please enter a valid email address');
                }
                
                const { error } = await window.supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: `${window.location.origin}/reset-password.html`
                });
                
                if (error) throw error;
                
                window.MarhamAI.showNotification(
                    'Password reset email sent! Please check your inbox.',
                    'success'
                );
                
                return { success: true, error: null };
                
            } catch (error) {
                console.error('Forgot password error:', error);
                window.MarhamAI.showNotification(`Failed: ${error.message}`, 'error');
                return { success: false, error: error.message };
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 🔑 RESET PASSWORD
        async resetPassword(newPassword) {
            try {
                window.MarhamAI.showLoading(true, 'Updating password...');
                
                if (!newPassword || newPassword.length < 6) {
                    throw new Error('Password must be at least 6 characters');
                }
                
                const { error } = await window.supabase.auth.updateUser({
                    password: newPassword
                });
                
                if (error) throw error;
                
                window.MarhamAI.showNotification(
                    'Password updated successfully! You can now login with your new password.',
                    'success'
                );
                
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
                
                return { success: true, error: null };
                
            } catch (error) {
                console.error('Reset password error:', error);
                window.MarhamAI.showNotification(`Failed: ${error.message}`, 'error');
                return { success: false, error: error.message };
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 👤 UPDATE PROFILE
        async updateProfile(updates) {
            try {
                window.MarhamAI.showLoading(true, 'Updating profile...');
                
                const user = window.MarhamAI.requireAuth();
                if (!user) throw new Error('Authentication required');
                
                const { error } = await window.supabase
                    .from('profiles')
                    .update({
                        ...updates,
                        updated_at: new Date().toISOString()
                    })
                    .eq('id', user.profile_id);
                
                if (error) throw error;
                
                const storedUser = JSON.parse(localStorage.getItem('marham_user'));
                const updatedUser = { ...storedUser, ...updates };
                localStorage.setItem('marham_user', JSON.stringify(updatedUser));
                window.MarhamAI.currentUser = updatedUser;
                
                window.MarhamAI.showNotification('Profile updated successfully!', 'success');
                
                return { success: true, error: null };
                
            } catch (error) {
                console.error('Update profile error:', error);
                window.MarhamAI.showNotification(`Update failed: ${error.message}`, 'error');
                return { success: false, error: error.message };
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 👤 UPDATE PATIENT PROFILE
        async updatePatientProfile(updates) {
            try {
                window.MarhamAI.showLoading(true, 'Updating medical profile...');
                
                const user = window.MarhamAI.requireAuth();
                if (!user) throw new Error('Authentication required');
                
                const { error } = await window.supabase
                    .from('patient_profiles')
                    .update({
                        ...updates,
                        updated_at: new Date().toISOString()
                    })
                    .eq('profile_id', user.profile_id);
                
                if (error) throw error;
                
                window.MarhamAI.showNotification('Medical profile updated!', 'success');
                
                return { success: true, error: null };
                
            } catch (error) {
                console.error('Update patient profile error:', error);
                window.MarhamAI.showNotification(`Update failed: ${error.message}`, 'error');
                return { success: false, error: error.message };
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 👨‍⚕️ UPDATE DOCTOR PROFILE
        async updateDoctorProfile(updates) {
            try {
                window.MarhamAI.showLoading(true, 'Updating professional profile...');
                
                const user = window.MarhamAI.requireAuth();
                if (!user || user.role !== 'doctor') {
                    throw new Error('Doctor authentication required');
                }
                
                const { error } = await window.supabase
                    .from('doctor_profiles')
                    .update({
                        ...updates,
                        updated_at: new Date().toISOString()
                    })
                    .eq('profile_id', user.profile_id);
                
                if (error) throw error;
                
                window.MarhamAI.showNotification('Professional profile updated!', 'success');
                
                return { success: true, error: null };
                
            } catch (error) {
                console.error('Update doctor profile error:', error);
                window.MarhamAI.showNotification(`Update failed: ${error.message}`, 'error');
                return { success: false, error: error.message };
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 🔔 NOTIFY ADMIN
        async notifyAdmin(title, message) {
            try {
                const { data: admins, error } = await window.supabase
                    .from('profiles')
                    .select('id')
                    .eq('role', 'admin');
                
                if (error) throw error;
                
                const notifications = admins.map(admin => ({
                    user_id: admin.id,
                    type: 'system_alert',
                    title: title,
                    message: message,
                    is_read: false,
                    created_at: new Date().toISOString()
                }));
                
                if (notifications.length > 0) {
                    await window.supabase
                        .from('notifications')
                        .insert(notifications);
                }
                
            } catch (error) {
                console.error('Admin notification error:', error);
            }
        },
        
        // 📱 VALIDATION HELPERS
        isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        },
        
        isValidPhone(phone) {
            const re = /^[\d\s\-\+\(\)]{10,}$/;
            return re.test(phone);
        },
        
        // 🎪 DEMO LOGIN - FIXED
        async demoLogin(role) {
            const demos = {
                patient: { 
                    email: 'patient@demo.com', 
                    password: 'demo123'
                },
                doctor: { 
                    email: 'doctor@demo.com', 
                    password: 'demo123'
                },
                admin: { 
                    email: 'admin@marham.ai', 
                    password: 'admin123'
                }
            };
            
            const demo = demos[role];
            if (demo) {
                return await this.login(demo.email, demo.password);
            }
            
            return { success: false, error: 'Invalid demo role' };
        },
        
        // 🚪 LOGOUT
        async logout() {
            try {
                window.MarhamAI.showLoading(true, 'Logging out...');
                
                const { error } = await window.supabase.auth.signOut();
                
                if (error) throw error;
                
                localStorage.removeItem('marham_user');
                sessionStorage.clear();
                
                window.MarhamAI.showNotification('Logged out successfully', 'success');
                
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
                
            } catch (error) {
                console.error('Logout error:', error);
                window.MarhamAI.showNotification('Logout failed', 'error');
            } finally {
                window.MarhamAI.showLoading(false);
            }
        },
        
        // 🎯 GET USER ROLE
        getUserRole() {
            const user = JSON.parse(localStorage.getItem('marham_user') || '{}');
            return user.role || null;
        },
        
        // 🔄 RELOAD USER PROFILE
        async reloadUserProfile() {
            try {
                const { data: { user }, error } = await window.supabase.auth.getUser();
                if (error) throw error;
                
                if (user) {
                    const { data: profile, error: profileError } = await window.supabase
                        .from('profiles')
                        .select('*')
                        .eq('user_id', user.id)
                        .single();
                    
                    if (!profileError && profile) {
                        const userData = {
                            id: user.id,
                            email: user.email,
                            profile_id: profile.id,
                            first_name: profile.first_name,
                            last_name: profile.last_name,
                            role: profile.role,
                            phone: profile.phone,
                            city: profile.city,
                            country: profile.country,
                            created_at: profile.created_at
                        };
                        
                        localStorage.setItem('marham_user', JSON.stringify(userData));
                        window.MarhamAI.currentUser = userData;
                        
                        return userData;
                    }
                }
            } catch (error) {
                console.error('Reload profile error:', error);
            }
            return null;
        }
    };
    
    window.AuthSystem = AuthSystem;
    
    console.log('🔐 Auth System Ultra Premium Pro Max+++ loaded');
    
})();