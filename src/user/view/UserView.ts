import { Request, Response } from 'express'

export default class UserView {
    
    readonly getRegister = (_req: Request, res: Response) => {
        res.status(200).render('egister')
    }
}