import express from 'express';
import {postUser} from '../controllers/user-controller.js';
import {body} from 'express-validator';
import {validationErrors} from '../middlewares/error-handlers.js';

const userRouter = express.Router();

userRouter
  .route('/')
  /**
   * @api {post} /user/ Registration
   * @apiVersion 1.0.0
   * @apiName PostRegister
   * @apiGroup User
   * @apiPermission all
   *
   * @apiDescription Create a new user.
   *
   * @apiBody {String} username Username of the user.
   * @apiBody {String} email Email address of the user.
   * @apiBody {String} password Password of the user.
   *
   * @apiParamExample {json} Request-Example:
   *    {
   *      "username": "johnd",
   *      "email": "johnd@example.com",
   *      "password": "examplepass"
   *    }
   *
   * @apiSuccess (Success 201 Created) {String} message Success message
   * @apiSuccess (Success 201 Created) {Number} user_id If of the created user.
   *
   * @apiSuccessExample Success-Response:
   * HTTP/1.1 201 Created
   * {
   *   "message": "New user added."
   *   "user_id": 1
   * }
   *
   */
  .post(
    body('username')
      .trim()
      .isLength({min: 3, max: 16})
      .withMessage('must be at least 3 chars long'),
    body('password').trim().isLength({min: 5}),
    body('email')
      .isEmail()
      .withMessage('Must be valid email address.')
      .custom((content) => {
        // console.log('email value for custom validator', content)
        // palautusarvo true hyväksyy, false lisää validointivirheen
        return true;
      })
      .withMessage('custom validation failed'),
    validationErrors,
    postUser,
  );

export default userRouter;
