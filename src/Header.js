import React from 'react'
import './App.css'

export default function Header() {
  return (
    <div>
        <ol style={{
            display: 'flex',
            listStyle: 'none',
            gap: '80px'
        }}>
            <li>Home</li>
            <li>Contact</li>
            <li>About</li>
            <li>Blog</li>
        </ol>
    </div>
  )
}
