const welcomeScreen = document.getElementById('welcomeScreen');
const appContent = document.getElementById('appContent');
const topicInput = document.getElementById('topicInput');
const topicTitle = document.getElementById('topicTitle');
const itemInput = document.getElementById('itemInput');
const prosList = document.getElementById('prosList');
const consList = document.getElementById('consList');
const prosCount = document.getElementById('prosCount');
const consCount = document.getElementById('consCount');
const prosScore = document.getElementById('prosScore');
const consScore = document.getElementById('consScore');
const verdict = document.getElementById('verdict');
function initApp() {
  const savedTopic = localStorage.getItem('decisionTopic');
  if (savedTopic) {
    welcomeScreen.style.display = 'none';
    appContent.style.display = 'block';
    topicTitle.textContent = savedTopic;
    loadSavedItems();
    updateScore();
  }
  itemInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      addItem('pros');
    }
  });
}
function submitTopic() {
  const topic = topicInput.value.trim();
  
  if (topic === '') {
    showAlert('Please enter a topic before proceeding');
    return;
  }
  
  localStorage.setItem('decisionTopic', topic);
  welcomeScreen.style.display = 'none';
  appContent.style.display = 'block';
  topicTitle.textContent = topic;
  clearLists();
  updateScore();
}
function addItem(type) {
  const text = itemInput.value.trim();
  
  if (text === '') {
    showAlert('Please enter a point before adding');
    return;
  }
  
  renderItem(text, type);
  saveItem(text, type);
  itemInput.value = '';
  itemInput.focus();
  updateScore();
}
function renderItem(text, type) {
  const list = type === 'pros' ? prosList : consList;
  
  const li = document.createElement('li');
  li.innerHTML = `
    <span>${text}</span>
    <button class="delete-btn" onclick="deleteItem(this, '${type}')">
      <i class="fas fa-trash"></i>
    </button>
  `;
  
  list.appendChild(li);
  li.style.opacity = '0';
  setTimeout(() => {
    li.style.transition = 'opacity 0.3s ease';
    li.style.opacity = '1';
  }, 10);
}
function deleteItem(button, type) {
  const li = button.parentElement;
  const text = li.querySelector('span').textContent;
  li.style.opacity = '0';
  li.style.transition = 'opacity 0.3s ease';
  
  setTimeout(() => {
    li.remove();
    removeItemFromStorage(text, type);
    updateScore();
  }, 300);
}
function updateScore() {
  const prosItems = prosList.children.length;
  const consItems = consList.children.length;
  
  prosCount.textContent = prosItems;
  consCount.textContent = consItems;
  
  prosScore.textContent = prosItems;
  consScore.textContent = consItems;
  let resultText = "Let's Decide!";
  let verdictClass = 'neutral';
  
  if (prosItems > consItems) {
    resultText = "Pros Win!";
    verdictClass = 'pros-win';
  } else if (consItems > prosItems) {
    resultText = "Cons Win!";
    verdictClass = 'cons-win';
  } else if (prosItems === consItems && prosItems > 0) {
    resultText = "It's a Tie!";
    verdictClass = 'tie';
  }
  
  verdict.textContent = resultText;
  verdict.className = `verdict ${verdictClass}`;
}

function saveItem(text, type) {
  const items = JSON.parse(localStorage.getItem(`${type}Items`) || '[]');
  items.push(text);
  localStorage.setItem(`${type}Items`, JSON.stringify(items));
}

function removeItemFromStorage(text, type) {
  const items = JSON.parse(localStorage.getItem(`${type}Items`) || '[]');
  const index = items.indexOf(text);
  
  if (index > -1) {
    items.splice(index, 1);
    localStorage.setItem(`${type}Items`, JSON.stringify(items));
  }
}

function loadSavedItems() {
  const prosItems = JSON.parse(localStorage.getItem('prosItems') || '[]');
  prosItems.forEach(item => renderItem(item, 'pros'));
  
  const consItems = JSON.parse(localStorage.getItem('consItems') || '[]');
  consItems.forEach(item => renderItem(item, 'cons'));
}

function clearLists() {
  prosList.innerHTML = '';
  consList.innerHTML = '';
  localStorage.removeItem('prosItems');
  localStorage.removeItem('consItems');
}

function resetApp() {
  localStorage.removeItem('decisionTopic');
  clearLists();
  appContent.style.display = 'none';
  welcomeScreen.style.display = 'flex';
  topicInput.value = '';
  topicInput.focus();
}

function showAlert(message) {
  let alert = document.querySelector('.alert-message');
  
  if (!alert) {
    alert = document.createElement('div');
    alert.className = 'alert-message';
    document.body.appendChild(alert);
  }
  
  alert.textContent = message;
  alert.style.display = 'block';
  
  setTimeout(() => {
    alert.style.opacity = '0';
    alert.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
      alert.style.display = 'none';
      alert.style.opacity = '1';
    }, 500);
  }, 3000);
}

const alertStyles = document.createElement('style');
alertStyles.textContent = `
  .alert-message {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: #ef4444;
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    display: none;
  }
  
  .pros-win {
    color: #10b981;
    background: rgba(16, 185, 129, 0.15);
  }
  
  .cons-win {
    color: #ef4444;
    background: rgba(239, 68, 68, 0.15);
  }
  
  .tie {
    color: #f59e0b;
    background: rgba(245, 158, 11, 0.15);
  }
  
  .neutral {
    color: #64748b;
    background: #f8fafc;
  }
`;

document.head.appendChild(alertStyles);

document.addEventListener('DOMContentLoaded', initApp);