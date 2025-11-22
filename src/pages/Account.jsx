import Navbar from "../components/Navbar/Navbar";
import { Link } from "react-router-dom";
import "./Auth.css";

function Signup() {
    return (
        <>
        

            <div className="auth-container">

                <div className="auth-card">
                    <h3>Create an Account</h3>

                    <form>
                        <div className="input-box">
                            <i className="fa-solid fa-user"></i>
                            <input type="text" placeholder="Enter Username" />
                        </div>

                        <div className="input-box">
                            <i className="fa-brands fa-google"></i>
                            <input type="email" placeholder="Enter Email" />
                        </div>

                        <div className="input-box">
                            <i className="fa-solid fa-lock"></i>
                            <input type="password" placeholder="Enter Password" />
                        </div>

                        <div className="input-box">
                            <i className="fa-solid fa-lock"></i>
                            <input type="password" placeholder="Confirm Password" />
                        </div>

                        <button className="btn">Signup</button>

                        <p className="text-switch">
                            Already have an account?
                            <Link to="/signin"> Sign In</Link>
                        </p>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Signup;
