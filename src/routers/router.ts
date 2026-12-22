import { Router } from "express";
import * as homeController  from '../controllers/home';
import * as videoProjectController from '../controllers/project-video';
import * as projectDescriptionController from '../controllers/project-description';
import * as pageImageController from  '../controllers/page-image';

export const router = Router();

router.get('/', homeController.home);
router.get('/projeto/video/:video', videoProjectController.getVideoProject);
router.get('/projeto/:id', projectDescriptionController.getDescriptionProject);
router.get('/projeto/image/:name', pageImageController.getPageImage);
