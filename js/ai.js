// 🚀 MARHAM AI ULTRA PREMIUM PRO MAX+++ AI SYMPTOM CHECKER
(function() {
    'use strict';
    
    class AISymptomChecker {
        constructor(user) {
            this.user = user;
            this.symptoms = [];
            this.conversation = [];
            this.analysis = null;
            this.sessionId = this.generateSessionId();
            this.initialize();
        }
        
        initialize() {
            console.log('🧠 Initializing AI Symptom Checker...');
            this.setupEventListeners();
            this.loadPreviousSession();
        }
        
        generateSessionId() {
            return 'ai_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        }
        
        async loadPreviousSession() {
            try {
                const { data: previousSession, error } = await window.supabase
                    .from('ai_conversations')
                    .select('*')
                    .eq('patient_id', this.user.profile_id)
                    .order('created_at', { ascending: false })
                    .limit(1)
                    .single();
                
                if (!error && previousSession) {
                    this.conversation = previousSession.conversation_history || [];
                    this.symptoms = previousSession.symptoms ? 
                        JSON.parse(previousSession.symptoms) : [];
                    this.analysis = previousSession;
                    
                    this.renderConversation();
                    this.updateSymptomSummary();
                    
                    if (this.symptoms.length > 0) {
                        this.enableAnalyzeButton();
                    }
                }
            } catch (error) {
                console.error('Load previous session error:', error);
            }
        }
        
        async saveSession() {
            try {
                const sessionData = {
                    patient_id: this.user.profile_id,
                    session_id: this.sessionId,
                    symptoms: JSON.stringify(this.symptoms),
                    possible_conditions: this.analysis?.possible_conditions || [],
                    recommended_specializations: this.analysis?.recommended_specializations || [],
                    urgency_level: this.analysis?.urgency_level || 'low',
                    conversation_history: this.conversation,
                    ai_model_used: 'marham-ai-v3',
                    updated_at: new Date().toISOString()
                };
                
                // Check if session already exists
                const { data: existingSession } = await window.supabase
                    .from('ai_conversations')
                    .select('id')
                    .eq('session_id', this.sessionId)
                    .single();
                
                if (existingSession) {
                    // Update existing session
                    await window.supabase
                        .from('ai_conversations')
                        .update(sessionData)
                        .eq('id', existingSession.id);
                } else {
                    // Create new session
                    sessionData.created_at = new Date().toISOString();
                    await window.supabase
                        .from('ai_conversations')
                        .insert([sessionData]);
                }
                
            } catch (error) {
                console.error('Save session error:', error);
            }
        }
        
        selectQuickSymptom(symptom) {
            const symptomObj = this.getSymptomDetails(symptom);
            if (symptomObj) {
                this.addSymptom(symptomObj);
                this.sendAIMessage(`I'm experiencing ${symptom}.`);
            }
        }
        
        getSymptomDetails(symptom) {
            const symptomMap = {
                'headache': {
                    name: 'Headache',
                    severity: 'medium',
                    duration: '',
                    description: 'Pain in the head',
                    body_part: 'head'
                },
                'fever': {
                    name: 'Fever',
                    severity: 'medium',
                    duration: '',
                    description: 'Elevated body temperature',
                    body_part: 'whole_body'
                },
                'cough': {
                    name: 'Cough',
                    severity: 'low',
                    duration: '',
                    description: 'Coughing reflex',
                    body_part: 'chest'
                },
                'fatigue': {
                    name: 'Fatigue',
                    severity: 'low',
                    duration: '',
                    description: 'Tiredness or lack of energy',
                    body_part: 'whole_body'
                },
                'nausea': {
                    name: 'Nausea',
                    severity: 'medium',
                    duration: '',
                    description: 'Feeling of sickness with inclination to vomit',
                    body_part: 'stomach'
                }
            };
            
            return symptomMap[symptom] || {
                name: symptom.charAt(0).toUpperCase() + symptom.slice(1),
                severity: 'low',
                duration: '',
                description: '',
                body_part: 'general'
            };
        }
        
        addSymptom(symptom) {
            // Check if symptom already exists
            const existingIndex = this.symptoms.findIndex(s => 
                s.name.toLowerCase() === symptom.name.toLowerCase()
            );
            
            if (existingIndex >= 0) {
                this.symptoms[existingIndex] = symptom;
            } else {
                this.symptoms.push(symptom);
            }
            
            this.updateSymptomSummary();
            this.enableAnalyzeButton();
            this.saveSession();
        }
        
        updateSymptomSummary() {
            const container = document.getElementById('symptomSummary');
            if (!container) return;
            
            if (this.symptoms.length === 0) {
                container.innerHTML = `
                    <p class="text-gray-400 text-center py-4">No symptoms added yet</p>
                `;
                return;
            }
            
            container.innerHTML = this.symptoms.map(symptom => `
                <div class="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                    <div class="flex items-center gap-3">
                        <span class="severity-indicator severity-${symptom.severity}"></span>
                        <div>
                            <p class="font-medium">${symptom.name}</p>
                            ${symptom.duration ? `
                                <p class="text-xs text-gray-400">${symptom.duration}</p>
                            ` : ''}
                        </div>
                    </div>
                    <button onclick="removeSymptom('${symptom.name}')" 
                            class="text-gray-400 hover:text-danger">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `).join('');
        }
        
        removeSymptom(symptomName) {
            this.symptoms = this.symptoms.filter(s => s.name !== symptomName);
            this.updateSymptomSummary();
            
            if (this.symptoms.length === 0) {
                this.disableAnalyzeButton();
            }
            
            this.saveSession();
        }
        
        enableAnalyzeButton() {
            const analyzeBtn = document.getElementById('analyzeBtn');
            if (analyzeBtn) {
                analyzeBtn.disabled = false;
            }
        }
        
        disableAnalyzeButton() {
            const analyzeBtn = document.getElementById('analyzeBtn');
            if (analyzeBtn) {
                analyzeBtn.disabled = true;
            }
        }
        
        async sendMessage(message) {
            if (!message.trim()) return;
            
            // Add user message to conversation
            this.addUserMessage(message);
            
            // Extract symptoms from message
            this.extractSymptomsFromMessage(message);
            
            // Show typing indicator
            this.showTypingIndicator();
            
            // Simulate AI thinking
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Generate AI response
            const aiResponse = await this.generateAIResponse(message);
            
            // Remove typing indicator and add AI response
            this.removeTypingIndicator();
            this.addAIMessage(aiResponse);
            
            // Save conversation
            this.saveSession();
        }
        
        addUserMessage(message) {
            const messageObj = {
                type: 'user',
                content: message,
                timestamp: new Date().toISOString()
            };
            
            this.conversation.push(messageObj);
            this.renderUserMessage(message);
        }
        
        addAIMessage(message) {
            const messageObj = {
                type: 'ai',
                content: message,
                timestamp: new Date().toISOString()
            };
            
            this.conversation.push(messageObj);
            this.renderAIMessage(message);
        }
        
        sendAIMessage(message) {
            this.addUserMessage(message);
            this.showTypingIndicator();
            
            setTimeout(() => {
                this.removeTypingIndicator();
                const response = this.generateFollowUpResponse(message);
                this.addAIMessage(response);
                this.saveSession();
            }, 800);
        }
        
        renderUserMessage(message) {
            const chatMessages = document.getElementById('chatMessages');
            if (!chatMessages) return;
            
            const messageElement = document.createElement('div');
            messageElement.className = 'ai-message user';
            messageElement.innerHTML = `
                <div class="flex items-center gap-2 mb-2">
                    <div class="w-6 h-6 bg-success/20 rounded-full flex items-center justify-center">
                        <i class="fas fa-user text-xs text-success"></i>
                    </div>
                    <span class="font-semibold">You</span>
                </div>
                <p class="text-gray-300">${this.escapeHtml(message)}</p>
            `;
            
            chatMessages.appendChild(messageElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        renderAIMessage(message) {
            const chatMessages = document.getElementById('chatMessages');
            if (!chatMessages) return;
            
            const messageElement = document.createElement('div');
            messageElement.className = 'ai-message bot';
            messageElement.innerHTML = `
                <div class="flex items-center gap-2 mb-2">
                    <div class="w-6 h-6 bg-gradient-premium rounded-full flex items-center justify-center">
                        <i class="fas fa-robot text-xs text-white"></i>
                    </div>
                    <span class="font-semibold">Marham AI</span>
                </div>
                <div class="text-gray-300">${message}</div>
            `;
            
            chatMessages.appendChild(messageElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        renderConversation() {
            const chatMessages = document.getElementById('chatMessages');
            if (!chatMessages) return;
            
            // Clear existing messages except welcome
            while (chatMessages.children.length > 1) {
                chatMessages.removeChild(chatMessages.lastChild);
            }
            
            // Render conversation history
            this.conversation.forEach(msg => {
                if (msg.type === 'user') {
                    this.renderUserMessage(msg.content);
                } else if (msg.type === 'ai') {
                    this.renderAIMessage(msg.content);
                }
            });
        }
        
        showTypingIndicator() {
            const chatMessages = document.getElementById('chatMessages');
            if (!chatMessages) return;
            
            const typingElement = document.createElement('div');
            typingElement.className = 'ai-message bot';
            typingElement.id = 'typingIndicator';
            typingElement.innerHTML = `
                <div class="flex items-center gap-2 mb-2">
                    <div class="w-6 h-6 bg-gradient-premium rounded-full flex items-center justify-center">
                        <i class="fas fa-robot text-xs text-white"></i>
                    </div>
                    <span class="font-semibold">Marham AI</span>
                </div>
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            `;
            
            chatMessages.appendChild(typingElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        removeTypingIndicator() {
            const typingElement = document.getElementById('typingIndicator');
            if (typingElement) {
                typingElement.remove();
            }
        }
        
        extractSymptomsFromMessage(message) {
            const symptomKeywords = {
                'headache': 'headache',
                'head pain': 'headache',
                'fever': 'fever',
                'temperature': 'fever',
                'cough': 'cough',
                'coughing': 'cough',
                'fatigue': 'fatigue',
                'tired': 'fatigue',
                'exhausted': 'fatigue',
                'nausea': 'nausea',
                'sick to stomach': 'nausea',
                'pain': 'pain',
                'ache': 'pain',
                'sore': 'pain'
            };
            
            const messageLower = message.toLowerCase();
            
            for (const [keyword, symptom] of Object.entries(symptomKeywords)) {
                if (messageLower.includes(keyword)) {
                    const symptomObj = this.getSymptomDetails(symptom);
                    
                    // Try to extract duration
                    const durationMatch = message.match(/(\d+)\s*(day|days|hour|hours|week|weeks)/i);
                    if (durationMatch) {
                        symptomObj.duration = `${durationMatch[1]} ${durationMatch[2]}`;
                    }
                    
                    this.addSymptom(symptomObj);
                }
            }
        }
        
        async generateAIResponse(message) {
            // In a real implementation, this would call an AI API
            // For now, we'll use predefined responses based on symptoms
            
            const responses = {
                'greeting': "Hello! I'm here to help you understand your symptoms. Can you describe what you're experiencing?",
                'symptoms_listed': "Thank you for describing your symptoms. I've noted them down. Would you like me to analyze them for possible conditions and recommend specialists?",
                'analysis_request': "Based on your symptoms, I'm analyzing possible conditions. This might take a moment...",
                'follow_up': "Can you tell me more about your symptoms? For example, how long have you been experiencing them, and what makes them better or worse?",
                'emergency': "Some of your symptoms might require immediate medical attention. Please call emergency services or go to the nearest hospital if you experience: severe pain, difficulty breathing, chest pain, or sudden weakness."
            };
            
            const messageLower = message.toLowerCase();
            
            if (messageLower.includes('hello') || messageLower.includes('hi')) {
                return responses.greeting;
            } else if (this.symptoms.length > 0) {
                return responses.symptoms_listed;
            } else if (messageLower.includes('analyze') || messageLower.includes('what\'s wrong')) {
                return responses.analysis_request;
            } else {
                return responses.follow_up;
            }
        }
        
        generateFollowUpResponse(message) {
            const followUpQuestions = [
                "How long have you been experiencing these symptoms?",
                "On a scale of 1-10, how severe is the pain/discomfort?",
                "Have you taken any medication for these symptoms?",
                "Do you have any other symptoms like fever, chills, or fatigue?",
                "Have you experienced these symptoms before?"
            ];
            
            const randomQuestion = followUpQuestions[Math.floor(Math.random() * followUpQuestions.length)];
            return `I understand you're experiencing these symptoms. ${randomQuestion}`;
        }
        
        async analyzeSymptoms() {
            if (this.symptoms.length === 0) {
                window.MarhamAI.showNotification('Please add symptoms first', 'warning');
                return;
            }
            
            try {
                window.MarhamAI.showLoading(true, 'Analyzing symptoms with AI...');
                
                // Simulate AI analysis
                await new Promise(resolve => setTimeout(resolve, 2000));
                
                // Generate analysis based on symptoms
                this.analysis = this.generateAnalysis();
                
                // Render analysis results
                this.renderAnalysisResults();
                
                // Save session
                await this.saveSession();
                
                // Send notification to conversation
                this.addAIMessage("I've completed the analysis of your symptoms. You can view the results in the analysis panel.");
                
                window.MarhamAI.showNotification('Analysis complete!', 'success');
                
            } catch (error) {
                console.error('Analysis error:', error);
                window.MarhamAI.showNotification('Analysis failed', 'error');
            } finally {
                window.MarhamAI.showLoading(false);
            }
        }
        
        generateAnalysis() {
            // This is a simplified analysis simulation
            // In a real system, this would use machine learning models
            
            const symptomNames = this.symptoms.map(s => s.name.toLowerCase());
            const hasFever = symptomNames.includes('fever');
            const hasCough = symptomNames.includes('cough');
            const hasHeadache = symptomNames.includes('headache');
            const hasFatigue = symptomNames.includes('fatigue');
            
            let possibleConditions = [];
            let recommendedSpecializations = [];
            let urgency = 'low';
            
            // Basic condition mapping
            if (hasFever && hasCough) {
                possibleConditions.push({
                    name: 'Common Cold',
                    confidence: 65,
                    description: 'Viral infection of the upper respiratory tract',
                    severity: 'low'
                });
                possibleConditions.push({
                    name: 'Influenza (Flu)',
                    confidence: 45,
                    description: 'Viral infection affecting respiratory system',
                    severity: 'medium'
                });
                recommendedSpecializations.push('General Physician', 'Pulmonologist');
                urgency = 'medium';
            }
            
            if (hasHeadache && hasFatigue) {
                possibleConditions.push({
                    name: 'Migraine',
                    confidence: 55,
                    description: 'Neurological condition characterized by intense headaches',
                    severity: 'medium'
                });
                possibleConditions.push({
                    name: 'Tension Headache',
                    confidence: 70,
                    description: 'Common headache often related to stress',
                    severity: 'low'
                });
                recommendedSpecializations.push('Neurologist', 'General Physician');
            }
            
            if (hasFever && hasHeadache) {
                possibleConditions.push({
                    name: 'Sinus Infection',
                    confidence: 60,
                    description: 'Infection or inflammation of the sinuses',
                    severity: 'medium'
                });
                recommendedSpecializations.push('ENT Specialist');
                urgency = 'medium';
            }
            
            // Add general recommendations
            if (recommendedSpecializations.length === 0) {
                recommendedSpecializations.push('General Physician');
            }
            
            // Remove duplicates
            recommendedSpecializations = [...new Set(recommendedSpecializations)];
            
            return {
                possible_conditions: possibleConditions,
                recommended_specializations: recommendedSpecializations,
                urgency_level: urgency,
                generated_at: new Date().toISOString()
            };
        }
        
        renderAnalysisResults() {
            this.renderAIInsights();
            this.renderRecommendedSpecialists();
        }
        
        renderAIInsights() {
            const container = document.getElementById('aiInsights');
            if (!container || !this.analysis) return;
            
            const { possible_conditions, urgency_level } = this.analysis;
            
            if (possible_conditions.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-4">
                        <i class="fas fa-check-circle text-3xl text-success mb-3"></i>
                        <p class="text-gray-300">No concerning conditions detected</p>
                        <p class="text-sm text-gray-400 mt-2">Your symptoms appear mild. Rest and hydration are recommended.</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = `
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-gray-400">Urgency Level</span>
                        <span class="badge ${urgency_level === 'high' ? 'badge-danger' : 
                                            urgency_level === 'medium' ? 'badge-warning' : 'badge-success'}">
                            ${urgency_level.toUpperCase()}
                        </span>
                    </div>
                    
                    <div>
                        <p class="text-sm text-gray-400 mb-2">Possible Conditions</p>
                        <div class="space-y-3">
                            ${possible_conditions.map(condition => `
                                <div class="premium-card p-3">
                                    <div class="flex justify-between items-start mb-2">
                                        <span class="font-medium">${condition.name}</span>
                                        <span class="text-sm ${condition.confidence > 60 ? 'text-success' : 
                                                              condition.confidence > 40 ? 'text-warning' : 'text-gray-400'}">
                                            ${condition.confidence}% match
                                        </span>
                                    </div>
                                    <p class="text-sm text-gray-400">${condition.description}</p>
                                    <div class="flex items-center justify-between mt-2">
                                        <span class="text-xs text-gray-500">Severity: ${condition.severity}</span>
                                        <button onclick="learnMoreCondition('${condition.name}')" 
                                                class="text-xs text-primary hover:text-primary-dark">
                                            Learn More
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="text-xs text-gray-500">
                        <i class="fas fa-info-circle mr-1"></i>
                        This analysis is for informational purposes only. Please consult a healthcare professional.
                    </div>
                </div>
            `;
        }
        
        renderRecommendedSpecialists() {
            const container = document.getElementById('recommendedSpecialists');
            if (!container || !this.analysis) return;
            
            const { recommended_specializations } = this.analysis;
            
            container.innerHTML = recommended_specializations.map(specialization => `
                <div class="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                            <i class="fas fa-user-md text-primary"></i>
                        </div>
                        <div>
                            <p class="font-medium">${specialization}</p>
                            <p class="text-xs text-gray-400">Recommended specialist</p>
                        </div>
                    </div>
                    <button onclick="findSpecialist('${specialization}')" 
                            class="text-primary hover:text-primary-dark">
                        <i class="fas fa-search"></i>
                    </button>
                </div>
            `).join('');
        }
        
        clearChat() {
            const confirmed = confirm('Are you sure you want to clear the conversation?');
            if (!confirmed) return;
            
            this.conversation = [];
            this.symptoms = [];
            this.analysis = null;
            this.sessionId = this.generateSessionId();
            
            // Clear UI
            const chatMessages = document.getElementById('chatMessages');
            if (chatMessages) {
                // Keep only the welcome message
                while (chatMessages.children.length > 1) {
                    chatMessages.removeChild(chatMessages.lastChild);
                }
            }
            
            this.updateSymptomSummary();
            this.disableAnalyzeButton();
            
            // Clear analysis panels
            const aiInsights = document.getElementById('aiInsights');
            if (aiInsights) {
                aiInsights.innerHTML = `
                    <div class="text-center py-8">
                        <i class="fas fa-robot text-4xl text-gray-600 mb-3"></i>
                        <p class="text-gray-400">Describe your symptoms to get AI insights</p>
                    </div>
                `;
            }
            
            const recommendedSpecialists = document.getElementById('recommendedSpecialists');
            if (recommendedSpecialists) {
                recommendedSpecialists.innerHTML = `
                    <p class="text-gray-400 text-center py-4">Analysis pending...</p>
                `;
            }
            
            // Save cleared session
            this.saveSession();
            
            window.MarhamAI.showNotification('Conversation cleared', 'info');
        }
        
        escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }
        
        setupEventListeners() {
            // Setup any additional event listeners
        }
    }
    
    // 🌟 GLOBAL FUNCTIONS
    
    window.removeSymptom = function(symptomName) {
        if (window.aiSymptomChecker) {
            window.aiSymptomChecker.removeSymptom(symptomName);
        }
    };
    
    window.learnMoreCondition = function(conditionName) {
        window.MarhamAI.showModal(`About ${conditionName}`, `
            <div class="space-y-4">
                <p class="text-gray-300">
                    Detailed information about ${conditionName} would be displayed here.
                    This would typically include symptoms, causes, treatments, and when to see a doctor.
                </p>
                <div class="premium-card p-4">
                    <p class="text-sm text-gray-500 mb-2">Disclaimer</p>
                    <p class="text-xs text-gray-400">
                        This information is for educational purposes only and is not a substitute for professional medical advice.
                        Always consult a healthcare provider for diagnosis and treatment.
                    </p>
                </div>
            </div>
        `);
    };
    
    window.findSpecialist = function(specialization) {
        // Redirect to doctor search with specialization filter
        localStorage.setItem('ai_recommended_specialization', specialization);
        window.location.href = 'doctor-search.html';
    };
    
    // Initialize on page load
    document.addEventListener('DOMContentLoaded', () => {
        const user = window.MarhamAI.requireAuth();
        if (user) {
            window.aiSymptomChecker = new AISymptomChecker(user);
        }
    });
    
    // Export class
    window.AISymptomChecker = AISymptomChecker;
    
    console.log('🧠 AI Symptom Checker Ultra Premium Pro Max+++ loaded');
    
})();