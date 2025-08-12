import { useState } from "react";
import "./App.css";
import axios from "axios";
import { useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ username: "", email: "", password: "" ,re_password:''});
  const [editId, setEditId] = useState(null);
  const [isShow, setShow] = useState(false);
  const [errorState , setError] =  useState("")

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users");
      setUsers(res.data);
      console.log(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const reset=()=>{
    setForm({ username:"", email: "",password:"" , re_password:""});
    setEditId(null);
    setError("")
    fetchUsers();

  }

  const handleSubmit = async (e) => {
    e.preventDefault();


    if(!/[@]/.test(form.email)){
      reset()
      return setError("atleast invalid email")
    }
    if(!/[A-Z]/.test(form.password)){
      reset()
      return setError("atleast one uppercase")
    }
    if(!/[0-9]/.test(form.password)){
      reset()
      return setError("atleast one Number")
    }
    if(!/[!@#$%&<>]/.test(form.password)){
      reset()
      return setError("atleast have one special character")
    }
    if(form.password !== form.re_password){
      reset()
      return setError("password not match")
    }
    else if (editId) {
              await axios.put(`http://localhost:5000/users/${editId}`, form);
              reset()
            }
    else{
            console.log(form)
              await axios.post('http://localhost:5000/users', form);
              reset()

            
      }
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/users/${id}`);
    fetchUsers();
  };

  const handleEdit = (user) => {
  setForm({
    username: user.username,
    email: user.email
  });
  setEditId(user._id);
  console.log(user)
  
};

  const formState=(e)=>{

    const {name , value} = e.target

    setForm((prev)=>({
      ...prev,[name]:value
    }))



  }





  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-zinc-900 via-zinc-800 to-zinc-700 px-4">
        <h1 className="font-serif text-4xl font-extrabold text-white mb-8 text-center">
          register
        </h1>

        <form
          // action=""
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 border border-gray-300 rounded-xl shadow-xl p-6 bg-white"
        >
          <div>
            <span>Enter your username</span>
            <input
             autoComplete="off"
              type="text"
              name="username"
              id="username"
              value={form.username}
              onChange={formState}
              placeholder="Enter your Username"
              className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
         hover:border-blue-400 hover:shadow-md transition"
            />
          </div>
          <div>
            <span>Enter you Email</span>
            <input
              type="text"
              name="email"
              id="email"
               autoComplete="off"
              value={form.email}
              onChange={formState}
              placeholder="Enter your Email"
              className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
         hover:border-blue-400 hover:shadow-md transition"
            />
          </div>

          <div>
            <span>Enter your password</span>
            <input
              autoComplete="off"
              type="text"
              name="password"
              value={form.password}
              onChange={formState}
              id="password"
              placeholder="Enter your Password"
              className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
         hover:border-blue-400 hover:shadow-md transition"
            />
          </div>

          <div>
            <span>Re-Enter password</span>
            <input
              autoComplete="off"
              type="text"
              name="re_password"
              value={form.re_password}
              onChange={formState}
              id="re_password"
              placeholder="Enter your Password"
              className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
         hover:border-blue-400 hover:shadow-md transition"
            />
          </div>
          <div>
            <button type="submit"
                className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 cursor-pointer">{editId ? 'Update' : 'Create'}</button>
                {editId && <button onClick={reset} className=" bg-green-600 text-white">Back</button>}
                {errorState && <p className="text-red-500">{errorState}</p>}
          </div>
        </form>
        <button
          onClick={() => {isShow?setShow(false):setShow(true)}}
          className="bg-zinc-900 text-white px-6 py-2 rounded-lg shadow-md hover:bg-zinc-800 cursor-pointer mt-5"
        >
          Show <data value=""></data>
        </button>

        {isShow && (
          <div className="cards flex gap-5 mt-5 flex-wrap justify-center items-center">
            {users.length > 0 ? (
              users.map((el) => (
                <div
                  key={el._id}
                  className="p-5 text-white border border-white hover:border-blue-500 p-2 rounded transition"
                >
                  <h1>usename: {el.username}</h1>
                  <h2>email: {el.email}</h2>
                  <h3>password: {el.password}</h3>

                  <div className="flex gap-1 flex-wrap">
                    <button
                    className="bg-zinc-900 text-white px-6 py-2 rounded-lg shadow-md hover:bg-zinc-800 cursor-pointer mt-5"
                    onClick={() => handleEdit(el)}
                  >
                    Edit
                  </button>

                  <button
                    className="bg-zinc-900 text-white px-6 py-2 rounded-lg shadow-md hover:bg-zinc-800 cursor-pointer mt-5"
                    onClick={() => handleDelete(el._id)}
                  >
                    Delete
                  </button>
                  </div>

                </div>
              ))
            ) : (
             <div className="text-white mt-4">No data</div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
