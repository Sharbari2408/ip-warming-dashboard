// IP Warming Dashboard - Interactive Script

// Current step
let currentStep = 3;

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initializeRoadmapChart();
    startTelemetryUpdates();
    showStep(currentStep);
    initializeSpeedometer();
    initializeISPFeedbackTimeline();
    
    // Show goal config form if Step 2 is active
    if (currentStep === 2) {
        const goalForm = document.getElementById('goalConfigForm');
        if (goalForm) {
            goalForm.style.display = 'block';
        }
    }
});

// Initialize Speedometer
function initializeSpeedometer() {
    const canvas = document.getElementById('deliverabilitySpeedometer');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height;
    const radius = 120;
    const healthScore = 78; // Overall health score
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background arc (gray)
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 0, false);
    ctx.lineWidth = 20;
    ctx.strokeStyle = '#ecebea';
    ctx.stroke();
    
    // Calculate angle for health score (0-100 maps to 180-0 degrees)
    const angle = Math.PI - ((healthScore / 100) * Math.PI);
    
    // Determine color based on score
    let color;
    if (healthScore >= 80) {
        color = '#2e844a'; // Green
    } else if (healthScore >= 60) {
        color = '#fe9339'; // Yellow/Orange
    } else {
        color = '#c23934'; // Red
    }
    
    // Draw score arc
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, angle, false);
    ctx.lineWidth = 20;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.stroke();
    
    // Draw color zones
    // Red zone (0-59)
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, Math.PI - (0.59 * Math.PI), false);
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#c23934';
    ctx.stroke();
    
    // Yellow zone (60-79)
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI - (0.60 * Math.PI), Math.PI - (0.79 * Math.PI), false);
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#fe9339';
    ctx.stroke();
    
    // Green zone (80-100)
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI - (0.80 * Math.PI), 0, false);
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#2e844a';
    ctx.stroke();
    
    // Draw tick marks
    for (let i = 0; i <= 10; i++) {
        const tickAngle = Math.PI - ((i / 10) * Math.PI);
        const x1 = centerX + Math.cos(tickAngle) * (radius - 10);
        const y1 = centerY + Math.sin(tickAngle) * (radius - 10);
        const x2 = centerX + Math.cos(tickAngle) * (radius + 10);
        const y2 = centerY + Math.sin(tickAngle) * (radius + 10);
        
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#706e6b';
        ctx.stroke();
        
        // Labels
        if (i % 2 === 0) {
            const labelX = centerX + Math.cos(tickAngle) * (radius - 30);
            const labelY = centerY + Math.sin(tickAngle) * (radius - 30);
            ctx.fillStyle = '#706e6b';
            ctx.font = '12px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText((i * 10).toString(), labelX, labelY);
        }
    }
    
    // Update health score display
    document.getElementById('healthScore').textContent = healthScore;
}

