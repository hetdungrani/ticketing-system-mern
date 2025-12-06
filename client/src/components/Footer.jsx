import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Ticketing System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;