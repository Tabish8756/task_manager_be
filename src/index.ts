import express from 'express';
import connectDB from './db/init';
import router  from './routes/user-routes';
import projectRouter from './routes/project-route';
import taskRouter from './routes/task';
import cors from 'cors';


const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());
connectDB();
app.use('/api/user', router);
app.use('/api/project', projectRouter);
app.use('/api/task', taskRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})