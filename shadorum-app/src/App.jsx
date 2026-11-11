import { useState } from 'react'
import './App.css'

const initialRooms = [
  { id: 'studio', name: '週五靈感交換所', topic: '把腦袋裡的小事，變成值得分享的大事。', category: '設計研究', time: '10:42', preview: 'Mina：這個方向好像很可以！', unread: 2, color: 'mint', members: ['林予安', 'Mina Chen', '陳柏宇', '小葵', 'Ethan'] },
  { id: 'weekend', name: '週末去哪裡', topic: '不宅在家計畫，持續招募中。', category: '生活靈感', time: '09:18', preview: '柏宇傳送了一張照片', unread: 0, color: 'coral', members: ['林予安', '陳柏宇', '小葵', '阿哲'] },
  { id: 'bookclub', name: '下班讀一點', topic: '一頁也算，慢慢讀就好。', category: '讀書會', time: '昨天', preview: '小葵：我把書單整理好了 📚', unread: 0, color: 'blue', members: ['林予安', '小葵', 'Mina Chen'] },
  { id: 'kitchen', name: '今晚吃什麼', topic: '交換食譜，也交換好心情。', category: '日常', time: '昨天', preview: '你：那間巷口的咖哩真的不錯', unread: 0, color: 'yellow', members: ['林予安', '阿哲', 'Ethan', 'Mina Chen'] },
  { id: 'launch', name: 'Side Project 小隊', topic: '每個點子，都值得試著開始。', category: '一起創作', time: '週二', preview: 'Ethan：首頁我先推一版上來', unread: 0, color: 'lavender', members: ['林予安', 'Mina Chen', 'Ethan'] },
]

const initialMessages = [
  { id: 1, author: 'Mina Chen', initials: 'MC', color: 'avatar-peach', time: '上午 10:12', text: '早安大家！上次聊到的城市散步企劃，我把第一版路線整理好了 ✨', attachment: '大稻埕散步地圖 · 6 個停留點' },
  { id: 2, author: '陳柏宇', initials: '柏', color: 'avatar-blue', time: '上午 10:19', text: '迪化街那段很棒！我上週剛好發現一間老屋咖啡，可以加進去嗎？' },
  { id: 3, author: '小葵', initials: '葵', color: 'avatar-yellow', time: '上午 10:23', text: '想去！而且附近有一家超好吃的杏仁茶，走累了剛好休息 ☕' },
  { id: 4, author: '林予安', initials: '予', color: 'avatar-green', time: '上午 10:31', text: '咖啡跟杏仁茶都收進口袋名單了。週六下午大家有空嗎？我來把時間整理成投票～' },
  { id: 5, author: 'Mina Chen', initials: 'MC', color: 'avatar-peach', time: '上午 10:42', text: '這個方向好像很可以！我週六可以，期待一起去挖掘巷弄裡的小驚喜。' },
]

const avatarColors = ['avatar-peach', 'avatar-blue', 'avatar-yellow', 'avatar-green', 'avatar-lilac']

