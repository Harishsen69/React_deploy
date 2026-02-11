import React from 'react'

function Child1(props) {
  console.log(props)
  return (
    <div style={{border:'2px solid red',width:'20%',textAlign:'center'}}>
      <h2>{props.id}</h2>
      <p>{props.name}</p>
       <p>{props.class}</p>
    </div>
  )
}

export default Child1