import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import Head from 'next/head';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faCalendar } from '@fortawesome/free-solid-svg-icons';
import styles from '../styles/Dashboard.module.css';
import { getSubjects, getExams, getSchedule } from '../fauna';

export default function Dashboard() {
  const [subjects, setSubjects] = useState([]);
  const [exams, setExams] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const router = useRouter();
  const { currentUser } = useAuth();

  useEffect(() => {
    if (!currentUser) {
      router.push('/');
    } else {
      getSubjects().then((data) => setSubjects(data));
      getExams().then((data) => setExams(data));
      getSchedule().then((data) => setSchedule(data));
    }
  }, [currentUser, router]);

  const handleAddSubject = async (e) => {
    e.preventDefault();
    try {
      const subject = {
        name: 'New Subject',
        exams: [],
      };
      await addSubject(subject);
      setSubjects([...subjects, subject]);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddExam = async (e) => {
    e.preventDefault();
    try {
      const exam = {
        subject: 'New Subject',
        date: new Date(),
      };
      await addExam(exam);
      setExams([...exams, exam]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Smart Study Planner - Dashboard</title>
        <meta name="description" content="Smart Study Planner - Dashboard" />
        <meta property="og:title" content="Smart Study Planner - Dashboard" />
        <meta property="og:description" content="Smart Study Planner - Dashboard" />
      </Head>
      <h1 className={styles.title}>Dashboard</h1>
      <button onClick={handleAddSubject} className={styles.button}>Add Subject</button>
      <button onClick={handleAddExam} className={styles.button}>Add Exam</button>
      <ul className={styles.list}>
        {subjects.map((subject) => (
          <li key={subject.name} className={styles.item}>
            <span className={styles.name}>{subject.name}</span>
            <ul className={styles.exams}>
              {exams.filter((exam) => exam.subject === subject.name).map((exam) => (
                <li key={exam.date} className={styles.exam}>
                  <span className={styles.date}>{exam.date.toISOString().split('T')[0]}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}