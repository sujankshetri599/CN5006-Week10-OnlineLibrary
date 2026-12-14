let mongoose = require('mongoose')

// schema: the structure of one book
const BookScheme = new mongoose.Schema({
    booktitle: {
        type: String,
        required: true
    },
    PubYear: Number,
    author: String,
    Topic: String,
    formate: String
})

// model name, schema, collection name
module.exports = mongoose.model('bookmodel', BookScheme, 'BookCollection2')