// Initialize ISP Feedback Timeline
function initializeISPFeedbackTimeline() {
    const timeline = document.getElementById('ispFeedbackTimeline');
    if (!timeline) return;
    
    const feedbackData = [
        {
            day: 'Day 1',
            volume: '2.0%',
            change: '+2.0%',
            type: 'increase',
            reason: 'Initial ramp-up started. Gmail acceptance: 97.5%',
            action: 'Volume set to 2% of target (20,000 emails)'
        },
        {
            day: 'Day 3',
            volume: '4.5%',
            change: '+2.5%',
            type: 'increase',
            reason: 'Gmail acceptance improved to 98.1%. Yahoo: 96.2%',
            action: 'Volume increased to 4.5% of target'
        },
        {
            day: 'Day 5',
            volume: '7.0%',
            change: '+2.5%',
            type: 'increase',
            reason: 'All major ISPs showing >96% acceptance. Outlook: 95.8%',
            action: 'Volume increased to 7% of target'
        },
        {
            day: 'Day 7',
            volume: '9.0%',
            change: '+2.0%',
            type: 'increase',
            reason: 'Consistent performance across all ISPs. No throttling detected',
            action: 'Volume increased to 9% of target'
        },
        {
            day: 'Day 9',
            volume: '11.5%',
            change: '+2.5%',
            type: 'increase',
            reason: 'Gmail acceptance: 98.5%. Yahoo: 97.1%. Strong engagement signals',
            action: 'Volume increased to 11.5% of target'
        },
        {
            day: 'Day 11',
            volume: '13.0%',
            change: '+1.5%',
            type: 'increase',
            reason: 'Outlook soft bounce detected (0.8% increase). Slight reduction in ramp-up rate',
            action: 'Volume increased to 13% (reduced from planned 14%)'
        },
        {
            day: 'Day 12',
            volume: '14.5%',
            change: '+1.5%',
            type: 'increase',
            reason: 'Outlook acceptance recovered to 94.5%. Gmail: 98.2%',
            action: 'Volume increased to 14.5% of target'
        }
    ];
    
    timeline.innerHTML = '';
    
    feedbackData.forEach(item => {
        const feedbackItem = document.createElement('div');
        feedbackItem.className = 'isp-feedback-item';
        feedbackItem.innerHTML = `
            <div class="isp-feedback-day">${item.day}</div>
            <div class="isp-feedback-content">
                <div>
                    <strong>Volume:</strong> ${item.volume} of target
                    <span class="isp-feedback-change ${item.type}">${item.change}</span>
                </div>
                <div class="isp-feedback-action">${item.action}</div>
                <div class="isp-feedback-reason">${item.reason}</div>
            </div>
        `;
        timeline.appendChild(feedbackItem);
    });
}

