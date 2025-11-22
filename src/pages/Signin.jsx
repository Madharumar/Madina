import Navbar from "../components/Navbar/Navbar";
import { Link } from "react-router-dom";
import "./Auth.css";

function Signin() {
    return (
        <>

            <div className="auth-container">

                <div className="auth-card">
                    <h3>Login</h3>

                    <form>
                        <div className="input-box">
                            <i className="fa-solid fa-user"></i>
                            <input type="text" placeholder="Enter Username" />
                        </div>

                        <div className="input-box">
                            <i className="fa-solid fa-fingerprint"></i>
                            <input type="password" placeholder="Enter Password" />
                        </div>

                        <button className="btn">Sign In</button>

                        <p className="text-switch">
                            Don’t have an account?
                            <Link to="/Account"> Sign Up</Link>
                        </p>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Signin;
