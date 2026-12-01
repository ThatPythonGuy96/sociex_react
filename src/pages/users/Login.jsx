import React, { useContext, useState } from 'react'
import { Form } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import api from '../../api'
import { useNavigate } from 'react-router-dom'
import AuthContext from '../../utils/AuthContext'
import Button from '../components/ui/Button'
import Alert from '../components/ui/Alert'

const Login = () => {
    const navigate = useNavigate()
    const {setAuthenticated} = useContext(AuthContext)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const userData = {email, password}
    
    function loginUser(e){
        setLoading(true)
        e.preventDefault()
        api.post('api/user/auth/login', userData)
        .then(res => {
            localStorage.setItem("access", res.data.access)
            localStorage.setItem("refresh", res.data.refresh)
            setAuthenticated(true)
            navigate('/')
            setLoading(false)
        })
        .catch(err => {
            console.log(err.message)
            setError(err.message)
            setLoading(false)
        })
    }

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-5">
                    <div className="p-4 p-md-5 login">
                        <h1 className="h4 mb-4">Log in to Sociex</h1>
                        <Alert>{error}</Alert>
                        <Form onSubmit={loginUser}>
                            <Form.Group className="mb-3" controlId="formBasicEmail">
                                <Form.Label>Email address</Form.Label>
                                <Form.Control type="email" placeholder="Enter email" name='email' value={email} onChange={(e) => setEmail(e.target.value)}/>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formBasicPassword">
                                <Form.Label>Password</Form.Label>
                                <Form.Control type="password" placeholder="Password" name='password' value={password} onChange={(e) => setPassword(e.target.value)} />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formBasicCheckbox">
                                <Form.Check type="checkbox" label="Remember me" />
                            </Form.Group>
                            <Button variant="primary" type="submit" className="w-100" loading={loading} loadingText="Logging in…">
                                Log in
                            </Button>
                        </Form>
                        <span className='d-flex justify-content-center gap-1 mt-3'>Don't have an account?<Link to="/signup" className="sx-link">Sign up</Link></span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login