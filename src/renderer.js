// Import LESS (webpack will compile it)
import './styles/less/main.less';

// Frontend code (runs in renderer process)
let apiReady = false;

// Initialize on page load
async function initializeApp() {
  try {
    const isInitialized = await window.electronAPI.checkApiStatus();

    if (isInitialized) {
      apiReady = true;
      promptInput.disabled = false;
      sendButton.disabled = false;
      showStatus('✓ API ready! Start chatting.', 'success');
      clearMessages();
      promptInput.focus();
    } else {
      apiReady = false;
      promptInput.disabled = true;
      sendButton.disabled = true;
      showStatus('❌ API Key Error: Check your .env file', 'error');
    }
  } catch (error) {
    apiReady = false;
    promptInput.disabled = true;
    sendButton.disabled = true;
    showStatus('❌ Error: ' + error.message, 'error');
  }
}

// DOM elements
const messagesDiv = document.getElementById('messages');
const promptInput = document.getElementById('promptInput');
const sendButton = document.getElementById('sendButton');
const statusDiv = document.getElementById('status');

// Call initialization when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

// Send prompt function
async function sendPrompt() {
  const prompt = promptInput.value.trim();

  if (!prompt) return;
  if (!apiReady) {
    showStatus('API not initialized', 'error');
    return;
  }

  // Add user message
  addMessage(prompt, 'user');
  promptInput.value = '';
  sendButton.disabled = true;
  promptInput.disabled = true;

  // Show loading indicator
  const loadingId = showLoading();

  try {
    const result = await window.electronAPI.sendPrompt(prompt);

    removeLoading(loadingId);

    if (result.success) {
      addMessage(result.response, 'assistant');
    } else {
      addMessage('Error: ' + result.error, 'error');
    }
  } catch (error) {
    removeLoading(loadingId);
    addMessage('Error: ' + error.message, 'error');
  }

  sendButton.disabled = false;
  promptInput.disabled = false;
  promptInput.focus();
}

// Add message to chat
function addMessage(text, role) {
  if (messagesDiv.querySelector('.empty-state')) {
    messagesDiv.innerHTML = '';
  }

  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${role}`;

  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = text;

  messageDiv.appendChild(contentDiv);
  messagesDiv.appendChild(messageDiv);

  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Show loading indicator
function showLoading() {
  const id = Date.now();
  const loadingDiv = document.createElement('div');
  loadingDiv.id = `loading-${id}`;
  loadingDiv.className = 'loading';
  loadingDiv.innerHTML = `
    <span>Gemini is thinking</span>
    <div class="loading-dots">
      <div class="dot"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
  `;
  messagesDiv.appendChild(loadingDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
  return id;
}

// Remove loading indicator
function removeLoading(id) {
  const element = document.getElementById(`loading-${id}`);
  if (element) {
    element.remove();
  }
}

// Clear messages and show empty state
function clearMessages() {
  messagesDiv.innerHTML = `
    <div class="empty-state">
      <svg fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
      </svg>
      <p>Start a new conversation with Gemini</p>
    </div>
  `;
}

// Show status message
function showStatus(message, type) {
  statusDiv.textContent = message;
  statusDiv.className = `status visible ${type}`;

  if (type === 'success') {
    setTimeout(() => {
      statusDiv.classList.remove('visible');
    }, 3000);
  }
}

// Add click event listener to send button
sendButton.addEventListener('click', sendPrompt);

// Allow Enter to send (Shift+Enter for new line)
promptInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendPrompt();
  }
});
