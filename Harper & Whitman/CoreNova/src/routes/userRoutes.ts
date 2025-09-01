import { Router } from 'express';
import UserController from '../controllers/userController';

const router = Router();
const userController = new UserController();

export const setUserRoutes = (app) => {
    app.use('/api/users', router);
    
    router.post('/', userController.createUser);
    router.get('/:id', userController.getUser);
    // Add more user-related routes as needed
};