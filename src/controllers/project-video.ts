import { Request, Response } from "express";

export const getVideoProject = (req: Request, res: Response) => {
   const video: any = req.params.video;
   const viewHeader:boolean = false;
   const viewFooter:boolean = false;

   res.render('project-video', {
    video, viewHeader, viewFooter
   });
}