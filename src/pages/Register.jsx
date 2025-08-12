import React from 'react'
import { Link } from "react-router-dom";


const Register = () => {
  return (
    <div className='auth'>
      <h1>Register</h1>
      <form>
        <input type='text' placeholder='username' />
        <input type='email' placeholder='useremail' />
        <input type='password' placeholder='password' />
        <input type='password' placeholder='confirm password' />
        <button>Register</button>
        <span> Don't have an account ? <Link to="/login"> Login </Link>

        </span>
      </form>


    </div>

  )
}

export default Register