import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import Head from 'next/head';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faCalendar } from '@fortawesome/free-solid-svg-icons';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { login, currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      router.push('/dashboard');
    }
  }, [currentUser, router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Smart Study Planner</title>
        <meta name="description" content="Smart Study Planner" />
        <meta property="og:title" content="Smart Study Planner" />
        <meta property="og:description" content="Smart Study Planner" />
      </Head>
      <h1 className={styles.title}>Smart Study Planner</h1>
      <form onSubmit={handleLogin} className={styles.form}>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={styles.input} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={styles.input} />
        <button type="submit" className={styles.button}>Login</button>
        <Link href="/signup">
          <a className={styles.link}>Sign up</a>
        </Link>
      </form>
    </div>
  );
}