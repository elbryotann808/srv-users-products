import type { Request, Response } from "express";
import { prisma } from "../db";

export async function createProducts(req: Request, res: Response) {
  try {
    const { name, description, priceCent, category, image } = req.body;
    if (!name || !description || !priceCent || !priceCent || !category || !image)
      res.status(401).json({ message: "All fields are required" });

    const number = Number(priceCent)
    console.log(typeof number);
    
    // console.log(typeof(priceCent));
    
    // const number = Number()
    const quety = await prisma.products.create({ data: { name, description, priceCent, category, image } });
    const data = quety;
    console.log(data);
    res.status(201).json({ message: data });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal error server" });
  }
}
