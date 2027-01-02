const mongoose = require('mongoose')

const procedureSchema = new mongoose.Schema({
    category: {
        type: String,
        enum: ['Upper Limb', 'Lower Limb', 'Chest', 'Spine', 'Abdomen', 'Skull'],
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    site: {
        type: String,
        required: true,
    },
    caseNumber: {
        type: String,
    },
    technologist: {
        type: String,
    },
    date: {
        type: Date,
        required: true,
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, { timestamps: true })

const Procedure = mongoose.model('Procedure', procedureSchema)

module.exports = Procedure