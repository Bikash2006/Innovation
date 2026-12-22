import React from 'react'
import './App.css'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <div>
        <ol style={{
            display: 'flex',
            listStyle: 'none',
            gap: '80px'
        }}>
            <li><Link to='/home'>Home</Link></li>
            <li>Contact</li>
            <li>About</li>
            <li>Blog</li>
        </ol>
    </div>
  )
}
