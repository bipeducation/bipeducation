import type { PoolConnection, ResultSetHeader } from "mysql2/promise";
import { starterCourses } from "@/lib/courses";

type Step = string | ((c: PoolConnection) => Promise<void>);

// Each entry runs once, in order, the first time a new version of the site starts.
// Never edit an entry that has gone live. Add a new one to the end instead.
export const migrations: Step[][] = [
  [
    `CREATE TABLE users (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(80) NOT NULL,
      email VARCHAR(190) NOT NULL UNIQUE,
      password VARCHAR(255) NULL,
      role ENUM('student','admin') NOT NULL DEFAULT 'student',
      created_at DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()))`,
    `CREATE TABLE sessions (
      token CHAR(64) PRIMARY KEY,
      user_id INT UNSIGNED NOT NULL,
      expires_at DATETIME NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)`,
    // One-time links for choosing a password: sign-up, invitation and reset.
    `CREATE TABLE password_links (
      token CHAR(64) PRIMARY KEY,
      user_id INT UNSIGNED NOT NULL,
      expires_at DATETIME NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)`,
    `CREATE TABLE attempts (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      who VARCHAR(220) NOT NULL,
      at DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
      INDEX (who, at))`,
    `CREATE TABLE courses (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(100) NOT NULL UNIQUE,
      title VARCHAR(200) NOT NULL,
      summary TEXT NOT NULL,
      outcomes TEXT NOT NULL,
      audience TEXT NOT NULL,
      price INT UNSIGNED NULL,
      published BOOLEAN NOT NULL DEFAULT FALSE)`,
    `CREATE TABLE topics (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      course_id INT UNSIGNED NOT NULL,
      title VARCHAR(200) NOT NULL,
      summary TEXT NOT NULL,
      position INT NOT NULL,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE)`,
    `CREATE TABLE lessons (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      topic_id INT UNSIGNED NOT NULL,
      kind ENUM('lesson','quiz') NOT NULL,
      title VARCHAR(200) NOT NULL,
      minutes INT UNSIGNED NULL,
      video VARCHAR(500) NOT NULL DEFAULT '',
      body MEDIUMTEXT NOT NULL,
      pass_mark TINYINT UNSIGNED NOT NULL DEFAULT 60,
      position INT NOT NULL,
      FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE)`,
    `CREATE TABLE files (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      lesson_id INT UNSIGNED NOT NULL,
      name VARCHAR(200) NOT NULL,
      size INT UNSIGNED NOT NULL,
      data LONGBLOB NOT NULL,
      FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE)`,
    `CREATE TABLE questions (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      lesson_id INT UNSIGNED NOT NULL,
      text TEXT NOT NULL,
      options JSON NOT NULL,
      answer TINYINT UNSIGNED NOT NULL,
      explanation TEXT NOT NULL,
      FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE)`,
    `CREATE TABLE enrolments (
      user_id INT UNSIGNED NOT NULL,
      course_id INT UNSIGNED NOT NULL,
      created_at DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
      PRIMARY KEY (user_id, course_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE)`,
    `CREATE TABLE progress (
      user_id INT UNSIGNED NOT NULL,
      lesson_id INT UNSIGNED NOT NULL,
      done BOOLEAN NOT NULL DEFAULT FALSE,
      score TINYINT UNSIGNED NULL,
      PRIMARY KEY (user_id, lesson_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE)`,
    // Kept for the accounts even if the student or course is deleted later.
    `CREATE TABLE payments (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      stripe_session VARCHAR(190) NOT NULL UNIQUE,
      user_id INT UNSIGNED NULL,
      course_id INT UNSIGNED NULL,
      course_title VARCHAR(200) NOT NULL,
      amount INT UNSIGNED NOT NULL,
      created_at DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL)`,
    addStarterCourses,
  ],
];

async function addStarterCourses(c: PoolConnection) {
  const insert = async (sql: string, values: (string | number | boolean | null)[]) =>
    (await c.execute<ResultSetHeader>(sql, values))[0].insertId;
  for (const course of starterCourses) {
    const courseId = await insert(
      "INSERT INTO courses (slug, title, summary, outcomes, audience, price, published) VALUES (?, ?, ?, ?, ?, ?, TRUE)",
      [course.slug, course.title, course.summary, course.outcomes.join("\n"), course.audience.join("\n"), course.price],
    );
    for (const [i, t] of course.topics.entries()) {
      const topicId = await insert("INSERT INTO topics (course_id, title, summary, position) VALUES (?, ?, ?, ?)", [courseId, t.title, t.summary, i]);
      for (const [j, l] of t.lessons.entries())
        await insert("INSERT INTO lessons (topic_id, kind, title, minutes, body, position) VALUES (?, ?, ?, ?, ?, ?)", [topicId, l.kind, l.title, l.minutes, l.body, j]);
    }
  }
}
