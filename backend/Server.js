// runs with mongoose v7 and above (async/await, no callbacks)
const express = require("express")
const cors = require('cors')
let Books = require('./booksSchema')
const connectDB = require('./MongodbConnect')

const app = express()

app.use(express.json());
app.use(express.urlencoded({ extended: false }))
app.use(cors());

app.get('/', function (req, res) {
    res.send("This is default")
})

app.get('/about', async function (req, res) {
    const count = await Books.countDocuments()
    res.send("MongoDB, Express, React and Mongoose app. Total books: " + count)
})

// display all books
app.get('/allbooks', async (req, res) => {
    const d = await Books.find();
    return res.json(d)
})

// get one book by id
app.get('/getbook/:id', async (req, res) => {
    try {
        const book = await Books.findById(req.params.id)
        if (book) {
            res.json(book);
        } else {
            res.status(404).json({ error: 'Book not found' })
        }
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
});

// add a book
app.post('/addbooks', function (req, res) {
    console.log("Ref", req.body)
    let newbook = new Books(req.body);
    newbook.save()
        .then(() => {
            res.status(200).json({ 'books': 'book added successfully' });
        })
        .catch(err => {
            res.status(400).send('adding new book failed');
        });
})

// update a book by id
app.post('/updatebook/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const update = {
            booktitle: req.body.booktitle,
            PubYear: req.body.PubYear,
            author: req.body.author,
            Topic: req.body.Topic,
            formate: req.body.formate
        };
        console.log("Update request:", { id, update });

        const updatedBook = await Books.findByIdAndUpdate(
            id,
            { $set: update },
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({ error: 'Book not found' });
        }
        return res.status(200).json({ message: 'Book updated successfully', book: updatedBook });
    } catch (err) {
        return res.status(500).json({ error: 'Failed to update book', details: err.message });
    }
});

// delete a book by id
app.post('/deleteBook/:id', async (req, res) => {
    try {
        const id = req.params.id;
        console.log("Deleting book:", id);
        const deletedBook = await Books.findByIdAndDelete(id);
        if (!deletedBook) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.status(200).send('Book Deleted');
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete book', details: err.message });
    }
});

(async () => {
    await connectDB();
    app.listen(5000, () => console.log('Server running on port 5000'));
})();
