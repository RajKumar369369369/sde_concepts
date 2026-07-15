import { Pool } from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not defined in environment variables')
}

const pool = new Pool({
  connectionString: databaseUrl,
})

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      name TEXT NOT NULL,
      department TEXT NOT NULL,
      salary NUMERIC NOT NULL
    )
  `)
}

interface EmployeeRow extends Record<string, unknown> {
  id: number
  name: string
  department: string
  salary: string | number
}

export async function getEmployees() {
  const result = await pool.query<EmployeeRow>(
    'SELECT id, name, department, salary FROM employees ORDER BY id',
  )

  return result.rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    department: String(row.department),
    salary: Number(row.salary),
  }))
}

export async function createEmployee(data: { name: string; department: string; salary: number }) {
  const result = await pool.query<EmployeeRow>(
    'INSERT INTO employees (name, department, salary) VALUES ($1, $2, $3) RETURNING id, name, department, salary',
    [data.name, data.department, data.salary],
  )

  const row = result.rows[0]
  return {
    id: Number(row.id),
    name: String(row.name),
    department: String(row.department),
    salary: Number(row.salary),
  }
}
