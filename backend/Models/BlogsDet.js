const mongoose = require('mongoose');
const { Schema } = mongoose;

const blogsSchema = new Schema({
    title:{
        type: String,
        required : true,
    },
    slug: String,
    summary: {
        type: String,
        required : true
    },
    tags: {
        type: [String]
    },
    timestamp:{
        type: Date,
        default: Date.now
    },
    updatedOn :{
        type: Date,
        deafult : Date.now
    }
})