// Initialize Warming Roadmap Chart
function initializeRoadmapChart() {
    const canvas = document.getElementById('warmingRoadmapChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    
    // Generate sample data (30 days to reach 1M target)
    const days = 30;
    const projectedData = [];
    const actualData = [];
    const safeBandData = [];
    
    const targetVolume = 100; // 100% of target (1M emails)
    const totalDays = 30; // 30 days to reach 1M
    for (let i = 0; i < days; i++) {
        const day = i + 1;
        // Projected: gradual ramp-up from 20% to 100% over 30 days
        const projectedPercent = Math.min(100, 20 + (day * (80 / totalDays))); // Gradual ramp to 100% by day 30
        projectedData.push({
            day: day,
            value: projectedPercent
        });
        // Actual: follows projected with some variation
        actualData.push({
            day: day,
            value: projectedPercent * (0.95 + Math.random() * 0.1)
        });
        // Safe band: 40%-60% of target
        safeBandData.push({
            day: day,
            min: 40,
            max: 60
        });
    }
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw axes
    ctx.strokeStyle = '#dddbda';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Draw grid lines
    ctx.strokeStyle = '#ecebea';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = padding + (i * (height - 2 * padding) / 4);
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
        
        // Y-axis labels (percentage)
        ctx.fillStyle = '#706e6b';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'right';
        const value = 100 - (i * 25);
        ctx.fillText(value + '%', padding - 10, y + 4);
    }
    
    // X-axis labels (days)
    const dataWidth = width - 2 * padding;
    for (let i = 0; i <= 4; i++) {
        const x = padding + (i * dataWidth / 4);
        const day = Math.round(1 + (i * days / 4));
        ctx.fillStyle = '#706e6b';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Day ' + day, x, height - padding + 20);
    }
    
    // Draw safe band area (40%-60% of target)
    const maxValue = 100; // 100% of target
    ctx.fillStyle = 'rgba(254, 147, 57, 0.1)';
    ctx.beginPath();
    safeBandData.forEach((point, index) => {
        const x = padding + (index / (days - 1)) * dataWidth;
        const yMin = padding + (height - 2 * padding) - ((point.min / maxValue) * (height - 2 * padding));
        const yMax = padding + (height - 2 * padding) - ((point.max / maxValue) * (height - 2 * padding));
        
        if (index === 0) {
            ctx.moveTo(x, yMin);
        } else {
            ctx.lineTo(x, yMin);
        }
    });
    safeBandData.slice().reverse().forEach((point, index) => {
        const revIndex = days - 1 - index;
        const x = padding + (revIndex / (days - 1)) * dataWidth;
        const yMax = padding + (height - 2 * padding) - ((point.max / maxValue) * (height - 2 * padding));
        ctx.lineTo(x, yMax);
    });
    ctx.closePath();
    ctx.fill();
    
    // Draw safe band lines
    ctx.strokeStyle = '#fe9339';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    safeBandData.forEach((point, index) => {
        const x = padding + (index / (days - 1)) * dataWidth;
        const yMin = padding + (height - 2 * padding) - ((point.min / maxValue) * (height - 2 * padding));
        const yMax = padding + (height - 2 * padding) - ((point.max / maxValue) * (height - 2 * padding));
        
        ctx.beginPath();
        ctx.moveTo(x, yMin);
        ctx.lineTo(x, yMax);
        ctx.stroke();
    });
    ctx.setLineDash([]);
    
    // Draw projected line (percentage of target)
    ctx.strokeStyle = '#0176d3';
    ctx.lineWidth = 2;
    ctx.beginPath();
    projectedData.forEach((point, index) => {
        const x = padding + (index / (days - 1)) * dataWidth;
        const y = padding + (height - 2 * padding) - ((point.value / maxValue) * (height - 2 * padding));
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
    
    // Draw actual line (only up to day 12)
    ctx.strokeStyle = '#2e844a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    const currentDay = 12;
    actualData.slice(0, currentDay).forEach((point, index) => {
        const x = padding + (index / (days - 1)) * dataWidth;
        const y = padding + (height - 2 * padding) - ((point.value / maxValue) * (height - 2 * padding));
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
    
    // Draw points on actual line
    ctx.fillStyle = '#2e844a';
    actualData.slice(0, currentDay).forEach((point, index) => {
        const x = padding + (index / (days - 1)) * dataWidth;
        const y = padding + (height - 2 * padding) - ((point.value / maxValue) * (height - 2 * padding));
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
    
    // Draw current day indicator (Day 12)
    const currentX = padding + ((currentDay - 1) / (days - 1)) * dataWidth;
    ctx.strokeStyle = '#c23934';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(currentX, padding);
    ctx.lineTo(currentX, height - padding);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Add current day label
    ctx.fillStyle = '#c23934';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Today', currentX, padding - 10);
}

// Start real-time telemetry updates
function startTelemetryUpdates() {
    // Simulate new telemetry events every 10 seconds
    setInterval(() => {
        addTelemetryEvent();
    }, 10000);
}

// Add new telemetry event
function addTelemetryEvent() {
    const feed = document.getElementById('telemetryFeed');
    if (!feed) return;
    
    const events = [
        {
            icon: 'success',
            message: '<strong>Gmail (192.168.1.101):</strong> Acceptance improved to 98.2% (+0.3%). No throttling. Retry rate: 2% (normal).'
        },
        {
            icon: 'success',
            message: '<strong>Yahoo (192.168.1.102):</strong> Acceptance improved to 96.8% (+0.5%). No throttling. Retry rate: 3% (normal).'
        },
        {
            icon: 'warning',
            message: '<strong>Outlook (192.168.1.103):</strong> Throttling detected. Soft bounce rate increased 1.2%. Retry requests: 18% (elevated). Volume reduced by 15%.'
        },
        {
            icon: 'warning',
            message: '<strong>Shared Pool (Customer C):</strong> High bounce rate (5.8%) and spam complaints (1.2%) detected. May impact pool reputation.'
        },
        {
            icon: 'warning',
            message: '<strong>Promotional Blast Campaign:</strong> Outlook throttling detected. Retry requests increased to 15%. Campaign volume adjusted.'
        },
        {
            icon: 'success',
            message: '<strong>Welcome Series Campaign:</strong> All ISPs showing normal acceptance. Retry rates within normal range (1-3%).'
        }
    ];
    
    const event = events[Math.floor(Math.random() * events.length)];
    const time = new Date().toLocaleTimeString();
    
    const item = document.createElement('div');
    item.className = 'telemetry-item';
    item.innerHTML = `
        <div class="telemetry-time">${time}</div>
        <div class="telemetry-content">
            <span class="telemetry-icon ${event.icon}">${event.icon === 'success' ? '✓' : '⚠'}</span>
            <span>${event.message}</span>
        </div>
    `;
    
    feed.insertBefore(item, feed.firstChild);
    
    // Keep only last 10 items
    while (feed.children.length > 10) {
        feed.removeChild(feed.lastChild);
    }
}

// Show specific step
function showStep(stepNumber) {
    // Hide all step contents
    document.querySelectorAll('.step-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected step
    const stepContent = document.getElementById('step' + stepNumber);
    if (stepContent) {
        stepContent.classList.add('active');
    }
    
    // Update step indicators
    document.querySelectorAll('.steel-thread-step').forEach((step, index) => {
        const stepNum = index + 1;
        const indicator = step.querySelector('.step-indicator');
        const connector = step.nextElementSibling;
        
        if (stepNum < stepNumber) {
            step.classList.add('completed');
            step.classList.remove('active');
            if (indicator) {
                indicator.classList.add('completed');
                indicator.classList.remove('active');
            }
            if (connector && connector.classList.contains('steel-thread-connector')) {
                connector.classList.add('completed');
            }
        } else if (stepNum === stepNumber) {
            step.classList.add('active');
            step.classList.remove('completed');
            if (indicator) {
                indicator.classList.add('active');
                indicator.classList.remove('completed');
            }
            if (connector && connector.classList.contains('steel-thread-connector')) {
                connector.classList.add('active');
                connector.classList.remove('completed');
            }
        } else {
            step.classList.remove('active', 'completed');
            if (indicator) {
                indicator.classList.remove('active', 'completed');
            }
            if (connector && connector.classList.contains('steel-thread-connector')) {
                connector.classList.remove('active', 'completed');
            }
        }
    });
    
    currentStep = stepNumber;
    
    // Reinitialize chart if step 2 is shown
    if (stepNumber === 2) {
        setTimeout(() => {
            initializeRoadmapChart();
            initializeISPFeedbackTimeline();
        }, 100);
        // Show goal configuration form
        const goalForm = document.getElementById('goalConfigForm');
        if (goalForm) {
            goalForm.style.display = 'block';
        }
    } else {
        // Hide goal configuration form for other steps
        const goalForm = document.getElementById('goalConfigForm');
        if (goalForm) {
            goalForm.style.display = 'none';
        }
    }
    
    // Reinitialize speedometer if step 1 is shown
    if (stepNumber === 1) {
        setTimeout(() => {
            initializeSpeedometer();
        }, 100);
    }
    
    // Initialize Step 5 components
    if (stepNumber === 5) {
        setTimeout(() => {
            initializeAgentDialog();
            initializeActionHistory();
            loadRecommendations();
        }, 100);
    }
}

// Apply nudge recommendation
function applyNudgeRecommendation() {
    alert('Recommendation applied! Account volume will be reduced to 60,000 emails (60% of target) for the next 24 hours. Campaign volumes will be adjusted according to health scores.');
    // In a real implementation, this would trigger the agent action
    // Hide override warning if visible
    document.getElementById('overrideWarning').style.display = 'none';
}

// Show override warning
function showOverrideWarning() {
    const warningDiv = document.getElementById('overrideWarning');
    warningDiv.style.display = 'block';
    warningDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Confirm override
function confirmOverride() {
    // Log override action
    logOverrideAction();
    
    // Hide override warning
    document.getElementById('overrideWarning').style.display = 'none';
    
    // Show persistent warning
    const persistentWarning = document.getElementById('persistentWarning');
    persistentWarning.style.display = 'block';
    
    alert('Override confirmed. This action has been logged. Please monitor ISP feedback closely.');
}

// Cancel override
function cancelOverride() {
    document.getElementById('overrideWarning').style.display = 'none';
    applyNudgeRecommendation();
}

// Log override action
function logOverrideAction() {
    const overrideLog = {
        timestamp: new Date().toISOString(),
        action: 'override_recommendation',
        originalRecommendation: {
            accountLevel: 'Reduce to 60,000 emails',
            campaignLevel: {
                'Promotional Blast': 'Reduce to 18,000',
                'Flash Sale': 'Reduce to 15,000'
            }
        },
        userAction: 'confirmed_override',
        warningAcknowledged: true
    };
    
    // In a real implementation, this would be sent to a logging service
    console.log('Override Action Logged:', overrideLog);
    
    // Store in session storage for persistence
    const existingLogs = JSON.parse(sessionStorage.getItem('overrideLogs') || '[]');
    existingLogs.push(overrideLog);
    sessionStorage.setItem('overrideLogs', JSON.stringify(existingLogs));
}

// Save goal configuration
function saveGoalConfiguration(event) {
    event.preventDefault();
    
    const totalSends = document.getElementById('totalSendsGoal').value;
    const sendPurpose = document.getElementById('sendPurpose').value;
    const volumeTarget = document.getElementById('volumeTarget').value;
    const spikeProfile = document.getElementById('spikeProfile').value;
    
    const notifyBounces = document.getElementById('notifyBounces').checked;
    const notifyThrottles = document.getElementById('notifyThrottles').checked;
    const notifyCriticalBlocks = document.getElementById('notifyCriticalBlocks').checked;
    
    const notificationBuckets = [];
    if (notifyBounces) notificationBuckets.push('Bounces');
    if (notifyThrottles) notificationBuckets.push('Throttles');
    if (notifyCriticalBlocks) notificationBuckets.push('Critical Blocks');
    
    // Update intent summary
    updateIntentSummary(totalSends, sendPurpose, volumeTarget, notificationBuckets, spikeProfile);
    
    // In a real implementation, this would save to backend
    console.log('Goal Configuration Saved:', {
        totalSends,
        sendPurpose,
        volumeTarget,
        spikeProfile,
        notificationBuckets
    });
    
    alert('Goal configuration saved successfully! The warming roadmap will be recalculated based on your inputs.');
}

// Update intent summary
function updateIntentSummary(totalSends, sendPurpose, volumeTarget, notificationBuckets, spikeProfile) {
    const intentSummary = document.getElementById('intentSummary');
    if (!intentSummary) return;
    
    const sendPurposeText = sendPurpose === 'promotional' ? 'Promotional' : 
                           sendPurpose === 'transactional' ? 'Transactional' : 
                           'Mixed (Promotional + Transactional)';
    
    const bucketsText = notificationBuckets.length > 0 ? notificationBuckets.join(', ') : 'None';
    
    let spikeText = '';
    if (spikeProfile && spikeProfile.trim()) {
        spikeText = `<p class="intent-text">You have identified the following high-volume events: <strong>${spikeProfile}</strong></p>`;
    }
    
    intentSummary.innerHTML = `
        <p class="intent-text">
            You are planning to send <strong>${parseInt(totalSends).toLocaleString()} emails</strong> over the warming period with a <strong>${sendPurposeText}</strong> send purpose. 
            Your peak volume target over the next 90 days is <strong>${parseInt(volumeTarget).toLocaleString()} emails</strong>. 
            You will receive proactive nudges for <strong>${bucketsText}</strong>.
        </p>
        ${spikeText}
        <p class="intent-text">
            Based on your intent, the system will calculate a personalized warming roadmap that balances your need for speed with ISP trust physics, 
            ensuring safe reputation building while meeting your volume targets.
        </p>
    `;
}

// Reset goal form
function resetGoalForm() {
    document.getElementById('totalSendsGoal').value = 1000000;
    document.getElementById('sendPurpose').value = 'mixed';
    document.getElementById('volumeTarget').value = 3000000;
    document.getElementById('spikeProfile').value = '';
    document.getElementById('notifyBounces').checked = true;
    document.getElementById('notifyThrottles').checked = true;
    document.getElementById('notifyCriticalBlocks').checked = true;
    
    updateIntentSummary(1000000, 'mixed', 3000000, ['Bounces', 'Throttles', 'Critical Blocks'], '');
}

// Initialize intent summary on load
document.addEventListener('DOMContentLoaded', () => {
    // Update intent summary with default values
    setTimeout(() => {
        updateIntentSummary(1000000, 'mixed', 3000000, ['Bounces', 'Throttles', 'Critical Blocks'], '');
    }, 100);
});

// Step 5: Agentic Intervention Functions

// Action history data
let actionHistory = [
    {
        id: 1,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        action: 'Reduced Volume for Outlook Campaigns',
        description: 'Applied volume reduction of 15% for all campaigns targeting Outlook domains based on ISP throttling signals.',
        scoreChange: { before: 94.5, after: 95.2, delta: 0.7 },
        type: 'success'
    },
    {
        id: 2,
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        action: 'List Hygiene Cleanup',
        description: 'Removed 2,500 invalid email addresses from promotional campaign lists based on bounce rate analysis.',
        scoreChange: { before: 93.8, after: 94.5, delta: 0.7 },
        type: 'success'
    },
    {
        id: 3,
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
        action: 'Domain Authentication Enhancement',
        description: 'Updated SPF and DKIM records to improve domain reputation with Gmail and Yahoo.',
        scoreChange: { before: 92.5, after: 93.8, delta: 1.3 },
        type: 'success'
    },
    {
        id: 4,
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
        action: 'Campaign Segmentation',
        description: 'Segmented high-engagement subscribers into separate campaigns to improve overall deliverability.',
        scoreChange: { before: 91.2, after: 92.5, delta: 1.3 },
        type: 'success'
    }
];

// Recommendations data
let recommendations = [
    {
        id: 1,
        title: 'Reduce Volume for High-Bounce Campaigns',
        description: 'Campaign "Flash Sale" shows 6.3% bounce rate. Recommend reducing volume by 20% for next 24 hours to allow ISP reputation recovery.',
        priority: 'high',
        impact: 'Expected to improve bounce rate by 1.5-2% and overall acceptance by 0.8-1.2%',
        category: 'IP Warming'
    },
    {
        id: 2,
        title: 'Implement Domain Warm-up Protocol',
        description: 'Domain "yourdomain.com" is new to Gmail. Recommend gradual volume increase over 7 days starting at 5,000 emails/day.',
        priority: 'high',
        impact: 'Will establish domain reputation and improve long-term deliverability by 3-5%',
        category: 'Domain Warming'
    },
    {
        id: 3,
        title: 'Enhance List Hygiene',
        description: 'Remove inactive subscribers (no engagement in 90+ days) from promotional campaigns. Approximately 15,000 addresses identified.',
        priority: 'medium',
        impact: 'Expected to reduce complaint rate by 0.3-0.5% and improve engagement scores',
        category: 'IP Warming'
    },
    {
        id: 4,
        title: 'Optimize Send Times',
        description: 'Current send times overlap with peak ISP processing. Recommend shifting 30% of volume to off-peak hours (2-6 AM local time).',
        priority: 'medium',
        impact: 'May reduce throttling incidents by 20-30% and improve acceptance rates',
        category: 'IP Warming'
    },
    {
        id: 5,
        title: 'Implement Engagement-Based Segmentation',
        description: 'Segment campaigns by subscriber engagement levels. Send high-value content to engaged users first, then scale to others.',
        priority: 'low',
        impact: 'Will improve engagement metrics and signal positive reputation to ISPs',
        category: 'Domain Warming'
    }
];

// Initialize agent dialog
function initializeAgentDialog() {
    const dialogContainer = document.getElementById('agentDialog');
    if (!dialogContainer) return;
    
    // Clear existing messages
    dialogContainer.innerHTML = '';
    
    // Add initial agent message
    addDialogMessage('agent', 'Hello! I\'m your Agentic Intervention Assistant. I\'ve analyzed your IP and domain warming progress and have several recommendations to help improve your deliverability scores. Would you like me to share them?');
    
    // Add welcome message after a short delay
    setTimeout(() => {
        addDialogMessage('agent', 'I\'ve identified 5 key recommendations based on your current performance metrics. These actions can help improve your acceptance rates and accelerate your warming timeline.');
    }, 1500);
}

// Add message to dialog
function addDialogMessage(sender, text) {
    const dialogContainer = document.getElementById('agentDialog');
    if (!dialogContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `dialog-message ${sender}`;
    
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    let avatarIcon = '';
    if (sender === 'agent') {
        avatarIcon = '<svg class="slds-icon slds-icon_small" aria-hidden="true"><use xlink:href="#icon-standard-bot"></use></svg>';
    } else {
        avatarIcon = '<svg class="slds-icon slds-icon_small" aria-hidden="true"><use xlink:href="#icon-standard-user"></use></svg>';
    }
    
    messageDiv.innerHTML = `
        <div class="message-avatar ${sender}">
            ${avatarIcon}
        </div>
        <div class="message-content ${sender}">
            <p class="message-text">${text}</p>
            <div class="message-timestamp">${timestamp}</div>
        </div>
    `;
    
    dialogContainer.appendChild(messageDiv);
    dialogContainer.scrollTop = dialogContainer.scrollHeight;
}

// Load recommendations
function loadRecommendations() {
    const recommendationsList = document.getElementById('recommendationsList');
    if (!recommendationsList) return;
    
    recommendationsList.innerHTML = '';
    
    recommendations.forEach(rec => {
        const recCard = document.createElement('div');
        recCard.className = `recommendation-card priority-${rec.priority}`;
        recCard.onclick = () => selectRecommendation(rec.id);
        
        recCard.innerHTML = `
            <div class="recommendation-header">
                <div class="recommendation-title">${rec.title}</div>
                <span class="recommendation-priority ${rec.priority}">${rec.priority.toUpperCase()}</span>
            </div>
            <div class="recommendation-description">${rec.description}</div>
            <div class="recommendation-impact">Impact: ${rec.impact}</div>
            <div class="recommendation-actions">
                <button class="slds-button slds-button_brand slds-button_small" onclick="event.stopPropagation(); executeRecommendation(${rec.id})">
                    Execute
                </button>
                <button class="slds-button slds-button_neutral slds-button_small" onclick="event.stopPropagation(); viewRecommendationDetails(${rec.id})">
                    Details
                </button>
            </div>
        `;
        
        recommendationsList.appendChild(recCard);
    });
}

// Select recommendation
function selectRecommendation(recId) {
    const rec = recommendations.find(r => r.id === recId);
    if (!rec) return;
    
    addDialogMessage('human', `I'd like to know more about: ${rec.title}`);
    
    setTimeout(() => {
        addDialogMessage('agent', `${rec.description}\n\nImpact: ${rec.impact}\n\nWould you like me to execute this recommendation?`);
    }, 1000);
}

// Execute recommendation
function executeRecommendation(recId) {
    const rec = recommendations.find(r => r.id === recId);
    if (!rec) return;
    
    // Add human message
    addDialogMessage('human', `Please execute: ${rec.title}`);
    
    // Simulate agent execution
    setTimeout(() => {
        addDialogMessage('agent', `Executing: ${rec.title}...`);
    }, 500);
    
    setTimeout(() => {
        // Calculate score change (simulated)
        const scoreChange = Math.random() * 2 + 0.5; // 0.5 to 2.5
        const currentScore = actionHistory.length > 0 ? actionHistory[0].scoreChange.after : 96.2;
        const newScore = Math.min(100, currentScore + scoreChange);
        
        // Add to action history
        const newAction = {
            id: actionHistory.length + 1,
            timestamp: new Date(),
            action: rec.title,
            description: rec.description,
            scoreChange: {
                before: currentScore,
                after: newScore,
                delta: scoreChange
            },
            type: scoreChange > 0 ? 'success' : 'warning'
        };
        
        actionHistory.unshift(newAction);
        updateActionHistory();
        
        addDialogMessage('agent', `✅ Action executed successfully! Your deliverability score has improved from ${currentScore.toFixed(1)}% to ${newScore.toFixed(1)}% (+${scoreChange.toFixed(1)}%). The changes will take effect in the next campaign cycle.`);
    }, 2000);
    
    // Remove recommendation from list
    recommendations = recommendations.filter(r => r.id !== recId);
    loadRecommendations();
}

// View recommendation details
function viewRecommendationDetails(recId) {
    const rec = recommendations.find(r => r.id === recId);
    if (!rec) return;
    
    alert(`Recommendation Details:\n\n${rec.title}\n\n${rec.description}\n\nPriority: ${rec.priority.toUpperCase()}\nCategory: ${rec.category}\n\nImpact: ${rec.impact}`);
}

// Initialize action history
function initializeActionHistory() {
    updateActionHistory();
}

// Update action history display
function updateActionHistory() {
    const timeline = document.getElementById('actionTimeline');
    if (!timeline) return;
    
    timeline.innerHTML = '';
    
    actionHistory.forEach(action => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${action.type}`;
        
        const timestamp = action.timestamp.toLocaleString([], { 
            month: 'short', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        const scoreDelta = action.scoreChange.delta;
        const scoreClass = scoreDelta > 0 ? 'positive' : scoreDelta < 0 ? 'negative' : 'neutral';
        const arrowClass = scoreDelta > 0 ? 'up' : scoreDelta < 0 ? 'down' : 'neutral';
        const arrowSymbol = scoreDelta > 0 ? '↑' : scoreDelta < 0 ? '↓' : '→';
        
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-header">
                    <div class="timeline-action">${action.action}</div>
                    <div class="timeline-timestamp">${timestamp}</div>
                </div>
                <div class="timeline-description">${action.description}</div>
                <div class="timeline-score-change">
                    <span class="score-change-label">Score Change:</span>
                    <span class="score-change-arrow ${arrowClass}">${arrowSymbol}</span>
                    <span class="score-change-value ${scoreClass}">
                        ${action.scoreChange.before.toFixed(1)}% → ${action.scoreChange.after.toFixed(1)}% 
                        (${scoreDelta > 0 ? '+' : ''}${scoreDelta.toFixed(1)}%)
                    </span>
                </div>
            </div>
        `;
        
        timeline.appendChild(timelineItem);
    });
}

// Send human response
function sendHumanResponse() {
    const input = document.getElementById('humanResponse');
    if (!input || !input.value.trim()) return;
    
    const text = input.value.trim();
    addDialogMessage('human', text);
    
    input.value = '';
    
    // Simulate agent response
    setTimeout(() => {
        const responses = [
            'I understand. Let me analyze that and provide you with an updated recommendation.',
            'Thank you for the feedback. I\'ll adjust my recommendations accordingly.',
            'I\'ve noted your preference. Would you like me to prioritize a specific area?',
            'Understood. I can help you with that. Let me check the current status and provide options.'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addDialogMessage('agent', randomResponse);
    }, 1000);
}

// Request more recommendations
function requestMoreRecommendations() {
    addDialogMessage('human', 'Can you provide more recommendations?');
    
    setTimeout(() => {
        addDialogMessage('agent', 'I\'ve analyzed additional areas for improvement. Here are 3 more recommendations:');
        
        // Add more recommendations
        const additionalRecs = [
            {
                id: recommendations.length + 1,
                title: 'Implement SPF Alignment',
                description: 'Ensure SPF alignment is properly configured for all sending domains to improve authentication scores.',
                priority: 'medium',
                impact: 'Expected to improve authentication rates by 2-3%',
                category: 'Domain Warming'
            },
            {
                id: recommendations.length + 2,
                title: 'Optimize Content for Engagement',
                description: 'A/B test subject lines and content to improve open rates. Higher engagement signals better reputation to ISPs.',
                priority: 'low',
                impact: 'May improve engagement scores by 5-8% over time',
                category: 'Domain Warming'
            },
            {
                id: recommendations.length + 3,
                title: 'Monitor Competitor Domain Reputation',
                description: 'Track reputation of similar domains in your industry to benchmark performance and identify improvement opportunities.',
                priority: 'low',
                impact: 'Provides insights for strategic planning',
                category: 'IP Warming'
            }
        ];
        
        recommendations.push(...additionalRecs);
        loadRecommendations();
    }, 1500);
}

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        initializeRoadmapChart();
    }, 250);
});
