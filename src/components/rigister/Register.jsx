import React, { useState, useEffect } from 'react';
import './register.css';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';

function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [data, setData] = useState([]);
    const [error, setError] = useState({});

    const handleEvent = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let errors = {};
        if (!form.name) {
            errors.name = 'required value';
        }
        if (!form.email) {
            errors.email = 'required value';
        }
        if (!form.password) {
            errors.password = 'required value';
        }

        if (Object.keys(errors).length > 0) {
            setError(errors);
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(form),
            }, form);

            const detail = await response.json();
            setData(detail);

            toast("Register successfully");
            console.log(detail);

        } catch (error) {
            console.log(error);
            alert("Error in form submission");
        }
    }

    useEffect(() => {
        console.log(data);
    }, [data]);

    return (
        <>
            <div className="container">
                <form className="form" onSubmit={handleSubmit}>

                    <h1 className='heading'>Register</h1>
                    <label className='label'>Name:</label><br />
                    <input className="input" type="text" name="name" placeholder="Enter your name" value={form.name} onChange={handleEvent} /><br />
                    {error.name && <span style={{ color: 'red', position: 'relative', left: '50px', top: '20px', fontSize: '20px' }}>{error.name}</span>}<br />
                    <label className='label'>Email:</label><br />
                    <input className="input" type="email" name="email" placeholder="Enter your Email" value={form.email} onChange={handleEvent} /><br />
                    {error.email && <span style={{ color: 'red', position: 'relative', left: '50px', top: '20px', fontSize: '20px' }}>{error.email}</span>}<br />
                    <label className='label'>Password:</label><br />
                    <input className="input" type="password" name="password" placeholder="Enter your Password" value={form.password} onChange={handleEvent} /><br />
                    {error.password && <span style={{ color: 'red', position: 'relative', left: '50px', top: '20px', fontSize: '20px' }}>{error.password}</span>}<br />

                    <button className="button" type="submit">Register</button>
                    <ToastContainer />
                    <Link className='link' to="/login">Login</Link>

                </form >
            </div >
        </>
    );
}

export default Register;