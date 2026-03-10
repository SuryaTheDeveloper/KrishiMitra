// KrishiMitra - AI Farming Assistant JavaScript

class KrishiMitraApp {
    constructor() {
        this.currentScreen = 'welcomeScreen';
        this.currentLanguage = 'en';
        this.isListening = false;
        this.currentCrop = null;
        this.currentPhase = 'sowing';
        this.detectionHistory = [];
        this.conversation = [];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadTranslations();
        this.showScreen('welcomeScreen');
    }
    
    bindEvents() {
        // Language selection
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setLanguage(e.target.dataset.lang);
            });
        });
        
        // Feature cards navigation
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const feature = e.currentTarget.dataset.feature;
                this.navigateToFeature(feature);
            });
        });
        
        // Back buttons
        document.querySelectorAll('.back-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.showScreen('dashboard');
            });
        });
        
        // Disease detection
        this.bindDiseaseDetection();
        
        // Crop guidance
        this.bindCropGuidance();
        
        // Voice assistant
        this.bindVoiceAssistant();
        
        // Profile modal
        this.bindProfileModal();
        
        // Language toggle
        const langToggle = document.querySelector('.language-toggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => {
                this.toggleLanguage();
            });
        }
    }
    
    bindDiseaseDetection() {
        const imageUpload = document.getElementById('imageUpload');
        const analyzeBtn = document.querySelector('.analyze-btn');
        const cameraBtn = document.querySelector('.camera-btn');
        const saveBtn = document.querySelector('.save-btn');
        const newDetectionBtn = document.querySelector('.new-detection-btn');
        
        if (imageUpload) {
            imageUpload.addEventListener('change', (e) => {
                this.handleImageUpload(e);
            });
        }
        
        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', () => {
                this.analyzeDiseaseImage();
            });
        }
        
        if (cameraBtn) {
            cameraBtn.addEventListener('click', () => {
                this.openCamera();
            });
        }
        
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                this.saveDetectionResult();
            });
        }
        
        if (newDetectionBtn) {
            newDetectionBtn.addEventListener('click', () => {
                this.resetDetection();
            });
        }
    }
    
    bindCropGuidance() {
        // Crop selection
        document.querySelectorAll('.crop-grid .feature-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.selectCrop(e.currentTarget.dataset.crop);
            });
        });
        
        // Phase navigation
        document.querySelectorAll('.phase-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.showCropPhase(e.target.dataset.phase);
            });
        });
        
        // Download and reminder buttons
        const downloadBtn = document.querySelector('.download-btn');
        const reminderBtn = document.querySelector('.reminder-btn');
        
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                this.downloadCropGuide();
            });
        }
        
        if (reminderBtn) {
            reminderBtn.addEventListener('click', () => {
                this.setReminder();
            });
        }
    }
    
    bindVoiceAssistant() {
        const voiceBtn = document.getElementById('voiceBtn');
        const voiceAnimation = document.getElementById('voiceAnimation');
        const langSelect = document.getElementById('voiceLangSelect');
        
        if (voiceBtn || voiceAnimation) {
            const clickHandler = () => {
                this.toggleVoiceListening();
            };
            if (voiceBtn) voiceBtn.addEventListener('click', clickHandler);
            if (voiceAnimation) voiceAnimation.addEventListener('click', clickHandler);
        }
        
        if (langSelect) {
            langSelect.addEventListener('change', (e) => {
                this.setVoiceLanguage(e.target.value);
            });
        }
        
        // Quick query buttons
        document.querySelectorAll('.quick-query').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.processVoiceQuery(e.target.dataset.query);
            });
        });
    }
    
    bindProfileModal() {
        const profileBtn = document.querySelector('.profile-btn');
        const profileModal = document.getElementById('profileModal');
        const closeProfile = document.querySelector('.close-profile');
        const profileForm = document.getElementById('profileForm');
        
        if (profileBtn && profileModal) {
            profileBtn.addEventListener('click', () => {
                profileModal.classList.remove('hidden');
            });
        }
        
        if (closeProfile && profileModal) {
            closeProfile.addEventListener('click', () => {
                profileModal.classList.add('hidden');
            });
        }
        
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveProfile();
            });
        }
    }
    
    setLanguage(lang) {
        this.currentLanguage = lang;
        this.updateLanguageDisplay();
        this.showScreen('dashboard');
    }
    
    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'hi' : 'en';
        this.updateLanguageDisplay();
    }
    
    updateLanguageDisplay() {
        const currentLang = document.getElementById('currentLang');
        if (currentLang) {
            currentLang.textContent = this.currentLanguage.toUpperCase();
        }
        
        // Update text content based on language
        this.updateTranslations();
    }
    
    navigateToFeature(feature) {
        switch (feature) {
            case 'disease':
                this.showScreen('diseaseScreen');
                break;
            case 'crops':
                this.showScreen('cropScreen');
                this.loadCropGrid();
                break;
            case 'schemes':
                this.showScreen('schemesScreen');
                this.loadSchemes();
                break;
            case 'voice':
                this.showScreen('voiceScreen');
                break;
            default:
                console.log('Unknown feature:', feature);
        }
    }
    
    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
        }
    }
    
    handleImageUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const preview = document.getElementById('imagePreview');
                const previewImg = document.getElementById('previewImg');
                
                if (preview && previewImg) {
                    previewImg.src = e.target.result;
                    preview.classList.remove('hidden');
                }
            };
            reader.readAsDataURL(file);
        }
    }
    
    analyzeDiseaseImage() {
        this.showProcessingModal('Analyzing Disease', 'AI is examining your plant image...');
        
        // Simulate analysis process
        setTimeout(() => {
            this.hideProcessingModal();
            this.showAnalysisResults();
        }, 3000);
    }
    
    showAnalysisResults() {
        // Simulate disease detection results
        const results = {
            disease: 'Leaf Spot Disease',
            crop: 'Tomato',
            confidence: 92,
            symptoms: 'Dark brown spots on leaves with yellow halos. Spots may have concentric rings.',
            treatment: 'Apply copper-based fungicide. Remove affected leaves. Improve air circulation.',
            prevention: 'Avoid overhead watering. Plant resistant varieties. Practice crop rotation.'
        };
        
        // Update results display
        const analysisResults = document.getElementById('analysisResults');
        const confidenceScore = document.getElementById('confidenceScore');
        const diseaseName = document.getElementById('diseaseName');
        const affectedCrop = document.getElementById('affectedCrop');
        const diseaseSymptoms = document.getElementById('diseaseSymptoms');
        const diseaseTreatment = document.getElementById('diseaseTreatment');
        const diseasePrevention = document.getElementById('diseasePrevention');
        
        if (confidenceScore) confidenceScore.textContent = results.confidence;
        if (diseaseName) diseaseName.textContent = results.disease;
        if (affectedCrop) affectedCrop.textContent = results.crop;
        if (diseaseSymptoms) diseaseSymptoms.textContent = results.symptoms;
        if (diseaseTreatment) diseaseTreatment.textContent = results.treatment;
        if (diseasePrevention) diseasePrevention.textContent = results.prevention;
        
        if (analysisResults) {
            analysisResults.classList.remove('hidden');
        }
    }
    
    openCamera() {
        // This would typically open the device camera
        alert('Camera functionality would be implemented here. For now, please use the upload button.');
    }
    
    saveDetectionResult() {
        // Save to detection history
        const result = {
            date: new Date().toISOString(),
            disease: document.getElementById('diseaseName')?.textContent,
            crop: document.getElementById('affectedCrop')?.textContent,
            confidence: document.getElementById('confidenceScore')?.textContent
        };
        
        this.detectionHistory.push(result);
        this.updateDetectionHistory();
        alert('Detection result saved to history!');
    }
    
    resetDetection() {
        document.getElementById('imagePreview')?.classList.add('hidden');
        document.getElementById('analysisResults')?.classList.add('hidden');
        document.getElementById('imageUpload').value = '';
    }
    
    updateDetectionHistory() {
        const historyList = document.getElementById('historyList');
        if (historyList && this.detectionHistory.length > 0) {
            historyList.innerHTML = this.detectionHistory.slice(-5).map(item => `
                <div class="history-item">
                    <strong>${item.disease}</strong> in ${item.crop}
                    <br><small>Confidence: ${item.confidence}% | ${new Date(item.date).toLocaleDateString()}</small>
                </div>
            `).join('');
        }
    }
    
    loadCropGrid() {
        const cropGrid = document.getElementById('cropGrid');
        if (cropGrid) {
            const crops = [
                { name: 'Rice', icon: '🌾', duration: '120-150 days' },
                { name: 'Wheat', icon: '🌾', duration: '120-130 days' },
                { name: 'Tomato', icon: '🍅', duration: '75-85 days' },
                { name: 'Cotton', icon: '🌿', duration: '160-200 days' },
                { name: 'Sugarcane', icon: '🎋', duration: '12-18 months' },
                { name: 'Potato', icon: '🥔', duration: '90-120 days' }
            ];
            
            cropGrid.innerHTML = crops.map(crop => `
                <div class="feature-card" data-crop="${crop.name.toLowerCase()}">
                    <div class="feature-icon">${crop.icon}</div>
                    <h3>${crop.name}</h3>
                    <p>Duration: ${crop.duration}</p>
                </div>
            `).join('');
            
            // Rebind crop selection events
            cropGrid.querySelectorAll('.feature-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    this.selectCrop(e.currentTarget.dataset.crop);
                });
            });
        }
    }
    
    selectCrop(cropName) {
        this.currentCrop = cropName;
        const selectedCropName = document.getElementById('selectedCropName');
        const cropDetails = document.getElementById('cropDetails');
        
        if (selectedCropName) {
            selectedCropName.textContent = cropName.charAt(0).toUpperCase() + cropName.slice(1);
        }
        
        if (cropDetails) {
            cropDetails.classList.remove('hidden');
        }
        
        this.showCropPhase('sowing');
    }
    
    showCropPhase(phase) {
        this.currentPhase = phase;
        
        // Update active phase button
        document.querySelectorAll('.phase-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-phase="${phase}"]`)?.classList.add('active');
        
        // Show phase details
        this.updatePhaseDetails(phase);
    }
    
    updatePhaseDetails(phase) {
        const phaseDetails = document.getElementById('phaseDetails');
        const phaseDescription = document.getElementById('phaseDescription');
        
        if (phaseDetails && phaseDescription) {
            const phaseInfo = this.getCropPhaseInfo(this.currentCrop, phase);
            phaseDescription.innerHTML = phaseInfo;
        }
    }
    
    getCropPhaseInfo(crop, phase) {
        // This would normally come from a database or API
        const phaseData = {
            sowing: 'Prepare the soil and plant seeds at the recommended depth and spacing.',
            irrigation: 'Provide adequate water based on crop requirements and weather conditions.',
            fertilization: 'Apply fertilizers at the right time and in correct quantities.',
            harvesting: 'Harvest when the crop reaches maturity for best quality and yield.'
        };
        
        return phaseData[phase] || 'Phase information not available.';
    }
    
    downloadCropGuide() {
        alert('Crop guide download functionality would be implemented here.');
    }
    
    setReminder() {
        alert('Reminder functionality would be implemented here.');
    }
    
    loadSchemes() {
        const schemesList = document.getElementById('schemesList');
        if (schemesList) {
            // This would normally load from an API
            const schemes = [
                {
                    name: 'PM-KISAN',
                    description: 'Direct income support to farmers',
                    amount: '₹6,000 per year'
                },
                {
                    name: 'Crop Insurance',
                    description: 'Protection against crop loss',
                    amount: 'Premium subsidy available'
                },
                {
                    name: 'Soil Health Card',
                    description: 'Soil testing and nutrient management',
                    amount: 'Free soil testing'
                },
                {
                    name: 'Kisan Credit Card',
                    description: 'Easy access to credit for farmers',
                    amount: 'Low interest loans'
                }
            ];
            
            schemesList.innerHTML = schemes.map(scheme => `
                <div class="scheme-card feature-card">
                    <h4>${scheme.name}</h4>
                    <p>${scheme.description}</p>
                    <div class="scheme-amount">${scheme.amount}</div>
                </div>
            `).join('');
        }
    }
    
    toggleVoiceListening() {
        this.isListening = !this.isListening;
        
        const voiceAnimation = document.getElementById('voiceAnimation');
        const voiceStatus = document.getElementById('voiceStatus');
        
        if (voiceAnimation) {
            if (this.isListening) {
                voiceAnimation.classList.add('listening');
            } else {
                voiceAnimation.classList.remove('listening');
            }
        }
        
        if (voiceStatus) {
            voiceStatus.textContent = this.isListening ? 'Listening...' : 'Tap microphone to start';
        }
        
        if (this.isListening) {
            this.startVoiceRecognition();
        } else {
            this.stopVoiceRecognition();
        }
    }
    
    startVoiceRecognition() {
        // Voice recognition would be implemented here
        setTimeout(() => {
            this.processVoiceQuery('What fertilizer should I use for rice?');
            this.toggleVoiceListening(); // Stop listening after processing
        }, 2000);
    }
    
    stopVoiceRecognition() {
        // Stop voice recognition
    }
    
    processVoiceQuery(query) {
        this.addToConversation('user', query);
        
        // Simulate AI response
        setTimeout(() => {
            const response = this.generateAIResponse(query);
            this.addToConversation('ai', response);
        }, 1000);
    }
    
    addToConversation(sender, message) {
        const conversation = document.getElementById('conversation');
        if (conversation) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `conversation-item ${sender === 'user' ? 'user-query' : 'ai-response'}`;
            messageDiv.textContent = message;
            conversation.appendChild(messageDiv);
            conversation.scrollTop = conversation.scrollHeight;
        }
    }
    
    generateAIResponse(query) {
        // This would normally use an AI service
        const responses = {
            'fertilizer': 'For rice cultivation, use NPK fertilizer in a 4:2:1 ratio. Apply urea at tillering and panicle initiation stages.',
            'harvest': 'The best time for harvesting depends on the crop variety. Generally, harvest when grains are 80-85% mature.',
            'pest': 'For pest control in cotton, use integrated pest management including biological controls and selective pesticides.',
            'water': 'Water management is crucial. Maintain 2-5cm water level in rice fields. Drain before harvesting.',
            'disease': 'Common diseases can be prevented through proper spacing, resistant varieties, and timely fungicide application.'
        };
        
        // Simple keyword matching for demo
        const queryLower = query.toLowerCase();
        for (const [keyword, response] of Object.entries(responses)) {
            if (queryLower.includes(keyword)) {
                return response;
            }
        }
        
        return 'Thank you for your question. For specific farming advice, please consult with local agricultural experts or extension officers.';
    }
    
    setVoiceLanguage(language) {
        // Update voice recognition language
        console.log('Voice language set to:', language);
    }
    
    showProcessingModal(title, description) {
        const modal = document.getElementById('processingModal');
        const titleEl = document.getElementById('processingTitle');
        const descEl = document.getElementById('processingDesc');
        
        if (titleEl) titleEl.textContent = title;
        if (descEl) descEl.textContent = description;
        if (modal) modal.classList.remove('hidden');
    }
    
    hideProcessingModal() {
        const modal = document.getElementById('processingModal');
        if (modal) modal.classList.add('hidden');
    }
    
    saveProfile() {
        const formData = new FormData(document.getElementById('profileForm'));
        const profileData = Object.fromEntries(formData.entries());
        
        // Save profile data
        localStorage.setItem('krishimitra_profile', JSON.stringify(profileData));
        
        // Update welcome message
        const welcomeMsg = document.getElementById('welcomeMsg');
        if (welcomeMsg && profileData.farmerName) {
            welcomeMsg.textContent = `Welcome, ${profileData.farmerName}!`;
        }
        
        // Close modal
        document.getElementById('profileModal')?.classList.add('hidden');
        
        alert('Profile saved successfully!');
    }
    
    loadTranslations() {
        // Load saved language preference
        const savedLang = localStorage.getItem('krishimitra_language') || 'en';
        this.currentLanguage = savedLang;
        this.updateLanguageDisplay();
        
        // Load saved profile
        const savedProfile = localStorage.getItem('krishimitra_profile');
        if (savedProfile) {
            const profileData = JSON.parse(savedProfile);
            const welcomeMsg = document.getElementById('welcomeMsg');
            if (welcomeMsg && profileData.farmerName) {
                welcomeMsg.textContent = `Welcome, ${profileData.farmerName}!`;
            }
        }
    }
    
    updateTranslations() {
        // This would update all text content based on current language
        // For demo purposes, we'll just save the language preference
        localStorage.setItem('krishimitra_language', this.currentLanguage);
        
        // Simple translations for key elements
        if (this.currentLanguage === 'hi') {
            this.updateHindiText();
        } else {
            this.updateEnglishText();
        }
    }
    
    updateHindiText() {
        // Update key UI elements to Hindi
        const elements = {
            'welcomeMsg': 'स्वागत है, किसान!',
            'welcomeSubMsg': 'आज हम आपकी कैसे मदद कर सकते हैं?',
            'diseaseTitle': 'रोग पहचान',
            'diseaseDesc': 'AI-संचालित फसल रोग पहचान',
            'cropTitle': 'फसल मार्गदर्शन',
            'cropDesc': 'संपूर्ण खेती गाइड',
            'schemeTitle': 'सरकारी योजनाएं',
            'schemeDesc': 'वित्तीय सहायता कार्यक्रम',
            'voiceTitle': 'आवाज़ सहायक',
            'voiceDesc': 'आवाज़ द्वारा खेती सहायता'
        };
        
        Object.entries(elements).forEach(([id, text]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = text;
            }
        });
    }
    
    updateEnglishText() {
        // Update key UI elements to English
        const elements = {
            'welcomeMsg': 'Welcome, Farmer!',
            'welcomeSubMsg': 'How can we help you today?',
            'diseaseTitle': 'Disease Detection',
            'diseaseDesc': 'AI-powered crop disease identification',
            'cropTitle': 'Crop Guidance',
            'cropDesc': 'Complete cultivation guides',
            'schemeTitle': 'Government Schemes',
            'schemeDesc': 'Financial assistance programs',
            'voiceTitle': 'Voice Assistant',
            'voiceDesc': 'Voice-guided farming help'
        };
        
        Object.entries(elements).forEach(([id, text]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = text;
            }
        });
    }
    
    // Utility methods for enhanced functionality
    searchSchemes() {
        const searchInput = document.getElementById('schemeSearch');
        const searchTerm = searchInput?.value.toLowerCase() || '';
        
        // This would typically filter schemes based on search term
        console.log('Searching schemes for:', searchTerm);
        this.loadSchemes(); // Reload all schemes for demo
    }
    
    filterSchemes(type) {
        // Filter schemes by category
        console.log('Filtering schemes by type:', type);
        this.loadSchemes(); // Reload all schemes for demo
    }
    
    exportDetectionHistory() {
        if (this.detectionHistory.length === 0) {
            alert('No detection history to export.');
            return;
        }
        
        const csvContent = this.detectionHistory.map(item => 
            `${item.date},${item.disease},${item.crop},${item.confidence}%`
        ).join('\n');
        
        const blob = new Blob([`Date,Disease,Crop,Confidence\n${csvContent}`], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'krishimitra_detection_history.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.krishiMitra = new KrishiMitraApp();
});

// Expose app instance globally for debugging
window.KrishiMitraApp = KrishiMitraApp;