import { Request, Response } from "express";

export const getPageImage = async (req: Request, res: Response) => {
    const name: any = req.params.name;

    if (name === '') {
        return res.redirect(req.get('Referer') || '/');
    }

    const viewHeader: boolean = false;
    const viewFooter: boolean = false;

    res.render('page-image', { viewHeader, viewFooter, name });
}