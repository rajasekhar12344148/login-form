import React from 'react'
import Styles from "./rigister.module.css"

const Rigister = () => {
  return (
    <div className={Styles.container}>
        
        <form className={Styles.form}>
          <h2>STUDENT REGISTRATION FORM</h2>
            
            <label>Roll no:</label>
            <input type="Number"/>
            <br/>
            
            <label>FirstName:</label>
            <input type="text"/>
            
            <br/>
            
            <label>SecondName:</label>
            <input type="text"/>
            <br/>
            
            <label>Date of Birth:</label><input type="Date"/>
            <br/>
            
            <label> Email id:</label><input type="text"/>
            <br/>

            
            <label>MobileNumber:</label><input type="Number"/>
            <br/>
            <label>Gender:</label>
  <input type="radio" id="male" name="gender" value="male"/>
  <label for="male">Male</label>

  <input type="radio" id="female" name="gender" value="female"/>
  <label for="female">Female</label>

  <input type="radio" id="other" name="gender" value="other"/>
  <label for="other">Other</label>
  <br/>
          
  <label>Addres:</label>
  <br/>
  <textarea></textarea>
  <br/>
<label for="city">City:</label>
<input type="text" id="city" name="city" placeholder="Enter your city"/>
<br/>
<label for="pincode">Pincode:</label>
<input type="text" id="pincode" name="pincode" placeholder="Enter your pincode"/>
<br/>
<label for="state">State:</label>
<input type="text" id="state" name="state" placeholder="Enter your state"/>
<br/>

<label for="country">Country:</label>
<input type="text" id="country" name="country" placeholder="Enter your country"/>
<br/>

<label>Hobbies:</label><br/>
<input type="checkbox" id="reading" name="hobbies" value="Reading"/>
<label for="reading">Reading</label>

<input type="checkbox" id="sports" name="hobbies" value="Sports"/>
<label for="sports">Sports</label>

<input type="checkbox" id="traveling" name="hobbies" value="Traveling"/>
<label for="traveling">Traveling</label>
<br/>

<label>Qualification:</label><br/>
<input type="radio" id="highschool" name="qualification" value="High School"/>
<label for="highschool">High School</label>

<input type="radio" id="bachelor" name="qualification" value="Bachelor's"/>
<label for="bachelor">Bachelor's</label>

<input type="radio" id="master" name="qualification" value="Master's"/>
<label for="master">Master's</label>
<br/>

<label for="courses">Courses:</label>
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

export default Rigister