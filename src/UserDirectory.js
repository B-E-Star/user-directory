// Author: Basmala Emad
// Orbit Connect — User Directory Dashboard MVP
import { useEffect, useState } from 'react';

function UserDirectory() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    fetch('/mock_users.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (isMounted) {
          setUsers(data);
          setIsLoading(false);
        }
      })
      .catch((fetchError) => {
        if (isMounted) {
          console.error('Error fetching mock users:', fetchError);
          setError('Unable to load users. Please refresh the page and try again.');
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="directory-container">
      <header className="page-header">
        <p className="eyebrow">ORBIT CONNECT · MODERATION</p>
        <h1>User Directory</h1>
        <p className="subtitle">Internal moderation team roster</p>
      </header>

      {isLoading ? (
        <p className="loading" role="status">Loading...</p>
      ) : error ? (
        <p className="error" role="alert">{error}</p>
      ) : (
        <section aria-label="User profiles">
          <p className="user-count">{users.length} team members</p>
          <ul className="user-list">
            {users.map((user) => (
              <li key={user.id} className="user-card">
                <div className="avatar" aria-hidden="true">
                  {user.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                </div>
                <div className="user-info">
                  <h2>{user.name}</h2>
                  <p>{user.role}</p>
                </div>
                <span className={`status status-${user.status}`}>
                  <span className="status-dot" aria-hidden="true" />
                  {user.status}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default UserDirectory;
