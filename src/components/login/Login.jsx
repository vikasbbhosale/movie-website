import { useState } from 'react';
import './login.css';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const inputobj = { email, password };
      fetch("http://localhost:5000/users/login", {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(inputobj)
      })
        .then((res) => res.json())
        .then((res) => {
         
            if (res.success) {


                toast.success("Login successfully");
                navigate('/home');
              } else {
                toast.error('Invalid credentials');
              }
          console.log(res);
        })
        .catch((err) => {
          alert('Login Failed due to :' + err.message);
        });
    }
  };

  const validate = () => {
    let result = true;

    if (email === '' || email === null) {
         result = false;
       toast.warning('Please Enter email');
    }
    if (password === '' || password === null) {
      result = false;
      toast.warning('Please Enter Password');
    }
    return result;
  };

  return (
    <div className='container'>
      <form className='form' onSubmit={handleSubmit}>
        <h1 className='heading'>Login</h1><br />
        <label className='label'>Email</label><br />
        <input className='input' type="email" name="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} /><br /><br />
        <label className='label'>Password</label><br />
        <input className='input' type="password" name="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} /><br /><br />
        <button className='button' type="submit">Login</button>
        <ToastContainer />
        <Link className='link' to="/register">Register</Link>
      </form>
    </div>
  );
}

export default Login;