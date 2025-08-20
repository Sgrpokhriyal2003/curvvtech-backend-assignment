import Device from '../models/device.model.js'

export const registerDevice = async(req, res) => {
    try{
        const {name, type, status} = req.body
        
        if(!name || !status || !type){
            return res.status(400).json({
                success: false,
                message: 'all fields are required!'
            })
        }

        const newDevice = await Device.create({
            name,
            type,
            status,
            owner_id: req.user.id,
        })

        res.status(201).json({
            success: true,
            device:{
                _id: newDevice._id,
                name: newDevice.name,
                type: newDevice.type,
                status: newDevice.status,
                last_active_at: newDevice.last_active_at,
                owner_id: newDevice.owner_id
            }
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getAllDevices = async(req, res) => {
    try{
        const {type, status} = req.query
        const existDevice = await Device.find({})
        if(!existDevice){
            return res.status(404).json({
                success: false,
                message: "devices does not exists"
            })
        }

        const filter = {
            owner_id: req.user.id
        }

        if(type){
            filter.type = type
        }
        if(status){
            filter.status = status
        }

        const devices = await Device.find(filter)
        res.status(200).json({
            success: true,
            devices
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateDevice = async(req, res) => { 
    try{
        const {id} = req.params
        const updateData = req.body
        
        // Check if device exists and belongs to user
        const device = await Device.findOne({_id: id, owner_id: req.user.id})
        if(!device){
            return res.status(404).json({
                success: false,
                message: "device does not exists with this id or you don't have permission"
            })
        }

        // Only update fields that are provided
        const updateDevice = await Device.findOneAndUpdate(
            {_id: id, owner_id: req.user.id}, 
            updateData, 
            {new: true}
        )

        res.status(200).json({
            success: true,
            updateDevice
        })

    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const deleteDevice = async(req, res) => {
    try{
        const {id} = req.params
        const device = await Device.findOneAndDelete({_id: id, owner_id: req.user.id})
        if(!device){
            return res.status(404).json({
                success: false,
                message: 'device not found'
            })
        }

        res.status(200).json({
            success: true,
            message: "Device deleted successfully!"
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateHeartBeat = async(req, res) => {
    try{
        const {id} = req.params
        const {status} = req.body

        const device = await Device.findOneAndUpdate({
            _id: id,
            owner_id: req.user.id},
            {status: status || "active" , last_active_at: new Date()},
            {new: true}
        )
        if(!device){
            return res.status(404).json({
                success: false,
                message: "device not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Device heartbeat recorded",
            last_active_at: device.last_active_at
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}