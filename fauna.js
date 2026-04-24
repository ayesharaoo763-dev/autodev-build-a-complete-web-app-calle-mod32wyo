import { query as q } from 'faunadb';
import { faunaClient } from '../faunaClient';

export const getSubjects = async () => {
  const subjects = await faunaClient.query(
    q.Map(
      q.Paginate(q.Match(q.Index('subjects_by_user'), 'user-id')),
      q.Lambda('subject', q.Get(q.Ref(q.Collection('subjects'), q.Select(['ref'], q.Var('subject')))))
    )
  );
  return subjects.data;
};

export const getExams = async () => {
  const exams = await faunaClient.query(
    q.Map(
      q.Paginate(q.Match(q.Index('exams_by_user'), 'user-id')),
      q.Lambda('exam', q.Get(q.Ref(q.Collection('exams'), q.Select(['ref'], q.Var('exam')))))
    )
  );
  return exams.data;
};

export const getSchedule = async () => {
  const schedule = await faunaClient.query(
    q.Map(
      q.Paginate(q.Match(q.Index('schedule_by_user'), 'user-id')),
      q.Lambda('schedule', q.Get(q.Ref(q.Collection('schedule'), q.Select(['ref'], q.Var('schedule')))))
    )
  );
  return schedule.data;
};

export const addSubject = async (subject) => {
  const newSubject = await faunaClient.query(
    q.Create(q.Collection('subjects'), {
      data: subject,
    })
  );
  return newSubject;
};

export const addExam = async (exam) => {
  const newExam = await faunaClient.query(
    q.Create(q.Collection('exams'), {
      data: exam,
    })
  );
  return newExam;
};
