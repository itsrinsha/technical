const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const staticData = require('../data/staticData');

router.use(verifyToken);

router.get('/attendance', (req, res) => {
  res.json(staticData.attendance);
});

router.get('/schedule', (req, res) => {
  res.json(staticData.schedule);
});

router.get('/salary', (req, res) => {
  res.json(staticData.salary);
});

router.get('/performance', (req, res) => {
  res.json(staticData.performance);
});

router.get('/reports', (req, res) => {
  res.json(staticData.reports);
});

router.get('/info', (req, res) => {
  res.json(staticData.info);
});

module.exports = router;
