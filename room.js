// 1. 取得 DOM 元素
const roomList = document.getElementById('roomList');
const roomTitle = document.getElementById('roomTitle');
const messageContainer = document.getElementById('messageContainer');
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');

// 2. 各房間的初始訊息紀錄（未來可替換為後端 API 載入）
let currentRoom = 'general';
const roomMessages = {
  general: [
    { sender: 'Alex', text: '嗨！CSS 已經獨立拆分出去了嗎？', type: 'other', time: '12:30' },
    { sender: '我', text: '拆好了，現在也加上 JavaScript 可以直接發訊息了。', type: 'me', time: '12:31' }
  ],
  tech: [
    { sender: '系統通知', text: '歡迎來到 # 技術交流 頻道。', type: 'other', time: '10:00' }
  ],
  random: [
    { sender: 'Sam', text: '今天午餐要吃什麼？', type: 'other', time: '11:45' }
  ]
};

// 3. 取得目前時間（HH:MM 格式）
function getCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

// 4. 建立並插入單則訊息氣泡
function createMessageElement(msg) {
  const wrapper = document.createElement('div');
  wrapper.className = `message-wrapper ${msg.type}`;

  const meta = document.createElement('div');
  meta.className = 'msg-meta';
  meta.textContent = `${msg.sender} · ${msg.time}`;

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  // 使用 textContent 而非 innerHTML，避免使用者輸入 HTML 標籤造成 XSS 漏洞
  bubble.textContent = msg.text;

  wrapper.appendChild(meta);
  wrapper.appendChild(bubble);
  return wrapper;
}

// 5. 渲染指定房間的所有訊息並捲動至最底部
function renderRoomMessages(roomId) {
  messageContainer.innerHTML = '';
  const messages = roomMessages[roomId] || [];

  messages.forEach((msg) => {
    messageContainer.appendChild(createMessageElement(msg));
  });

  scrollToBottom();
}

function scrollToBottom() {
  messageContainer.scrollTop = messageContainer.scrollHeight;
}

// 6. 監聽左側頻道切換
roomList.addEventListener('click', (event) => {
  const clickedItem = event.target.closest('.room-item');
  if (!clickedItem) return;

  // 更新選取狀態樣式
  document.querySelectorAll('.room-item').forEach((item) => {
    item.classList.remove('active');
  });
  clickedItem.classList.add('active');

  // 切換房間資料與標題
  currentRoom = clickedItem.dataset.room;
  roomTitle.textContent = clickedItem.textContent;
  renderRoomMessages(currentRoom);
});

// 7. 監聽訊息送出表單
chatForm.addEventListener('submit', (event) => {
  event.preventDefault(); // 阻止表單預設重新整理網頁的行為

  const text = messageInput.value.trim();
  if (!text) return;

  const newMessage = {
    sender: '我',
    text: text,
    type: 'me',
    time: getCurrentTime()
  };

  // 存入目前房間紀錄並更新畫面
  roomMessages[currentRoom].push(newMessage);
  messageContainer.appendChild(createMessageElement(newMessage));
  scrollToBottom();

  // 清空輸入框並保持焦點
  messageInput.value = '';
  messageInput.focus();

  // 【預留後端串接點】若未來接入 WebSocket，可在此發送資料：
  // socket.send(JSON.stringify({ room: currentRoom, text: text }));
});

// 初始化載入預設房間訊息
renderRoomMessages(currentRoom);