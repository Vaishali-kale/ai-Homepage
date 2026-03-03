import React from 'react'

export default function Navbar() {
  return (
    <nav className='navbar'>
        <div className='logo'>Cogniq Ai</div>
        <ul>
            <li><a href=''>Home</a></li>
            <li>About Us</li>
            <li>Services</li>
            <li>Our Lab</li>
            <li>Blogs</li>
        </ul>

        <button className='btn-primary'>Contact Us</button>
    </nav>
  )
}
