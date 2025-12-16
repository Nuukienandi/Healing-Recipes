// ============================================
// STATE MANAGEMENT
// ============================================
let currentStep = 1;
const totalSteps = 5;

// Form data structure
const formData = {
    name: '',
    dietaryPreferences: [],
    healthGoals: [],
    cookingLevel: '',
    allergies: '',
    timePreference: ''
};

// ============================================
// DOM ELEMENTS
// ============================================
const steps = document.querySelectorAll('.step');
const btnBack = document.getElementById('btnBack');
const btnNext = document.getElementById('btnNext');
const progressFill = document.getElementById('progressFill');
const currentStepText = document.getElementById('currentStep');
const progressPercent = document.getElementById('progressPercent');

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateProgress();
    setupEventListeners();
    addEnterKeySupport();
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================
function setupEventListeners() {
    // Navigation buttons
    btnBack.addEventListener('click', goToPreviousStep);
    btnNext.addEventListener('click', goToNextStep);

    // Step 1: Name input
    setupNameInput();

    // Step 2: Dietary preferences (multi-select)
    setupMultiSelectOptions(2, 'dietaryPreferences');

    // Step 3: Health goals (multi-select)
    setupMultiSelectOptions(3, 'healthGoals');

    // Step 4: Cooking level (single-select)
    setupCookingLevel();

    // Step 5: Allergies and time preference
    setupAllergiesAndTime();
}

function setupNameInput() {
    const nameInput = document.getElementById('userName');
    
    nameInput.addEventListener('input', function(e) {
        formData.name = e.target.value.trim();
        
        // Real-time validation feedback
        if (formData.name.length > 0) {
            nameInput.style.borderColor = '#52a675';
        } else {
            nameInput.style.borderColor = '#d4a574';
        }
    });

    // Add focus animation
    nameInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });

    nameInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
}

