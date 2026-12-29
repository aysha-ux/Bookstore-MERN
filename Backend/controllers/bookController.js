const books = require('../models/bookModel')

// add book
exports.addBookController = async (req, res) => {
  console.log("Inside add Book Controller");
  try {
    const { title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category } = req.body
    const uploadImages = req.files?.map(item => item.filename) || []
    const sellerMail = req.payload

    const existingBook = await books.findOne({ title, sellerMail })
    if (existingBook) {
      res.status(409).json("Book already exists..operation denied")
    } else {
      const newBook = await books.create({
        title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages, sellerMail
      })
      res.status(201).json(newBook)
    }
  } catch (error) {
    console.log(error)
    res.status(500).json(error)
  }
}