import { use } from 'react';


const usersPromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

const UserCard = () => {
  const users = use(usersPromise);

  return (
    <div className="gallery-container">
      {users.map((user) => (
        <div key={user.id} className="user-card">
          {/* Top Avatar Section */}
          <div className="avatar-circle">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`} 
              alt="avatar" 
            />
          </div>

          <div className="user-name">Name: {user.name}</div>

          {/* Top Info Section */}
          <div className="info-row">
            <span className="label">Job Title:</span> {user.username}
          </div>
          <div className="info-row">
            <span className="label">Department:</span> {user.company.name.split('-')[0]}
          </div>

          {/* The Dashed Divider Line */}
          <div className="divider"></div>

          {/* Bottom Info Section */}
          <div className="info-row">
            <span className="label">Office Phone:</span> {user.phone.split(' ')[0]}
          </div>
          <div className="info-row">
            <span className="label">Mobile:</span> {user.phone.split(' ')[0]}
          </div>
          <div className="info-row">
            <span className="label">Email:</span> {user.email.toLowerCase()}
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserCard;