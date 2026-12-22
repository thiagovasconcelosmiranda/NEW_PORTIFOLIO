import { Request, Response } from "express";


export const getDescriptionProject = (req: Request, res: Response) => {
    const id: any = req.params.id;

    if (!/^\d+$/.test(id)) {
        return res.redirect(req.get('Referer') || '/');
    }

    const viewHeader: boolean = false;
    const viewFooter: boolean = false;

    res.render('project-description', { id, viewHeader, viewFooter });
}

