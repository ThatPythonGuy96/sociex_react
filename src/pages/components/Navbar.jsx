import React, { useContext, useState } from 'react'
import { Dropdown } from 'react-bootstrap'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FaPlus, FaMessage, FaBell, FaUserGroup, FaMagnifyingGlass } from 'react-icons/fa6'
import logo from '../../assets/sociama.png'
import defaultAvatar from '../../assets/avatar.png'
import AuthContext from '../../utils/AuthContext'
import { mediaUrl } from '../../utils/media'
import PostModal from '../components/ui/PostModal'
import './css/Navbar.css'

// TODO: replace with a real unread count from the API.
const UNREAD_NOTIFICATIONS = 9

const Navbar = () => {
    const navigate = useNavigate()
    const { user, Authenticated, setAuthenticated } = useContext(AuthContext)
    const [show, setShow] = useState(false)

    function logout() {
        localStorage.removeItem('access')
        localStorage.removeItem('refresh')
        setAuthenticated(false)
        navigate('/login')
    }

    return (
        <header className="sx-nav">
            <div className="container sx-nav__inner">
                <Link to="/" className="sx-brand" aria-label="Sociex home">
                    <img src={logo} alt="" className="sx-brand__logo" />
                    <span className="sx-brand__name">Sociex</span>
                </Link>

                <form className="sx-search" role="search" onSubmit={(e) => e.preventDefault()}>
                    <FaMagnifyingGlass className="sx-search__icon" aria-hidden="true" />
                    <input type="search" placeholder="Search Sociex" aria-label="Search Sociex" />
                </form>

                {Authenticated ? (
                    <nav className="sx-actions" aria-label="Main">
                        <button
                            type="button"
                            className="btn btn-primary sx-post-btn"
                            onClick={() => setShow(true)}
                            aria-label="Create post"
                        >
                            <FaPlus aria-hidden="true" />
                            <span className="d-none d-sm-inline">Post</span>
                        </button>

                        <NavLink to="/chat" className="sx-icon-btn" aria-label="Messages" title="Messages">
                            <FaMessage aria-hidden="true" />
                        </NavLink>
                        <button type="button" className="sx-icon-btn" aria-label="Groups" title="Groups">
                            <FaUserGroup aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            className="sx-icon-btn"
                            aria-label={`Notifications, ${UNREAD_NOTIFICATIONS} unread`}
                            title="Notifications"
                        >
                            <FaBell aria-hidden="true" />
                            {UNREAD_NOTIFICATIONS > 0 && (
                                <span className="sx-badge" aria-hidden="true">
                                    {UNREAD_NOTIFICATIONS > 9 ? '9+' : UNREAD_NOTIFICATIONS}
                                </span>
                            )}
                        </button>

                        <Dropdown align="end">
                            <Dropdown.Toggle as="button" type="button" className="sx-avatar-btn" aria-label="Account menu">
                                <img src={mediaUrl(user.profile_pic) || defaultAvatar} alt="" />
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item as={Link} to={`/profile/${user.username}`} className="capitalize">
                                    {user.username}
                                </Dropdown.Item>
                                <Dropdown.Item as={Link} to={`/profile/${user.username}/update`}>
                                    Settings
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item className="sx-danger-item" onClick={logout}>
                                    Log out
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>

                        <PostModal show={show} setShow={setShow} />
                    </nav>
                ) : (
                    <div className="sx-actions">
                        <Link to="/login" className="btn btn-secondary">Log in</Link>
                        <Link to="/signup" className="btn btn-primary">Sign up</Link>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Navbar
