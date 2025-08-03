import { useParams } from "react-router-dom";

const JobDetails = () => {
  const { id } = useParams();
  return (
    <div>
      <h1>Job Details for Job ID: {id}</h1>
      <p>Description coming soon...</p>
    </div>
  );
};

export default JobDetails;