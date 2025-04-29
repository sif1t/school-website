const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// @route   GET /api/students
// @desc    Get all students
// @access  Admin only (will add auth middleware later)
router.get('/', async (req, res) => {
    try {
        const students = Student.findAll();
        res.json(students);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/students/:id
// @desc    Get student by ID
// @access  Admin only (will add auth middleware later)
router.get('/:id', async (req, res) => {
    try {
        const student = Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ msg: 'Student not found' });
        }

        res.json(student);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/students
// @desc    Create or update student admission data
// @access  Public (for admission form submission)
router.post('/', async (req, res) => {
    try {
        const student = Student.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/students/:id
// @desc    Update student admission information
// @access  Admin only (will add auth middleware later)
router.put('/:id', async (req, res) => {
    try {
        const student = Student.updateById(req.params.id, req.body);

        if (!student) {
            return res.status(404).json({ msg: 'Student not found' });
        }

        res.json(student);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/students/:id/status
// @desc    Update student application status
// @access  Admin only (will add auth middleware later)
router.put('/:id/status', async (req, res) => {
    const { applicationStatus } = req.body;

    try {
        const student = Student.updateById(req.params.id, { applicationStatus });

        if (!student) {
            return res.status(404).json({ msg: 'Student not found' });
        }

        res.json(student);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE /api/students/:id
// @desc    Delete a student record
// @access  Admin only (will add auth middleware later)
router.delete('/:id', async (req, res) => {
    try {
        const success = Student.deleteById(req.params.id);

        if (!success) {
            return res.status(404).json({ msg: 'Student not found' });
        }

        res.json({ msg: 'Student removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;