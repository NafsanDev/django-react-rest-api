import React, {useState} from "react"
import axios from 'axios'


const Register = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegistration = async (e) =>{
    e.preventDefault();
    setLoading(true)

    const userData = {
      username, email, password
    }
    
    try{
      const response = await axios.post('http://localhost:8000/api/v1/register/', userData)
      setErrors({})
      setSuccess(response.data)
    }catch(error){
      setErrors(error.response.data)
    }finally{
      setLoading(false)
    }
  }
  return (
    <>
        <div className="container text-light">
          <div className="row justify-content-center">
            <div className="col-md-5 bg-dark-light p-5 rounded">
              <h2 className="mb-4 text-center">Create an account</h2>
              <form onSubmit={handleRegistration}>
                <div className="mb-3">
                  <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)} className="form-control" placeholder="Enter username"/>
                  <small>{errors.username && <div className="text-white">{errors.username}</div>}</small>
                </div>

                <div className="mb-3">                  
                  <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="form-control" placeholder="Enter email address"/>
                  <small>{errors.email && <div className="text-white">{errors.email}</div>}</small>
                </div>

                <div className="mb-3">
                  <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="form-control" placeholder="Set password"/>
                  <small>{errors.password && <div className="text-white">{errors.password}</div>}</small>
                </div>

                {success && <div className="alert alert-success">Registration Successfull!</div>}

                {loading ? (
                  <button type='submit' className='btn btn-info mt-2 d-block mx-auto' disabled>Please Wait...</button>
                ) : (
                  <button type='submit' className='btn btn-info mt-2 d-block mx-auto'>Register</button>
                )}

              </form>
            </div>
          </div>
        </div>
    </>
    
  )
}

export default Register