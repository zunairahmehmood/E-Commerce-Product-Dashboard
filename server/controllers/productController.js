const Product = require("../models/Product")

// ADD PRODUCT

exports.addProduct = async (req, res) => {

    try {

        const newProduct = new Product({

            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            stock: req.body.stock,
            images: [req.file ? req.file.filename : null]

        })

        const savedProduct = await newProduct.save()

        res.json(savedProduct)

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

}


// GET PRODUCTS

exports.getProducts = async (req, res) => {

    try {

        const products = await Product.find()

        res.json(products)

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

}


// DELETE PRODUCT

exports.deleteProduct = async (req, res) => {

    try {

        await Product.findByIdAndDelete(req.params.id)

        res.json({ message: "Product Deleted" })

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

}


// UPDATE PRODUCT

exports.updateProduct = async (req, res) => {

    try {

        const updatedProduct = await Product.findByIdAndUpdate(

            req.params.id,
            req.body,
            { new: true }

        )

        res.json(updatedProduct)

    } catch (error) {

        res.status(500).json({ error: error.message })

    }

}