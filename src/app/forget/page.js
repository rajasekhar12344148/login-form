import Styles from "./forget.module.css"
export default function Forget() {
  return (
    <div className={Styles.container}>
        <h3 className={Styles.reset}>RESET PASSWORD</h3>
        <p><input className={Styles.input} type="text" placeholder="Username"/></p>
        <p><input  className={Styles.input} type="password" placeholder="New Password"/></p>
        <p><input  className={Styles.input} type="password" placeholder="Conform Password"/></p>
        <p><button className={Styles.button}>Submit</button></p>
    </div>
  );
}
