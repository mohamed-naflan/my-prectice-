import { Link } from "react-router";
import education from "../assets/education.jpg";
import "./Home.css";

function Home() {
    return (
        <div className="dashboard">

            <div className="zoro">

                <div className="zoro-text">
                    <h1>Welcome to Student Management System</h1>

                    <p>
                       A smarter way to manage students and academic information.
                    </p>

                    <Link to="/students" className="start-btn">
                        Get Started
                    </Link>
                </div>

                <div className="zoro-image">
                    <img src={education} alt="Education" />
                </div>

            </div>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h2>5</h2>
                    <p>Total Students</p>
                </div>

                <div className="dashboard-card">
                    <h2>03</h2>
                    <p>Total Courses</p>
                </div>

                <div className="dashboard-card">
                    <h2>05</h2>
                    <p>Active Students</p>
                </div>

            </div>

        </div>
    );
}

export default Home;