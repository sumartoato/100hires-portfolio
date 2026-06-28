/**
 * @openapi
 * tags:
 *   - name: Auth
 *   - name: Patients
 *   - name: Doctors
 *   - name: Medical Records
 *   - name: Dashboard
 *
 * /health:
 *   get:
 *     summary: Check API health
 *     responses:
 *       200:
 *         description: API is healthy
 *
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, firstName, lastName]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 8
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [ADMIN, DOCTOR, NURSE, STAFF]
 *     responses:
 *       201:
 *         description: User registered
 *
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Authenticate a user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *
 * /patients:
 *   get:
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     summary: List patients
 *     responses:
 *       200:
 *         description: Patient list
 *   post:
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     summary: Create a patient
 *     responses:
 *       201:
 *         description: Patient created
 *
 * /patients/{id}:
 *   get:
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     summary: Get a patient by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Patient details
 *   put:
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     summary: Update a patient
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Patient updated
 *   delete:
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     summary: Delete a patient
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Patient deleted
 *
 * /doctors:
 *   get:
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     summary: List doctors
 *     responses:
 *       200:
 *         description: Doctor list
 *
 * /medical-records:
 *   get:
 *     tags: [Medical Records]
 *     security:
 *       - bearerAuth: []
 *     summary: List medical records
 *     responses:
 *       200:
 *         description: Medical record list
 *
 * /dashboard/summary:
 *   get:
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     summary: Get operational counts
 *     responses:
 *       200:
 *         description: Dashboard summary
 */
