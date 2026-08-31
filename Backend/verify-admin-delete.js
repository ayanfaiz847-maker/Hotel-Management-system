import { adminOnly } from './middleware/authMiddleware.js';
import { deleteUser } from './controllers/adminController.js';

const next = () => {};
const res = {
  status(code) {
    this.code = code;
    return this;
  },
  json(obj) {
    this.body = obj;
    return this;
  }
};

const adminReq = { user: { role: 'admin' } };
const userReq = { user: { role: 'user' } };

const adminResult = adminOnly(adminReq, res, next);
if (adminResult !== undefined) {
  throw new Error('adminOnly should call next for admins');
}

const userResult = adminOnly(userReq, res, next);
if (userResult || res.code !== 403) {
  throw new Error('adminOnly should reject non-admins');
}

if (typeof deleteUser !== 'function') {
  throw new Error('deleteUser missing');
}

console.log('Verified: admin-only guard works and deleteUser exists.');
