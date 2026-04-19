import React, { Suspense } from 'react';
import UserCard from './components/UserCard';
import './index.css';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '20px' }}>Mini Assignment: Card Gallery</h1>
      
      <Suspense fallback={<h2 style={{ textAlign: 'center' }}>Loading users...</h2>}>
        <UserCard />
      </Suspense>
    </div>
  );
}

export default App;