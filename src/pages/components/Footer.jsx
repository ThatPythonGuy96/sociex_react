import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/sociama.png'
import AuthContext from '../../utils/AuthContext'
import './css/Footer.css'

const Footer = () => {
    const { Authenticated, user } = useContext(AuthContext)

    return (
        <footer className="sx-footer">
            <div className="container sx-footer__inner">
                <Link to="/" className="sx-footer__brand" aria-label="Sociex home">
                    <img src={logo} alt="" />
                    <span>Sociex</span>
                </Link>

                <nav className="sx-footer__links" aria-label="Footer">
                    <Link to="/">Home</Link>
                    {Authenticated ? (
                        <>
                            <Link to="/chat">Messages</Link>
                            <Link to={`/profile/${user.username}`}>Profile</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Log in</Link>
                            <Link to="/signup">Sign up</Link>
                        </>
                    )}
                </nav>

                <p className="sx-footer__legal">&copy; {new Date().getFullYear()} Sociex</p>
            </div>
        </footer>
    )
}

export default Footer
