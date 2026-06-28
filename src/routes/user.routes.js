const express = require('express');
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validate.middleware');
const { idOnlySchema } = require('../validators/resource.validator');
const { createUserSchema, updateUserSchema } = require('../validators/user.validator');

const router = express.Router();

router.use(authenticate);
router.get('/', userController.list);
router.get('/:id', validate(idOnlySchema), userController.get);
router.post('/', validate(createUserSchema), userController.create);
router.put('/:id', validate(updateUserSchema), userController.update);
router.delete('/:id', validate(idOnlySchema), userController.remove);

module.exports = router;
