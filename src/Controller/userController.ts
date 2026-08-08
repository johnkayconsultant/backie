import { Request,Response } from "express"


export const user = (req:Request, res:Response) => {
    res.json({"message":"i love johnkay constultant"})
}