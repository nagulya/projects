const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.get("/", (req , res) => {
    res.send("nagulya is completed her work");
});

app.get("/products", async (req , res) => {
    try {
        const productData = await prisma.product.findMany();

        res.status(200).json({
            message: "successfully products fetched data",
            data: productData,
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "internal server error",
            error: error.message, 
        });
    }
});


app.get("/product/:product_id", async (req , res) => {
    try {
        const { product_id } = req.params;

        const productDetailData = await prisma.product.findUnique({
            where: {
                product_id: product_id,
            },
        });

        res.status(200).json({
            message: "data fetched",
            data: productDetailData
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "internal server error",
            error: error.message
        });
           } 
    });

    const PORT = 5000;
     app.listen(PORT, () => { 
        console.log("nagulya is started to work");

      });