function App() {
  const [rooms, setRooms] = useState(initialRooms)
  const [activeRoomId, setActiveRoomId] = useState('studio')
  const [messagesByRoom, setMessagesByRoom] = useState({ studio: initialMessages })
  const [draft, setDraft] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('全部')
  const [showCreate, setShowCreate] = useState(false)
  const [newRoomName, setNewRoomName] = useState('')
  const [mobileList, setMobileList] = useState(true)
  const activeRoom = rooms.find((room) => room.id === activeRoomId) ?? rooms[0]
  const messages = messagesByRoom[activeRoomId] ?? []
  const filteredRooms = rooms.filter((room) => {
    const matchesSearch = `${room.name} ${room.preview}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (filter === '全部' || room.unread > 0)
  })

  function selectRoom(room) {
    setActiveRoomId(room.id)
    if (!messagesByRoom[room.id]) {
      setMessagesByRoom((current) => ({ ...current, [room.id]: [{ id: Date.now(), author: room.members[1] ?? 'Mina Chen', initials: (room.members[1] ?? 'M').slice(0, 1), color: 'avatar-blue', time: '上午 09:16', text: `歡迎來到「${room.name}」！在這裡分享近況、交換想法吧。` }] }))
    }
    setRooms((current) => current.map((item) => item.id === room.id ? { ...item, unread: 0 } : item))
    setMobileList(false)
  }

  function sendMessage(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setMessagesByRoom((current) => ({ ...current, [activeRoomId]: [...(current[activeRoomId] ?? []), { id: Date.now(), author: '林予安', initials: '予', color: 'avatar-green', time: '現在', text }] }))
    setRooms((current) => current.map((room) => room.id === activeRoomId ? { ...room, preview: `你：${text}`, time: '現在' } : room))
    setDraft('')
  }

  function createRoom(event) {
    event.preventDefault()
    const name = newRoomName.trim()
    if (!name) return
    const room = { id: `room-${Date.now()}`, name, topic: '新的群組，從一段對話開始。', category: '新群組', time: '現在', preview: '群組已建立，打聲招呼吧！', unread: 0, color: avatarColors[rooms.length % avatarColors.length].replace('avatar-', '') , members: ['林予安'] }
    setRooms((current) => [room, ...current])
    setActiveRoomId(room.id)
    setMessagesByRoom((current) => ({ ...current, [room.id]: [{ id: Date.now(), author: '林予安', initials: '予', color: 'avatar-green', time: '現在', text: `歡迎來到「${name}」！` }] }))
    setNewRoomName('')
    setShowCreate(false)
    setMobileList(false)
  }

  return (
    <div className={`app-shell ${mobileList ? 'mobile-list' : ''}`}>
      <aside className="nav-rail">
        <div className="brand-mark" aria-label="共間">間</div>
        <button className="rail-button active" title="聊天" aria-label="聊天"><span>▤</span><i /></button>
        <button className="rail-button" title="探索群組" aria-label="探索群組"><span>⌕</span></button>
        <button className="rail-button" title="收藏" aria-label="收藏"><span>☆</span></button>
        <div className="rail-spacer" />
        <button className="rail-button" title="設定" aria-label="設定"><span>⚙</span></button>
        <div className="profile-avatar">予</div>
      </aside>

      <aside className="conversation-sidebar">
        <div className="sidebar-heading">
          <div><p className="eyebrow">你的空間</p><h1>訊息</h1></div>
          <button className="icon-button create-button" onClick={() => setShowCreate(true)} title="建立群組" aria-label="建立群組">＋</button>
        </div>
        <label className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜尋群組" /></label>
        <div className="filter-tabs" role="tablist" aria-label="群組篩選">
          {['全部', '未讀'].map((tab) => <button key={tab} className={filter === tab ? 'selected' : ''} onClick={() => setFilter(tab)} role="tab" aria-selected={filter === tab}>{tab}</button>)}
        </div>
        <div className="room-list">
          <p className="list-label">最近的群組 <span>{rooms.length}</span></p>
          {filteredRooms.map((room) => <button key={room.id} className={`room-item ${activeRoomId === room.id ? 'current' : ''}`} onClick={() => selectRoom(room)}>
            <span className={`room-avatar ${room.color}`}>{room.name.slice(0, 1)}</span>
            <span className="room-copy"><span className="room-topline"><strong>{room.name}</strong><time>{room.time}</time></span><span className="room-bottomline"><span>{room.preview}</span>{room.unread > 0 && <b>{room.unread}</b>}</span></span>
          </button>)}
          {filteredRooms.length === 0 && <p className="empty-search">沒有符合的群組</p>}
        </div>
        <div className="sidebar-footer"><span className="online-dot" /> 5 位朋友在線上 <button title="更多選項" aria-label="更多選項">···</button></div>
      </aside>

      <main className="chat-area">
        <header className="chat-header">
          <button className="icon-button back-button" onClick={() => setMobileList(true)} aria-label="返回群組列表">←</button>
          <span className={`room-avatar header-avatar ${activeRoom.color}`}>{activeRoom.name.slice(0, 1)}</span>
          <div className="header-title"><h2>{activeRoom.name}</h2><p><span className="online-dot" /> {activeRoom.members.length} 位成員 <span className="header-divider">·</span> {activeRoom.category}</p></div>
          <div className="header-actions"><button className="icon-button" title="搜尋對話" aria-label="搜尋對話">⌕</button><button className="icon-button" title="群組資訊" aria-label="群組資訊">ⓘ</button><button className="icon-button more-button" title="更多" aria-label="更多">···</button></div>
        </header>

        <div className="topic-banner"><span className="topic-icon">✳</span><span><b>群組小語</b><span>{activeRoom.topic}</span></span><button aria-label="編輯群組小語" title="編輯群組小語">↗</button></div>

        <section className="message-scroll" aria-label={`${activeRoom.name}聊天內容`}>
          <div className="date-divider"><span>今天，11 月 11 日</span></div>
          {messages.map((message, index) => {
            const previous = messages[index - 1]
            const grouped = previous?.author === message.author
            const own = message.author === '林予安'
            return <article className={`message ${grouped ? 'grouped' : ''} ${own ? 'own-message' : ''}`} key={message.id}>
              {!grouped && <div className={`message-avatar ${message.color}`}>{message.initials}</div>}
              {grouped && <div className="message-avatar-spacer" />}
              <div className="message-body"><div className="message-meta">{!grouped && <strong>{message.author}</strong>}<time>{message.time}</time></div><p>{message.text}</p>
                {message.attachment && <button className="attachment"><span className="attachment-icon">↗</span><span><b>{message.attachment}</b><small>連結 · maps.app.goo.gl</small></span><span className="attachment-arrow">↗</span></button>}
              </div>
            </article>
          })}
          <div className="typing-indicator"><span className="typing-dots"><i /><i /><i /></span><span>Mina 正在輸入</span></div>
        </section>

        <form className="composer" onSubmit={sendMessage}>
          <div className="composer-tools"><button type="button" title="加入附件" aria-label="加入附件">＋</button><button type="button" title="表情符號" aria-label="表情符號">☺</button></div>
          <textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendMessage(event) } }} placeholder={`傳訊息給 ${activeRoom.name}`} rows={1} aria-label="輸入訊息" />
          <button type="submit" className="send-button" disabled={!draft.trim()} title="送出訊息" aria-label="送出訊息">↑</button>
          <div className="composer-hint">Enter 送出 <span>·</span> Shift + Enter 換行</div>
        </form>
      </main>

      <aside className="details-sidebar">
        <div className="details-top"><span>群組資訊</span><button className="icon-button" title="關閉群組資訊" aria-label="關閉群組資訊">×</button></div>
        <div className={`group-cover ${activeRoom.color}`}><span>{activeRoom.name.slice(0, 1)}</span><i>✳</i></div>
        <div className="group-summary"><h2>{activeRoom.name}</h2><p>{activeRoom.topic}</p><div className="summary-actions"><button><span>♧</span> 邀請成員</button><button><span>⚙</span> 群組設定</button></div></div>
        <div className="detail-section"><div className="section-heading"><h3>成員 <span>{activeRoom.members.length}</span></h3><button title="新增成員" aria-label="新增成員">＋</button></div>
          {activeRoom.members.map((member, index) => <div className="member-row" key={member}><span className={`member-avatar ${avatarColors[index % avatarColors.length]}`}>{member.slice(0, 1)}</span><span>{member}{member === '林予安' && <small>你</small>}</span>{index < 3 && <i className="member-online" />}</div>)}
        </div>
        <div className="detail-section pinned-section"><div className="section-heading"><h3>釘選項目 <span>1</span></h3><button title="查看全部" aria-label="查看全部">›</button></div><div className="pinned-item"><span className="pin-icon">⌑</span><span><b>大稻埕散步地圖</b><small>Mina Chen · 上午 10:12</small></span></div></div>
      </aside>

      {showCreate && <div className="modal-backdrop" onClick={() => setShowCreate(false)}><form className="create-modal" onSubmit={createRoom} onClick={(event) => event.stopPropagation()}><button type="button" className="modal-close icon-button" onClick={() => setShowCreate(false)} aria-label="關閉">×</button><span className="modal-mark">＋</span><p className="eyebrow">從一段對話開始</p><h2>建立新群組</h2><p className="modal-description">給這個小小的聚集，一個好名字。</p><label htmlFor="room-name">群組名稱</label><input id="room-name" autoFocus value={newRoomName} onChange={(event) => setNewRoomName(event.target.value)} placeholder="例如：週末登山團" maxLength={32} /><button className="create-submit" type="submit" disabled={!newRoomName.trim()}>建立群組 <span>→</span></button></form></div>}
    </div>
  )
}

export default App
