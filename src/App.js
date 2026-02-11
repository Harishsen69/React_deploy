// import React, { useState } from 'react'
// import { Form, Button, Input } from 'antd';
// import { useEffect } from 'react';

// function App() {
//   const [user, setUser] = useState([])
//   const [form] = Form.useForm()
//   const [userID, setUserId] = useState(null)
//   useEffect(() => {
//     getData()
//   }, [])

//   async function getData(){
//     await fetch("http://localhost:4000/api")
//       .then(res => res.json())
//       .then(data => setUser(data))
//   }
//   const handleSubmit = (values) => {
//     if (userID) {
//       fetch(`http://localhost:4000/api/${userID}`,
//         {
//           method: "PUT",
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(values)
//         },
//       )
//       setUserId(null)
//     }
//     else {
//       fetch("http://localhost:4000/api",
//         {
//           method: "POST",
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(values)
//         },
//         getData()
//       )
//     }
//     form.resetFields()
//     getData()
//   }
//   const handleEdit =(userwithid) => {
//     setUserId(userwithid._id)
//     form.setFieldsValue(userwithid)
//   }
//   const handleDelete = async (userwithid) => {
//     await fetch(`http://localhost:4000/api/${userwithid}`,
//       {
//         method: "DELETE",
//       },
//     )
//     getData()
//   }
//   return (
//     <div>
//       <h2>{userID ? "UPDATE" : "ADD"}</h2>
//       <Form onFinish={handleSubmit} form={form}>
//         <Form.Item name="name">
//           <Input />
//         </Form.Item>
//         <Form.Item name="email">
//           <Input />
//         </Form.Item>
//         <Button htmlType="submit">{userID ? "UPDATE" : "ADD"}</Button>
//       </Form>
//       {
//         user.map(i => (
//           <>
//             <h2>{i.name}</h2>
//             <h2>{i.email}</h2>
//             <button onClick={() => handleEdit(i)}>Edit</button>
//             <button onClick={() => handleDelete(i._id)}>Delete</button>
//           </>
//         ))
//       }
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import { useState } from 'react'
// function App() {
//   const[a,seA]=useState(0)
//   function Increment(){
//       seA(a+10)
//   }
//   function Deccrement(){
//       seA(a-5)
//   }
//   return (
//     <div>
//      <h2> {a}</h2>
//      <button onClick={Increment}>+</button>
//       <button onClick={Deccrement}>-</button>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import { useState } from 'react'
// function App() {
//   const [data,setData]=useState("Tisha")
//   function handleChange(){
//     setData("Deepali")
//   }
//   return (
//     <div>
//      <h1>{data}</h1> 
//       <button onClick={handleChange}>Name Change</button>
//     </div>
//   )
// }

// export default App



import React, { useState } from 'react'
import { Modal } from 'antd'
function App() {
  const [open, setOpen] = useState(false)
  function handleOpen() {
    setOpen(!open)
  }
  return (
    <div>
      <Modal open={open} onCancel={handleOpen}>
        <h2>Register</h2>
        </Modal>
      <button onClick={handleOpen}>open ho jao</button>
    </div>
  )
}

export default App