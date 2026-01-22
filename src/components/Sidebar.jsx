import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

// ...existing code...
const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
  console.log(isMenuOpen);
  if (!isMenuOpen) return null;

  return (
    <div>
      <div className='p-5 shadow-lg'>
        <h1>Subscriptions</h1>
        <ul>
          <Link to='/'><li>Home</li></Link>
          <li>Shorts</li>
          <li>Videos</li>
          <li>Live</li>
        </ul>
      </div>
      {/* ...existing code... */}
    </div>
  );
};

export default Sidebar;