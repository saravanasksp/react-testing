import { useState } from 'react';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    
    function SigninHandler() {
        setMessage("Loading...")
        if(email === "saravana@gmail.com" && password ==="test@123") {
            setTimeout(() => {
              setMessage("Login Successful");
            },3000);    
        }
        else {
            setTimeout(() => {
             setMessage("Invalid Credentials");                
            }, 3000);
        }
    }
    
    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>Welcome Back</h1>
                    <p>Sign in to your account</p>
                </div>
                
                <form className="login-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input 
                            type="email" 
                            id="email"
                            placeholder="Enter your email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input 
                            type="password" 
                            id="password"
                            placeholder="Enter your password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        className="login-button"
                        onClick={SigninHandler}
                    >
                        Sign In
                    </button>
                </form>
                
                {message && (
                    <div className={`message ${message.includes('Successful') ? 'success' : message.includes('Loading') ? 'loading' : 'error'}`}>
                        {message}
                    </div>
                )}
                
                <div className="login-footer">
                    <a href="#" className="forgot-password">Forgot password?</a>
                    <p>Don't have an account? <a href="#" className="signup-link">Sign up</a></p>
                </div>
            </div>
        </div>
    );
}

export default Login;