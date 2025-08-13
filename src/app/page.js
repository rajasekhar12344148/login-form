import Styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={Styles.container}>
      <h1 className={Styles.login}>Login</h1>
      <p><input className={Styles.input} type="text" placeholder="Enter your User id" /></p>
      <p><input className={Styles.input} type="password" placeholder="Enter your Password" /></p>
      <Link href="/forget" className={Styles.forget}>Forget password?</Link>
      <p><button className={Styles.button}>Login</button></p>
      <p><Link href="signup" className={Styles.sign}>sign up</Link></p>
      <p>Don&apos;t have an account?<Link href="register" className={Styles.register}>Rigister here</Link></p>
    </div>
  );
}
