import React from 'react'
import Styles from "./register.module.css"

export default function Register(){
  return (
    <div className={Styles.container}>
        
        <form className={Styles.form}>
          <h2 className={Styles.head}>STUDENT REGISTRATION FORM</h2>
            
            <label>Roll no:</label>
            <input type="number"/>
            <br/>
            
            <label>FirstName:</label>
            <input type="text"/>
            
            <br/>
            
            <label>SecondName:</label>
            <input type="text"/>
            <br/>
            
            <label>Date of Birth:</label><input type="date"/>
            <br/>
            
            <label> Email id:</label><input type="text"/>
            <br/>

            
            <label>MobileNumber:</label><input type="number"/>
            <br/>
            <label>Gender:</label>
  <input type="radio" id="male" name="gender" value="male"/>
  <label htmlFor="male">Male</label>

  <input type="radio" id="female" name="gender" value="female"/>
  <label htmlFor="female">Female</label>

  <input type="radio" id="other" name="gender" value="other"/>
  <label htmlFor="other">Other</label>
  <br/>
          
  <label>Address:</label>
  <br/>
  <textarea></textarea>
  <br/>
<label htmlFor="city">City:</label>
<input type="text" id="city" name="city" placeholder="Enter your city"/>
<br/>
<label htmlFor="pincode">Pincode:</label>
<input type="text" id="pincode" name="pincode" placeholder="Enter your pincode"/>
<br/>
<label htmlFor="state">State:</label>
<input type="text" id="state" name="state" placeholder="Enter your state"/>
<br/>

<label htmlFor="country">Country:</label>
<input type="text" id="country" name="country" placeholder="Enter your country"/>
<br/>

<label>Hobbies:</label><br/>
<input type="checkbox" id="reading" name="hobbies" value="Reading"/>
<label htmlFor="reading">Reading</label>

<input type="checkbox" id="sports" name="hobbies" value="Sports"/>
<label htmlFor="sports">Sports</label>

<input type="checkbox" id="traveling" name="hobbies" value="Traveling"/>
<label htmlFor="traveling">Traveling</label>
<br/>

<label>Qualification:</label><br/>
<input type="radio" id="highschool" name="qualification" value="High School"/>
<label htmlFor="highschool">High School</label>

<input type="radio" id="bachelor" name="qualification" value={"Bachelor's"}/>
<label htmlFor="bachelor">{"Bachelor's"}</label>

<input type="radio" id="master" name="qualification" value={"Master's"}/>
<label htmlFor="master">{"Master's"}</label>
<br/>

<label htmlFor="courses">Courses:</label>
<select id="courses" name="courses">
  <option value="">Select a course</option>
  <option value="web">Web Development</option>
  <option value="data">Data Science</option>
  <option value="ai">Artificial Intelligence</option>
</select>
<br/>
<div>
<button className={Styles.submit} type="submit">Submit</button>
<button className={Styles.reset} type="reset">Reset</button>
</div>

  
    

            
</form>


    </div>
  )
}

