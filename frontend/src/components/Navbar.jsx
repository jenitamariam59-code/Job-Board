import { Link } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <BriefcaseBusiness size={25} />
                JobBoard
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/jobs">Find Jobs</Link>
                <Link to="/post-job">Post a Job</Link>
            </div>

            <Link to="/post-job" className="nav-btn">
                Post Job
            </Link>
        </nav>
    );
}

export default Navbar;