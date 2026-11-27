import bcrypt from 'bcryptjs';
import {addUser} from '../models/user-model.js';

const postUser = async (req, res) => {
  const newUser = req.body;
  // set default user_level to normal user
  newUser.user_level_id = 2;
  // hash password
  newUser.password = await bcrypt.hash(newUser.password, 10);
  const user_id = await addUser(newUser);
  res.status(201).json({message: 'New user added.', user_id});
};

export {postUser};
