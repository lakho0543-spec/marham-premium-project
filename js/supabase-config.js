// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ SUPABASE CONFIG
(function() {
    'use strict';
    
    // Supabase Configuration
    const supabaseUrl = 'https://tgnfjkjxfphyljakaokn.supabase.co'; // Replace with your Supabase URL
    const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnbmZqa2p4ZnBoeWxqYWthb2tuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyNjQxMTIsImV4cCI6MjA4Mzg0MDExMn0.2BJqUdUjg_0nl31xHB4clnbt3Lz4DhseOjxXVC7ENXY'; // Replace with your Supabase anon key
    
    // Initialize Supabase client
    window.supabase = supabase.createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true
        }
    });
    
    // Test connection on load
    document.addEventListener('DOMContentLoaded', async () => {
        try {
            const { data: { session }, error } = await window.supabase.auth.getSession();
            
            if (error) {
                console.error('Supabase connection error:', error);
                return;
            }
            
            console.log('✅ Supabase connected successfully');
            
            // Store user data if session exists
            if (session) {
                await window.MarhamAI.loadUserProfile(session.user.id);
            }
            
        } catch (error) {
            console.error('Supabase initialization error:', error);
        }
    });
    
    // Export
    console.log('🚀 Supabase Ultra Premium Pro Max+++ configured');
})();