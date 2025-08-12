import React from 'react'
import Styles from "./signup.module.css"
const Signup = () => {
  return (

    <div className={Styles.container}>
        <h3 className={Styles.reset}>Sign up</h3>
        <p><input className={Styles.input} type="text" placeholder="Name"/></p>
        <p><input  className={Styles.input} type="text" placeholder="Email id"/></p>
        <p><input  className={Styles.input} type="password" placeholder="Password"/></p>
        <p><button className={Styles.button}>Sign in</button></p>
    </div>  
        
        
    
  )
}

export default Signup