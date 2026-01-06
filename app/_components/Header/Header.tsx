import styles from "./header.module.css";
import Link from "next/link";

export default function Header() {
  return (
    <header className={styles.header}>
        <div className={styles.top}>
            <div className={styles.left}>
                <span className={styles.logo}>Nivellya Forum</span>

                
            </div>
            <nav className={styles.nav}>
                    <Link href={"/"} className={styles.link}>Home</Link>
                    <Link href={"/home"} className={styles.link}>About Us</Link>
                    <Link href={"/home"} className={styles.link}>Lore</Link>
                    <Link href={"/home"} className={styles.link}>Community</Link>
                    <Link href={"/posts"} className={styles.link}>Posts</Link>
            </nav>

            <div className={styles.right}>
                <input
                type="text"
                placeholder="Search topics..."
                className={styles.search}
                />

                <button className={styles.loginBtn}>
                Sign In
                </button>
            </div>
       </div>
       <div className={styles.bottom}>
        hi
       </div>

    </header>
  );
}
