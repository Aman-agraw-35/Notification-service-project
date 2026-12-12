import 'dotenv/config'
import express from 'express' ; 
import cors from 'cors';
const app = express();
import notificationRoutes from './routes/notifications'


app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use(express.json())

app.get('/api/health', (req,res) => {
    res.json({message : 'Server is running'})
})
app.use('/api/notifications', notificationRoutes);
const port = 3000 ;

app.listen(port, ()=>{
    console.log(`Server is on prot ${port}`) ; 
})