function setupMultiSelectOptions(stepNumber, fieldName) {
    const stepElement = document.querySelector(`[data-step="${stepNumber}"]`);
    const options = stepElement.querySelectorAll('.option-btn');
    
    options.forEach(btn => {
        btn.addEventListener('click', function() {
            const value = this.dataset.value;
            toggleMultiSelect(this, fieldName, value);
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
}

function setupCookingLevel() {
    const step4Options = document.querySelector('[data-step="4"]').querySelectorAll('.option-btn-single');
    
    step4Options.forEach(btn => {
        btn.addEventListener('click', function() {
            const value = this.dataset.value;
            selectSingleOption(step4Options, this, 'cookingLevel', value);
            
            // Add selection animation
            this.style.transform = 'scale(0.97)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
}

function setupAllergiesAndTime() {
    // Allergies textarea
    const allergiesInput = document.getElementById('allergies');
    
    allergiesInput.addEventListener('input', function(e) {
        formData.allergies = e.target.value.trim();
    });

    allergiesInput.addEventListener('focus', function() {
        this.style.transform = 'scale(1.01)';
    });

    allergiesInput.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });

    // Time preference buttons
    const timeButtons = document.querySelectorAll('.time-btn');
    
    timeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const value = this.dataset.value;
            
            // Remove selected class from all buttons
            timeButtons.forEach(b => b.classList.remove('selected'));
            
            // Add selected class to clicked button
            this.classList.add('selected');
            formData.timePreference = value;
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
}

// ============================================
// SELECTION HANDLERS
// ============================================
function toggleMultiSelect(button, field, value) {
    const isSelected = formData[field].includes(value);
    
    if (isSelected) {
        // Remove selection
        formData[field] = formData[field].filter(item => item !== value);
        button.classList.remove('selected');
    } else {
        // Add selection
        formData[field].push(value);
        button.classList.add('selected');
    }
    
    console.log(`${field}:`, formData[field]);
}

function selectSingleOption(allButtons, selectedButton, field, value) {
    // Remove selection from all buttons
    allButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Add selection to clicked button
    selectedButton.classList.add('selected');
    formData[field] = value;
    
    console.log(`${field}:`, formData[field]);
}

// ============================================
// NAVIGATION
// ============================================
function goToNextStep() {
    // If on last step, submit form
    if (currentStep === totalSteps) {
        submitForm();
        return;
    }

    // Validate current step before proceeding
    if (validateCurrentStep()) {
        currentStep++;
        updateView();
        scrollToTop();
    }
}

function goToPreviousStep() {
    if (currentStep > 1) {
        currentStep--;
        updateView();
        scrollToTop();
    }
}

function scrollToTop() {
    const card = document.querySelector('.onboarding-card');
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// VALIDATION
// ============================================
function validateCurrentStep() {
    switch(currentStep) {
        case 1:
            return validateName();
        case 2:
            return validateDietaryPreferences();
        case 3:
            return validateHealthGoals();
        case 4:
            return validateCookingLevel();
        case 5:
            return validateFinalStep();
        default:
            return true;
    }
}

function validateName() {
    if (!formData.name || formData.name.length < 2) {
        showError('Please enter your name (at least 2 characters)');
        return false;
    }
    return true;
}

function validateDietaryPreferences() {
    if (formData.dietaryPreferences.length === 0) {
        showError('Please select at least one dietary preference (choose "No Restrictions" if none apply)');
        return false;
    }
    return true;
}

function validateHealthGoals() {
    if (formData.healthGoals.length === 0) {
        showError('Please select at least one health goal to personalize your experience');
        return false;
    }
    if (formData.healthGoals.length > 5) {
        showError('Please select no more than 5 health goals for focused recommendations');
        return false;
    }
    return true;
}

function validateCookingLevel() {
    if (!formData.cookingLevel) {
        showError('Please select your cooking experience level');
        return false;
    }
    return true;
}

function validateFinalStep() {
    // Time preference is optional but recommended
    if (!formData.timePreference) {
        const confirmed = confirm('You haven\'t selected a time preference. Continue anyway?');
        if (!confirmed) return false;
    }
    return true;
}

// ============================================
// ERROR HANDLING
// ============================================
function showError(message) {
    // Remove existing error if present
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Create new error element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="min-width: 20px;">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <span>${message}</span>
    `;
    
    // Style the error message
    errorDiv.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
        background: linear-gradient(135deg, #fee 0%, #fdd 100%);
        color: #c44536;
        padding: 16px 24px;
        border-radius: 15px;
        margin-top: 24px;
        border: 2px solid #f8c8c4;
        animation: errorShake 0.5s ease-in-out, errorFadeIn 0.3s ease-out;
        box-shadow: 0 4px 15px rgba(196, 69, 54, 0.2);
        font-size: 0.95rem;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    `;
    
    // Add to active step
    const activeStep = document.querySelector('.step.active');
    activeStep.appendChild(errorDiv);
    
    // Add animations if not already present
    if (!document.getElementById('errorAnimations')) {
        const style = document.createElement('style');
        style.id = 'errorAnimations';
        style.textContent = `
            @keyframes errorShake {
                0%, 100% { transform: translateX(0); }
                10%, 30%, 50%, 70%, 90% { transform: translateX(-8px); }
                20%, 40%, 60%, 80% { transform: translateX(8px); }
            }
            @keyframes errorFadeIn {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Auto-remove error after 4 seconds
    setTimeout(() => {
        if (errorDiv && errorDiv.parentNode) {
            errorDiv.style.animation = 'errorFadeOut 0.3s ease-out';
            setTimeout(() => errorDiv.remove(), 300);
        }
    }, 4000);
    
    // Add fade out animation
    if (!document.getElementById('errorFadeOut')) {
        const fadeOutStyle = document.createElement('style');
        fadeOutStyle.id = 'errorFadeOut';
        fadeOutStyle.textContent = `
            @keyframes errorFadeOut {
                from { opacity: 1; transform: translateY(0); }
                to { opacity: 0; transform: translateY(-10px); }
            }
        `;
        document.head.appendChild(fadeOutStyle);
    }
}

// ============================================
// VIEW UPDATES
// ============================================
function updateView() {
    // Update steps visibility with animation
    steps.forEach(step => {
        step.classList.remove('active');
        if (parseInt(step.dataset.step) === currentStep) {
            step.classList.add('active');
        }
    });

    // Update progress
    updateProgress();

    // Update navigation buttons
    updateNavigationButtons();

    // Remove any error messages
    const errorMsg = document.querySelector('.error-message');
    if (errorMsg) errorMsg.remove();
}

function updateNavigationButtons() {
    // Update back button
    btnBack.disabled = currentStep === 1;
    
    // Update next/submit button
    if (currentStep === totalSteps) {
        btnNext.innerHTML = `
            Start Your Journey 🎉
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
        `;
        btnNext.classList.add('btn-submit');
    } else {
        btnNext.innerHTML = `
            Continue
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
        `;
        btnNext.classList.remove('btn-submit');
    }
}

function updateProgress() {
    const percentage = (currentStep / totalSteps) * 100;
    progressFill.style.width = percentage + '%';
    currentStepText.textContent = currentStep;
    progressPercent.textContent = Math.round(percentage) + '%';
}

// ============================================
// FORM SUBMISSION
// ============================================
function submitForm() {
    console.log('=== FORM SUBMISSION ===');
    console.log('User Data:', formData);
    console.log('======================');
    
    // Animate card exit
    const card = document.querySelector('.onboarding-card');
    card.style.animation = 'cardSlideOut 0.8s ease-out forwards';
    
    // Add exit animation if not present
    if (!document.getElementById('exitAnimation')) {
        const style = document.createElement('style');
        style.id = 'exitAnimation';
        style.textContent = `
            @keyframes cardSlideOut {
                from {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                to {
                    opacity: 0;
                    transform: translateY(-60px) scale(0.93);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Show success screen after animation
    setTimeout(() => {
        showSuccessScreen();
    }, 800);
}

function showSuccessScreen() {
    const card = document.querySelector('.onboarding-card');
    
    // Create personalized success message
    const goalsText = formData.healthGoals.slice(0, 3).join(', ');
    
    card.innerHTML = `
        <div style="text-align: center; padding: 50px 30px;">
            <div class="success-icon-wrapper" style="width: 120px; height: 120px; background: linear-gradient(135deg, #52a675 0%, #3d8a5a 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 30px; box-shadow: 0 15px 40px rgba(82, 166, 117, 0.4); animation: successPulse 1.5s ease-in-out infinite;">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            </div>
            
            <h2 style="font-size: 2.25rem; color: #6b4423; margin-bottom: 16px; animation: fadeInUp 0.6s ease-out;">
                Welcome, ${formData.name}! 🎉
            </h2>
            
            <p style="font-size: 1.125rem; color: #8b5a3c; margin-bottom: 24px; line-height: 1.7; animation: fadeInUp 0.6s ease-out 0.1s backwards;">
                Your personalized healing recipes journey is ready to begin!
            </p>
            
            <div style="background: linear-gradient(135deg, rgba(139, 90, 60, 0.08), rgba(212, 165, 116, 0.08)); border-radius: 20px; padding: 24px; margin-bottom: 36px; animation: fadeInUp 0.6s ease-out 0.2s backwards;">
                <p style="font-size: 0.95rem; color: #8b5a3c; line-height: 1.6; margin-bottom: 12px;">
                    <strong style="color: #6b4423;">Your Focus Areas:</strong><br>
                    ${goalsText}
                </p>
                <p style="font-size: 0.95rem; color: #8b5a3c; line-height: 1.6;">
                    <strong style="color: #6b4423;">Cooking Level:</strong> ${capitalize(formData.cookingLevel)}
                </p>
            </div>
            
            <button onclick="goToApp()" style="
                padding: 18px 44px;
                background: linear-gradient(135deg, #8b5a3c 0%, #6b4423 100%);
                color: #f5e6d3;
                border: none;
                border-radius: 50px;
                font-size: 1.125rem;
                font-family: 'Georgia', serif;
                cursor: pointer;
                box-shadow: 0 10px 30px rgba(107, 68, 35, 0.35);
                transition: all 0.3s ease;
                font-weight: 600;
                animation: fadeInUp 0.6s ease-out 0.3s backwards;
            " onmouseover="this.style.transform='translateY(-4px) scale(1.05)'; this.style.boxShadow='0 15px 40px rgba(107, 68, 35, 0.45)';" onmouseout="this.style.transform='translateY(0) scale(1)'; this.style.boxShadow='0 10px 30px rgba(107, 68, 35, 0.35)';">
                Explore Your Recipes ✨
            </button>
        </div>
    `;
    
    // Reset animation
    card.style.animation = 'cardSlideIn 0.8s ease-out forwards';
    
    // Add success animations
    if (!document.getElementById('successAnimations')) {
        const successStyle = document.createElement('style');
        successStyle.id = 'successAnimations';
        successStyle.textContent = `
            @keyframes successPulse {
                0%, 100% {
                    transform: scale(1);
                    box-shadow: 0 15px 40px rgba(82, 166, 117, 0.4);
                }
                50% {
                    transform: scale(1.08);
                    box-shadow: 0 20px 50px rgba(82, 166, 117, 0.5);
                }
            }
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(successStyle);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function addEnterKeySupport() {
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            // Only trigger on step 1 (name input)
            if (currentStep === 1) {
                const nameInput = document.getElementById('userName');
                if (document.activeElement === nameInput) {
                    goToNextStep();
                }
            }
        }
    });
}

// Navigate to main app (placeholder function)
function goToApp() {
    // Add exit animation
    document.body.style.animation = 'fadeOut 0.6s ease-out forwards';
    
    if (!document.getElementById('bodyFadeOut')) {
        const style = document.createElement('style');
        style.id = 'bodyFadeOut';
        style.textContent = `
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        // In production, navigate to main app
        // window.location.href = 'app.html';
        alert('🎉 Navigating to your personalized recipe dashboard!\n\n(In production, this would take you to the main app)');
        
        // Reset for demo purposes
        window.location.reload();
    }, 600);
}