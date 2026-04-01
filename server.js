const express = require('express')
const morgan = require('morgan')
const app = express()
const port = 3000


app.use(express.json())
app.use(morgan('dev'))

let books = [
    {title: "1984", author: "George Orwell", id: 1},
    {title: "The Great Gatsby", author: "F. Scott Fitzgerald", id: 2}
];

app.get('/books', (req, res) => {
    res.status(200).json(books);

});
app.get('/books/:id', (req, res) => {

    const book = books.find(b => b.id === +req.params.id);
    if (!book) {
        return res.status(404).json({message: "წიგნი ვერ მოიძებნა"});
    }
    res.status(200).json(book);
});

app.post('/books', (req, res) => {
    const {title, author} = req.body;

    const newBook = {
        id: books.length + 1, title, author
    };
    books.push(newBook);
    res.status(201).json(newBook);

})
app.delete('/books/:id', (req, res) => {
    const bookId = Number(req.params.id);

    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
        return res.status(404).json({ message: "წიგნი ვერ მოიძებნა, შესაბამისად ვერ წაიშლება" });
    }

    books = books.filter(b => b.id !== bookId);

    res.status(200).json({
        message: `წიგნი ID-ით ${bookId} წარმატებით წაიშალა`,
        remainingBooks: books
    });
});


    app.listen(port, () => {
        console.log(`Books API უსმენს პორტს: ${port}`);
    });