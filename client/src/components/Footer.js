// src/components/Footer.js
import React from 'react';

export default function Footer() {
  return (
    <footer>
      <p>
        🧠 MindCare — Mental Health Support Platform &nbsp;|&nbsp;
        Built with ❤️ using the MERN Stack &nbsp;|&nbsp;
        <span style={{ color: '#14b8a6' }}>You are not alone.</span>
      </p>
      <p className="mt-1" style={{ fontSize: '0.8rem', opacity: 0.6 }}>
        If you are in crisis, please call <strong>iCall: 9152987821</strong> or <strong>Vandrevala: 1860-2662-345</strong>
      </p>
    </footer>
  );
}
