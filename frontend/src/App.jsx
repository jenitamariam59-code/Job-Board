import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "Full-time",
    experience: "",
    salary: "",
    skills: "",
    description: ""
  });

  // Fetch Jobs
  useEffect(() => {
    axios.get("http://localhost:5000/api/jobs")
      .then((res) => setJobs(res.data))
      .catch((err) => console.log(err));
  }, []);

  // Input Change
  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  // Post Job
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/jobs", job);

      alert("Job Posted Successfully!");

      setJob({
        title: "",
        company: "",
        location: "",
        jobType: "Full-time",
        experience: "",
        salary: "",
        skills: "",
        description: ""
      });

      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data);

    } catch (error) {
      alert("Job Posting Failed");
    }
  };

  // Search Jobs
  const filteredJobs = jobs.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <nav className="navbar">
        <h2>Job Portal</h2>
        <a href="#jobs">Find Jobs</a>
        <a href="#post">Post Job</a>
      </nav>

      <h1>Find Your Dream Job</h1>

      <input
        type="text"
        placeholder="Search job title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2 id="jobs">Available Jobs</h2>

      <div className="jobs">
        {filteredJobs.map((item) => (
          <div className="card" key={item._id}>
            <h3>{item.title}</h3>
            <p>Company: {item.company}</p>
            <p>Location: {item.location}</p>
            <p>Type: {item.jobType}</p>
            <p>Experience: {item.experience}</p>
            <p>Salary: {item.salary}</p>
            <p>Skills: {item.skills}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <h2 id="post">Post a Job</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Job Title" value={job.title} onChange={handleChange} required />

        <input name="company" placeholder="Company" value={job.company} onChange={handleChange} required />

        <input name="location" placeholder="Location" value={job.location} onChange={handleChange} required />

        <select name="jobType" value={job.jobType} onChange={handleChange}>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Internship</option>
          <option>Remote</option>
        </select>

        <input name="experience" placeholder="Experience" value={job.experience} onChange={handleChange} />

        <input name="salary" placeholder="Salary" value={job.salary} onChange={handleChange} />

        <input name="skills" placeholder="Skills" value={job.skills} onChange={handleChange} />

        <textarea name="description" placeholder="Job Description" value={job.description} onChange={handleChange} required />

        <button type="submit">Post Job</button>
      </form>
    </div>
  );
}

export default App;