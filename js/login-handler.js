// login-handler.js
// This should be included in your login page

class LoginHandler {
    static async handleLogin(email, password) {
        try {
            // For demo purposes - in real app, this would call your backend
            const demoUsers = [
                { email: 'patient@example.com', password: 'password123', profile_id: 'patient-001' },
                { email: 'test@example.com', password: 'test123', profile_id: 'test-001' }
            ];
            
            const user = demoUsers.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Save user to localStorage
                localStorage.setItem('marhamai_user', JSON.stringify({
                    id: user.profile_id,
                    profile_id: user.profile_id,
                    email: user.email,
                    name: user.email.split('@')[0],
                    role: 'patient'
                }));
                
                // Also save to sessionStorage for immediate access
                sessionStorage.setItem('marhamai_user', JSON.stringify({
                    id: user.profile_id,
                    profile_id: user.profile_id,
                    email: user.email,
                    name: user.email.split('@')[0],
                    role: 'patient'
                }));
                
                return { success: true, user: user };
            } else {
                return { success: false, error: 'Invalid credentials' };
            }
            
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'Login failed' };
        }
    }
    
    static checkLoggedIn() {
        // Check both localStorage and sessionStorage
        const userStr = localStorage.getItem('marhamai_user') || sessionStorage.getItem('marhamai_user');
        if (userStr) {
            try {
                return JSON.parse(userStr);
            } catch (e) {
                console.error('Error parsing user data:', e);
                return null;
            }
        }
        return null;
    }
    
    static logout() {
        localStorage.removeItem('marhamai_user');
        sessionStorage.removeItem('marhamai_user');
        window.location.href = '../login.html';
    }
}