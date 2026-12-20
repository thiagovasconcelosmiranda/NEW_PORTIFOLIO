import { Router } from "express";
import * as homeController  from '../controllers/home';
import * as videoProjectController from '../controllers/project-video';
import * as ProjectDescriptionController from '../controllers/project-description';

export const router = Router();

router.get('/', homeController.home);
router.get('/projeto/video/:video', videoProjectController.getVideoProject);
router.get('/projeto/:id', ProjectDescriptionController.getDescriptionProject);
