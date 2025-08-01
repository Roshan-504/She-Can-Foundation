import express from 'express';
import { register, login, getTopPerformers, getLeaderboard } from '../controllers/usersController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', register);

// POST /api/auth/login
router.post('/login', login);

router.get('/verify', authenticate, (req, res) => {
  // The authenticate middleware already verified the token
  res.json({user: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      referralCode: req.user.referralCode,
      donationsRaised: req.user.donationsRaised,
      rewards: req.user.rewards
    }});
});

router.get('/top-performers', authenticate, getTopPerformers)

router.get('/leaderboard', authenticate, getLeaderboard)



export default router;