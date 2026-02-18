document.addEventListener('DOMContentLoaded', () => {
    // Inject Chatbot HTML
    const chatbotHTML = `
        <div class="chat-widget">
            <button class="chat-toggle" id="chatToggle">
                <i class="fa-solid fa-robot"></i>
            </button>
            <div class="chat-window" id="chatWindow">
                <div class="chat-header">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i class="fa-solid fa-heart-pulse highlight"></i>
                        <span style="font-weight: bold;">MediBot Assistant</span>
                    </div>
                    <i class="fa-solid fa-xmark" id="chatClose" style="cursor: pointer;"></i>
                </div>
                <div class="chat-body" id="chatBody">
                    <div class="message msg-bot">
                        Hello! I am your AI Medical Finance Assistant. How can I help you today?
                    </div>
                    <!-- Messages will appear here -->
                </div>
                <div class="chat-input-area">
                    <input type="text" class="chat-input" id="chatInput" placeholder="Ask about loans, funds...">
                    <button class="chat-send" id="chatSend"><i class="fa-solid fa-paper-plane"></i></button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    // Elements
    const toggle = document.getElementById('chatToggle');
    const window = document.getElementById('chatWindow');
    const close = document.getElementById('chatClose');
    const input = document.getElementById('chatInput');
    const send = document.getElementById('chatSend');
    const body = document.getElementById('chatBody');

    // Toggle Chat
    function toggleChat() {
        window.classList.toggle('active');
        if (window.classList.contains('active')) {
            input.focus();
        }
    }

    toggle.addEventListener('click', toggleChat);
    close.addEventListener('click', toggleChat);

    // Send Message Logic
    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        // Add User Message
        addMessage(text, 'user');
        input.value = '';

        // Simulate AI Thinking
        showTyping();

        // Process Response
        setTimeout(() => {
            removeTyping();
            const response = getBotResponse(text);
            addMessage(response, 'bot');
        }, 1500);
    }

    send.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message msg-${sender}`;
        div.innerText = text;
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
    }

    function showTyping() {
        const div = document.createElement('div');
        div.className = 'message msg-bot typing-indicator';
        div.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        div.id = 'typingIndicator';
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
    }

    function removeTyping() {
        const el = document.getElementById('typingIndicator');
        if (el) el.remove();
    }

    // Simple Intent Matching
    function getBotResponse(input) {
        const lower = input.toLowerCase();

        if (lower.includes('hello') || lower.includes('hi')) {
            return "Hi there! I can help you with Emergency Funds, Hospital Loans, or finding a hospital.";
        }
        if (lower.includes('loan') || lower.includes('emi')) {
            return "You can apply for a medical loan on our 'Hospital Loan' page. We offer low-interest EMIs.";
        }
        if (lower.includes('fund') || lower.includes('money') || lower.includes('emergency')) {
            return "If you need immediate funds, please visit the 'Emergency Fund' section. We process requests in under 10 minutes.";
        }
        if (lower.includes('hospital') || lower.includes('doctor')) {
            return "You can search for verified hospitals in your city on the 'Hospitals' page.";
        }
        if (lower.includes('budget') || lower.includes('plan')) {
            return "Our AI Budget Planner can help you allocate funds for medical emergencies based on your income.";
        }
        return "I'm still learning. Please try asking about 'Loans', 'Emergency Funds', or 'Hospitals'.";
    }
});
