import type { Request, Response } from "express";
import { prisma } from "../db";

// const domain = process.env.DOMAIN

export async function getUser(req: Request, res: Response) {
  try {
    const idString = req.params.id;
    if (!idString)
      return res.status(401).json({ message: "ID user is requiredd" });
    const id = Number(idString);

    const user = await prisma.users.findUnique({
      where: {
        id: id,
      },
    });
    if (!user)
      return res.status(401).json({ message: `The user ID ${id} not exist` });

    const urlAvatar = `http://${req.get("host")}/static/images/avatar/${
      user.avatar
    }`;
    user["avatar"] = urlAvatar;

    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal error server" });
  }
}

export async function getUsers(req: Request, res: Response) {
  try {
    const usersDb = await prisma.users.findMany();
    if (!usersDb)
      return res.status(401).json({ message: "Not exist user yet" });

    const users = usersDb.map((user) => {
      const urlAvatar = `http://${req.get("host")}/static/images/avatar/${
        user.avatar
      }`;
      return {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        avatar: urlAvatar,
      };
    });

    res.status(200).json(users);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal error server" });
  }
}

export async function createUsers(req: Request, res: Response) {
  try {
    const { email, first_name, last_name, avatar } = req.body;
    if (!email || !first_name || !last_name || !avatar)
      return res.status(401).json({ message: "All field are requires" });

    const response = await prisma.users.create({
      data: { email, first_name, last_name, avatar },
    });

    res.status(200).json(response);
  } catch (err) {
    console.log(err);
  }
}

export async function getDate(req: Request, res: Response) {
  const date = await prisma.$queryRaw`SELECT NOW()`;
  res.status(200).json(date);
  console.log(date);
}
