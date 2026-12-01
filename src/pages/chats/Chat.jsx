import React, { useState, useEffect, useContext, useRef } from 'react'
import '../components/css/Chat.css'
import api from '../../api'
import { FaMagnifyingGlass, FaImage, FaPaperPlane, FaArrowLeft } from 'react-icons/fa6'
import AuthContext from '../../utils/AuthContext'
import { mediaUrl } from '../../utils/media'
import defaultAvatar from '../../assets/avatar.png'
import Loading from '../components/ui/Loading'
import Alert from '../components/ui/Alert'

const Chat = () => {

	const { user } = useContext(AuthContext)
	const me = user?.username
	const [socket, setSocket] = useState(null)
	const [status, setStatus] = useState('connecting') // connecting | open | closed
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState("")
	const [chats, setChats] = useState([])
	const [activeChat, setActiveChat] = useState(null)
	const [messages, setMessages] = useState([])
	const [threadLoading, setThreadLoading] = useState(false)
	const [message, setMessage] = useState('')
	const [query, setQuery] = useState('')
	const [mobileView, setMobileView] = useState('list') // phones show one pane at a time
	const historyRef = useRef(null)
	const stickToBottom = useRef(true) // false while the reader has scrolled up

	// The other person in a conversation
	const otherUser = (c) => (c.sender_user?.username === me ? c.receiver_user : c.sender_user)

	useEffect(() => {
		api.get('api/chat/chats')
		.then(res => {
			setChats(res.data)
			if (res.data.length > 0){
				setActiveChat(res.data[0].id)
			}
			setLoading(false)
			setError("")
		})
		.catch(err => {
			console.log(err.message)
			setLoading(false)
			setError(err.message)
		})
	}, [])

	useEffect(() => {
		if (!activeChat) return
		let current = true
		setThreadLoading(true)
		setMessages([])
		stickToBottom.current = true
		api.get(`api/chat/chat/${activeChat}`)
		.then(res => {
			if (!current) return
			setMessages(res.data.dm_messages || [])
			setThreadLoading(false)
		})
		.catch(err => {
			console.log(err.message)
			if (current) setThreadLoading(false)
		})
		return () => { current = false }
	}, [activeChat])

	useEffect(() => {
		if (!activeChat) return
		let current = true
		setStatus('connecting')
		const websocketProtocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
		const socketURL = `${websocketProtocol}://${api.defaults.websocket}/ws/chat/${activeChat}/`;
		const newSocket = new WebSocket(socketURL)
		setSocket(newSocket)

		newSocket.onopen = () => {
			if (current) setStatus('open')
		}

		newSocket.onmessage = (event) => {
			if (!current) return
			const data = JSON.parse(event.data);
			setMessages((prevMessages) => [...prevMessages, data]);
		}

		newSocket.onclose = () => {
			if (current) setStatus('closed')
		}

		newSocket.onerror = (error) => {
			console.error("WebSocket error:", error);
		}

		return () => {
			current = false
			newSocket.close()
		}
	}, [activeChat])

	// Keep the newest message in view, unless the reader scrolled up
	const scrollToBottom = () => {
		const el = historyRef.current
		if (el && stickToBottom.current) el.scrollTop = el.scrollHeight
	}
	const trackScroll = () => {
		const el = historyRef.current
		if (el) stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 120
	}
	useEffect(scrollToBottom, [messages])
	// On phones the thread pane is hidden until opened; scroll once it is visible
	useEffect(() => {
		stickToBottom.current = true
		scrollToBottom()
	}, [mobileView])

	const openChat = (id) => {
		setActiveChat(id)
		setMobileView('thread')
	}

	const sendMessage = (e) => {
		e.preventDefault()
		if (socket && status === 'open' && message.trim()) {
			socket.send(
				JSON.stringify({
					room_id: `${activeChat}`,
					body: message,
					sender: user.username,
				})
			);
			setMessage("")
			stickToBottom.current = true
		}
	}

	const needle = query.trim().toLowerCase()
	const visibleChats = chats.filter((c) => !needle || otherUser(c)?.username?.toLowerCase().includes(needle))
	const activeConversation = chats.find((c) => c.id === activeChat)
	const partner = activeConversation ? otherUser(activeConversation) : null
	const statusText = status === 'connecting' ? 'Connecting…' : status === 'closed' ? 'Disconnected. Reopen this chat to reconnect.' : ''

	return (
		<div className="">
			<div className={`chat chat--${mobileView}`}>
				<section className="chat-list-pane" aria-label="Conversations">
					<div className="chat-list-head">
						<h1 className="chat-title">Messages</h1>
						<div className="chat-search">
							<FaMagnifyingGlass className="chat-search__icon" aria-hidden="true" />
							<input type="search" placeholder="Search conversations" aria-label="Search conversations" value={query} onChange={(e) => setQuery(e.target.value)} />
						</div>
					</div>
					<div className="chat-list-body">
						{loading ? (
							<Loading label="Loading conversations" />
						) : error ? (
							<Alert>Couldn't load your conversations ({error}). Refresh the page to try again.</Alert>
						) : visibleChats.length === 0 ? (
							<p className="chat-empty">{chats.length === 0 ? 'No conversations yet.' : 'No one matches your search.'}</p>
						) : (
							<ul className="chat-list">
								{visibleChats.map((c) => {
									const other = otherUser(c)
									return (
										<li key={c.id}>
											<button type="button" className={`chat-row${activeChat === c.id ? ' is-active' : ''}`} onClick={() => openChat(c.id)} aria-current={activeChat === c.id || undefined}>
												<img className="chat-avatar" src={mediaUrl(other?.profile_pic) || defaultAvatar} alt="" />
												<span className="chat-name">{other?.username}</span>
											</button>
										</li>
									)
								})}
							</ul>
						)}
					</div>
				</section>

				<section className="chat-thread-pane" aria-label="Conversation">
					{partner ? (
						<>
							<header className="chat-header">
								<button type="button" className="sx-icon-btn chat-back" onClick={() => setMobileView('list')} aria-label="Back to conversations">
									<FaArrowLeft aria-hidden="true" />
								</button>
								<img className="chat-avatar" src={mediaUrl(partner.profile_pic) || defaultAvatar} alt="" />
								<div className="chat-header__text">
									<h2 className="chat-name">{partner.username}</h2>
									{statusText && <small className="chat-status" role="status">{statusText}</small>}
								</div>
							</header>

							<ul className="chat-history" ref={historyRef} onScroll={trackScroll} role="log" aria-live="polite" aria-label={`Messages with ${partner.username}`}>
								{threadLoading && <li className="chat-history__note"><Loading size="sm" label="Loading messages" inline /></li>}
								{!threadLoading && messages.length === 0 && (
									<li className="chat-history__note">No messages yet. Say hello to <span className="capitalize">{partner.username}</span>.</li>
								)}
								{messages.map((m, index) => {
									const mine = m.sender?.username === me
									return (
										<li key={index} className={`msg ${mine ? 'msg--mine' : 'msg--theirs'}`}>
											{m.body && <div className="msg__bubble">{m.body}</div>}
											{m.image && <img className="msg__image" src={mediaUrl(m.image)} alt="Shared photo" onLoad={scrollToBottom} />}
											<span className="msg__time">{m.sent}</span>
										</li>
									)
								})}
							</ul>

							<form className="chat-composer" onSubmit={sendMessage}>
								<button type="button" className="sx-icon-btn" disabled title="Photo sharing isn't available yet" aria-label="Add photo (not available yet)">
									<FaImage aria-hidden="true" />
								</button>
								<input type="text" placeholder="Write a message" aria-label="Message" value={message} onChange={(e) => setMessage(e.target.value)} autoComplete="off" />
								<button type="submit" className="btn btn-primary chat-send" disabled={status !== 'open' || !message.trim()} aria-label="Send message">
									<FaPaperPlane aria-hidden="true" />
								</button>
							</form>
						</>
					) : (
						<p className="chat-empty">{loading ? '' : 'Select a conversation to start chatting.'}</p>
					)}
				</section>
			</div>
		</div>
	)
}

export default Chat