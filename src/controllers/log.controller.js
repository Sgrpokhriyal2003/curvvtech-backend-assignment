import Log from '../models/log.model.js'
import Device from '../models/device.model.js'
import { success } from 'zod'

export const createLog = async(req, res) => {
    try{
        const {event, value} = req.body
        const {id} = req.params
        if(!event || !value){
            return res.status(400).json({
                success: false,
                message: "event and value field are required!"
            })
        }

        const device = await Device.findOne({_id: id, owner_id: req.user.id})
        if(!device){
            return res.status(404).json({
                success: false,
                message: "Device not found!"
            })
        }

        const log = await Log.create({
            event,
            value,
            device_id: device._id,
        })

        res.status(201).json({
            success: true,
            message: "log created for this device",
            log
        })

    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const fetchLastTenLogs = async(req, res) => {
    try{
        const limit = parseInt(req.query.limit) || 10;
        const device = await Device.findOne({_id: req.params.id, owner_id: req.user.id})
        if(!device){
            return res.status(404).json({
                success: false,
                message: "Device not found!"
            })
        }

        const logs = await Log.find({device_id: device._id}).sort({timestamp: -1}).limit(limit).select("-device_id")
        res.status(200).json({
            success: true,
            logs
        })

    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const aggregateUsage = async(req, res) => {
    try{
        const range = req.query.range || "24h"
        const hours = parseInt(range.replace("h", "")) || 24
        const since = new Date(Date.now() - hours * 60 * 60 * 1000)

        const device = await Device.findOne({_id: req.params.id, owner_id: req.user.id})
        if(!device){
            return res.status(404).json({
                success: false,
                message: "Device not found!"
            })
        }

        const result = await Log.aggregate([
            {$match: {device_id: device._id, timestamp: {$gte: since}}},
            {$group: {_id: "$device_id", total: {$sum: "$value"}}}
        ])

        res.status(200).json({
            success: true,
            device_id: device._id,
            total_units_last_24h: result.length > 0 ? result[0].total : 0
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}