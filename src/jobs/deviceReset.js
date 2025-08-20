import cron from 'node-cron'
import Device from '../models/device.model.js'

//run every hour 
cron.schedule("0 * * * *", async() => {
    try{
        const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000) //24 hours ago
        const result = await Device.updateMany(
            {last_active_at: {$lt: cutoff}, status: "active"},
            {$set: {status: "inactive"}}
        )

        if(result.modifiedCount > 0){
            console.log(`deactivated ${result.modifiedCount} devices`)
        }
    }
    catch(error){
        console.error("error in deactivate device job: ", error.message)
    }
})