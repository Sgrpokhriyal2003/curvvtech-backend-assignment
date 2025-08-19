import mongoose from 'mongoose'

const deviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "device name is required"],
    },

    type: {
        type: String,
        enum: ["light", "ac", "fan"],
        required: [true, 'device type is required!'],
    },

    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: "inactive",
    },

    last_active_at: {
        type: Date,
        default: null,
    },

    owner_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }
}, {timestamps: true})

const Device = mongoose.model("Device", deviceSchema)
export default Device