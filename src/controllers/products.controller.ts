import type { Request, Response } from "express";
import { prisma } from "../db";

export async function getProduct(req: Request, res: Response) {
  try {
    const idString = req.params.id
    if (!idString) 
      return res.status(401).json({nessage: "ID product is required"})
    const id = Number(idString)

    const product = await prisma.products.findUnique({
      where: {
        id: id
      }
    })
    if (!product) 
      return res.status(401).json({ message: `The product ID ${id} not exist` })

    const urlImgProduts = `http://${req.get("host")}/static/images/products/${product.image}`;
    product["image"] = urlImgProduts
    res.status(200).json(product)
  } catch (err) {
    console.error(err)  
    res.status(500).json({ message: "Internal error server" });
  }
}

export async function getProducts(req:Request, res: Response) {
  try {
    const productsDb = await prisma.products.findMany()

    if (!productsDb) 
      return res.status(401).json({ messge: "Not exist produts yet" })

    const products = productsDb.map((product)=>{
      const urlImgProduts = `http://${req.get("host")}/static/images/products/${product.image}`;
      return {
        id: product.id,
        name: product.name, 
        description: product.description, 
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
        category: product.category,
        price: product.price, 
        image: urlImgProduts
      }
    })
    
    res.status(200).json(products)
  } catch (err) {
    console.error(err)
  }
}

export async function createProducts(req: Request, res: Response) {
  try {
    const { name, description, priceCent, category, image } = req.body;
    if (!name || !description || !priceCent || !category || !image)
      res.status(401).json({ message: "All fields are required" });

    const price = Number(priceCent)
     if (!Number.isInteger(price) || price < 0) {
      return res
        .status(400)
        .json({ message: "priceCent must be a non-negative integer" });
    }

    const quety = await prisma.products.create({ data: { name, description, price, category, image } });
    const data = quety;
    console.log(data);
    res.status(201).json({ message: "Product created" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal error server" });
  }
}
