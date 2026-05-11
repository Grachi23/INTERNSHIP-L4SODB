const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'Please provide a name for this item.'],
    },
    description:{
        type: String,
        required: [true, 'Please provide a description for this item.'],
    },
    price: {
        type: Number,
        required: [true, 'Please provide a price for this item.'],
        min: [0, 'Price cannot be negative.']
    }, 
}, {
        timestamps: true
    },
);

const Item = mongoose.model('Item', itemSchema);
module.exports = Item;