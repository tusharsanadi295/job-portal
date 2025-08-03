
import JobCard from "./components/JobCard";

const jobList = [
  { id: 1, title: "Frontend Developer", location: "Remote" },
  { id: 2, title: "Backend Developer", location: "Mumbai" },
];

const Jobs = () => (
  <div>
    <h1>Available Jobs</h1>
    {jobList.map((job) => (
      <JobCard key={job.id} job={job} />
    ))}
  </div>
);

export default Jobs;
