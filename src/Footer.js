import React from 'react'
import './App.css'

export default function Footer() {
  return (
    <div>
      <ul style={{
      display: 'flex',
      listStyle: 'none',
      gap: '50px'
    }}>
        <li>About Us</li>
        <li>Contact</li>
        <li>Community</li>
        <li>Address</li>
      </ul>
    </div>
  )
}
