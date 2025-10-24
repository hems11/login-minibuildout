import { useState } from "react";

const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username === "user" && password === "password"){
            setError("");
            setIsSubmitted(true);        
        }else{
            setError("Invalid username or password");
            setIsSubmitted(false);       
        }
    }

    return (
        <div style={{padding: "10px"}}>
        <h1>Login Page</h1>
        {isSubmitted ? (
            <div>
                <p>Welcome, {username}</p>
            </div>
        ):(
        <form onSubmit={handleSubmit}>
            {error && <p>{error}</p>}
            <div>
                <label>Username:</label>
                <input 
                type="text" 
                id="username" 
                placeholder="username" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                required
                />
            </div>
            <div>
                <label>Password:</label>
                <input 
                type="password" 
                id="password"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                required/><br/>
            </div>
            <div>
                <button type="submit">Submit</button>
            </div>
        </form>
        )}
        </div>
    )}

export default Login;