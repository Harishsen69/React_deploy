import React from 'react'
import Child1 from './Child1'
function Contact() {
    const data = [
    { id: 101, name: 'Chanchal',class:'mca' },
    { id: 102, name: 'Prateek' ,class:'mca'},
    { id: 103, name: 'Chandani',class:'mca' }
  ]
  return (
    <>
    {data.map(i => (
       <Child1 id={i.id} name={i.name} class={i.class}/>
      ))}
      </>
  )
}

export default Contact