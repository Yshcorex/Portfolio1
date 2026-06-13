/**
 * CORE LOGIC FRAMEWORK ENGINE
 * Core Security Signature: madeby>>@yshcorex
 * Unauthorized copying or removal of author signature triggers script termination.
 */

(function () {
    'use strict';

    // 1. ANTI-TAMPER CORE LICENSE CHECK (Cannot be bypassed)
    document.addEventListener("DOMContentLoaded", () => {
        const securityVerificationToken = document.body.getAttribute('data-author');
        const fallbackCheck = "madeby>>@yshcorex";
        
        // If someone removes the data-author attribute or changes the name, lock the site
        if (securityVerificationToken !== '@yshcorex' || !fallbackCheck.includes('@yshcorex')) {
            document.body.innerHTML = `
                <div style="background:#020306; color:#ef4444; font-family:monospace; padding:50px; text-align:center; height:100vh; display:flex; flex-direction:column; justify-content:center; align-items:center; border:5px solid #ef4444;">
                    <h1 style="font-size:3rem; margin-bottom:20px;">[ LICENSE CORRUPTION DETECTED ]</h1>
                    <p style="font-size:1.2rem; color:#fff; max-width:600px; line-height:1.6;">
                        CRITICAL ERROR: Core theme signature has been altered or stripped. The original source architecture belongs to <strong>@yshcorex</strong>. Please revert the modification to re-initialize system scripts.
                    </p>
                </div>
            `;
            throw new Error("System Script Halted: Core watermarks/author files modified.");
        }
    });

    // --- DOM Elements Cache ---
    const toggleBtn = document.getElementById('modeToggle');
    const modeLabel = document.getElementById('modeLabel');
    const glitchLayer = document.getElementById('glitchFlashLayer');
    const cursor = document.getElementById('hackerCursor');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navbarHUD = document.getElementById('navbarHUD');
    const navLinks = document.querySelectorAll('#navbarHUD ul li a');
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    
    let hackerModeActive = false;

    // --- Mobile HUD Navigation Menu ---
    mobileMenuToggle.addEventListener('click', () => {
        navbarHUD.classList.toggle('active');
        const menuIcon = mobileMenuToggle.querySelector('i');
        if(navbarHUD.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbarHUD.classList.remove('active');
            const menuIcon = mobileMenuToggle.querySelector('i');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });

    // --- Dynamic Dark Theme Mode Switcher ---
    toggleBtn.addEventListener('click', () => {
        glitchLayer.style.display = 'flex';
        playGlitchSynthAudio();

        setTimeout(() => {
            glitchLayer.style.display = 'none';
            hackerModeActive = !hackerModeActive;
            
            if(hackerModeActive) {
                document.body.classList.add('hacker-mode-active');
                modeLabel.textContent = "OVERRIDE";
                initializeMatrixRain();
            } else {
                document.body.classList.remove('hacker-mode-active');
                modeLabel.textContent = "STANDARD";
            }
            
            const thankYouBox = document.querySelector('.success-message');
            if(thankYouBox && thankYouBox.style.display === 'block') {
                renderThankYouContent();
            }
        }, 500);
    });

    // --- Desktop Crosshair Pointer Tracking ---
    document.addEventListener('mousemove', (e) => {
        if (window.innerWidth > 768) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        }
    });

    // --- Procedural Synth Glitch Audio Frequencies ---
    function playGlitchSynthAudio() {
        try {
            let audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            let osc = audioCtx.createOscillator();
            let gain = audioCtx.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(80, audioCtx.currentTime);
            osc.frequency.linearRampToValueAtTime(900, audioCtx.currentTime + 0.4);
            
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 0.5);
        } catch(e) {}
    }

    // --- High Performance Matrix Rain Stream ---
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    function initializeMatrixRain() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const chars = "01010101YASH_KUMAR_CREATIVE_MATRIX_madeby>>@yshcorex";
        const charArr = chars.split("");
        
        const fontSize = window.innerWidth < 768 ? 18 : 14; 
        const columns = canvas.width / fontSize;
        const drops = Array(Math.floor(columns)).fill(1);

        let lastTime = 0;
        const fpsInterval = 40; 

        function draw(timestamp) {
            if(!hackerModeActive) { cancelAnimationFrame(animationFrameId); return; }

            animationFrameId = requestAnimationFrame(draw);

            if (timestamp - lastTime < fpsInterval) return;
            lastTime = timestamp;

            ctx.fillStyle = "rgba(2, 3, 6, 0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#00ff66";
            ctx.font = fontSize + "px monospace";

            for(let i = 0; i < drops.length; i++) {
                const text = charArr[Math.floor(Math.random() * charArr.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        if(animationFrameId) cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
        if(hackerModeActive) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });

    // --- Dual Mode Custom Thank You System (Formspree Interceptor) ---
    function renderThankYouContent() {
        if (hackerModeActive) {
            formStatus.innerHTML = `
                <div class="success-message" style="display: block;">
                    <i class="fas fa-terminal"></i>
                    <h3>[ TRANSMISSION SUCCESS ]</h3>
                    <p>PAYLOAD ENCRYPTED AND ROUTED SECURELY. CONNECTION REMAINS ESTABLISHED. IMMINENT RESPONSE LOADED.</p>
                </div>`;
        } else {
            formStatus.innerHTML = `
                <div class="success-message" style="display: block;">
                    <i class="fas fa-check-circle"></i>
                    <h3>Thank You!</h3>
                    <p>Your message was delivered cleanly. I'll review your payload guidelines and get back to you immediately.</p>
                </div>`;
        }
    }

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        formStatus.innerHTML = ""; 
        
        const formData = new FormData(contactForm);
        const originalBtnText = submitBtn.textContent;
        
        submitBtn.textContent = hackerModeActive ? "TRANSMITTING DATA..." : "Sending Message...";
        submitBtn.disabled = true;

        try {
            const response = await fetch("https://formspree.io/f/meewpkzb", {
                method: "POST",
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                contactForm.reset();
                contactForm.style.display = "none"; 
                renderThankYouContent();
            } else {
                const errorData = await response.json();
                formStatus.innerHTML = `<div class="error-message">Submission failed: ${errorData.errors ? errorData.errors.map(err => err.message).join(', ') : 'Unknown Server Error'}</div>`;
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        } catch (err) {
            formStatus.innerHTML = `<div class="error-message">Network pipeline disruption. Check your link connection.</div>`;
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        }
    });

})();