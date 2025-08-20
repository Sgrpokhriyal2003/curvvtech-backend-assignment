import dotenv from 'dotenv'
dotenv.config()
import app from './app.js'
import connectDB from './config/db.js'


const PORT = process.env.PORT

connectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on http://localhost:${PORT}`)
    })
})
.catch((error) => {
    console.log(error.message)
})
import './jobs/deviceReset.js'

