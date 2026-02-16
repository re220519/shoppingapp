import React from 'react'
import './Home.css';
function Home() {
  return (
    <>
    <div className='Home-container'>
        <h1>Welcome to Minishop</h1>
        <p>This is a simple shopping website build using Reacterouter.
            Browse product and explain details </p>
            <h2>Features</h2>
            <ul>
                <li>Browse products</li>
                <li>View product Details</li>
                <li>Login Dashboard</li>
                <li>Theme Toggle (coming soon)</li>
            </ul>
    </div>
    
    </>
  )
}

export default Home