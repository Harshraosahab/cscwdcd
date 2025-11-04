import React, { useEffect, useState } from 'react';

function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/jobs') // your backend endpoint
      .then(res => res.json())
      .then(data => setJobs(data))
      .catch(err => console.error('Error fetching jobs:', err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Sarkari Jobs</h1>
      {jobs.length === 0 ? (
        <p>Loading jobs...</p>
      ) : (
        <ul>
          {jobs.map((job, index) => (
            <li key={index}>
              <a href={job.link} target="_blank" rel="noopener noreferrer">
                {job.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
