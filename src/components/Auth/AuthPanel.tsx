import { useState } from "react";
import useAuthStore from "../../stores/useAuthStore";
function AuthPanel(){
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')

    const user=useAuthStore((state)=>state.user)
    const isLoggedIn=useAuthStore((state)=>state.isLoggedIn)
    const isLoading=useAuthStore((state)=>state.isLoading)
    const error=useAuthStore((state)=>state.error)
    const login =useAuthStore((state)=>state.login)
    const logout=useAuthStore((state)=>state.logout)

    const handlelogin=(e:React.ChangeEvent)=>{
        e.preventDefault()
        login(email,password)
    }

    if (isLoggedIn && user) {
        return (
            <div className="auth-card">
                <h2>Welcome, {user.name}!</h2>
                <p>Email: {user.email}</p>
                <button onClick={logout}>Logout</button>
            </div>
        );
    }

    return(
        <div>
            <h2>Login</h2>
            <form onSubmit={handlelogin}>
                <label>Email</label>
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value) } placeholder="Email" required/>
                <label>Password</label>
                    <input 
                        type="password" 
                        value={password} 
                        placeholder='pasword'
                        onChange={(e) => setPassword(e.target.value)} 
                        required/>
                    {error && <p style={{ color: 'red' }}>{error}</p>}

                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Logging in...' : 'Login'}
                </button>

            </form>
        </div>
    )
}
export default AuthPanel;