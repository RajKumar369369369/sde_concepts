import express, { Request, Response } from 'express';
import cors from 'cors';
import type { Employee } from '@employee-portal/shared';
import { employeeArraySchema, employeeCreateSchema } from '@employee-portal/shared';
import { initDb, getEmployees, createEmployee } from './db.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.get('/hello', (req: Request, res: Response) => {
  res.json({ message: 'Hello from backend' });
});

app.get('/employees', async (req: Request, res: Response) => {
  try {
    const employees = await getEmployees();
    const result = employeeArraySchema.safeParse(employees);

    if (!result.success) {
      return res.status(500).json({ error: 'Stored employee data is invalid' });
    }

    res.json(result.data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to load employees' });
  }
});

app.post('/employees', async (req: Request, res: Response) => {
  const result = employeeCreateSchema.safeParse(req.body);

  if (!result.success) {
    const message = result.error.errors
      .map((error) => `${error.path.join('.')}: ${error.message}`)
      .join(', ');

    return res.status(400).json({ error: message });
  }

  try {
    const newEmployee = await createEmployee(result.data);
    res.status(201).json(newEmployee);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create employee' });
  }
});

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database initialization failed:', error);
    process.exit(1);
  });
