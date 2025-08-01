import User from '../models/User.js';
import { generateToken } from '../utils/jwtToken.js';
import bcrypt from 'bcryptjs';

// Dummy data generation functions
const generateReferralCode = (name) => {
  const namePart = name.toLowerCase().replace(/\s/g, '');
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${namePart}${randomPart}`;
};

const generateDonationAmount = () => {
  return Math.floor(Math.random() * 5000) + 100; // Random amount between 100 and 5100
};

const generateRewards = () => {
  const dummyRewards = [
    'Bronze Contributor',
    'Silver Star',
    'Golden Heart',
    'Community Leader',
  ];
  // Assign a random subset of rewards
  const assignedRewards = dummyRewards.filter(() => Math.random() > 0.5);
  return assignedRewards;
};

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // 1. Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    // 2. Generate dummy data
    const referralCode = generateReferralCode(name);
    const donationsRaised = generateDonationAmount();
    const rewards = generateRewards();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      name,
      email,
      password: hashedPassword,
      referralCode,
      donationsRaised,
      rewards
    });

    // 5. Save the user to the database
    await user.save();

    // 6. Generate JWT token
    const token = generateToken(user);

    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      referralCode: user.referralCode,
      donationsRaised: user.donationsRaised,
      rewards: user.rewards
    };

    res.json({ 
      token,
      user: userData
    })
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid Email or Password' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid Email or Password' });
    }

    // Generate JWT
    const token = generateToken(user);

    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      referralCode: user.referralCode,
      donationsRaised: user.donationsRaised,
      rewards: user.rewards
    };

    res.json({ 
      token,
      user: userData
    })
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
};


export const getLeaderboard = async (req, res) => {
  try {
    // Get top 10 performers by donations
    const leaderboard = await User.find({})
      .sort({ donationsRaised: -1 })
      .limit(10)
      .select('name donationsRaised referralCode rewards');
    
    res.json(leaderboard);
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ message: 'Failed to fetch leaderboard' });
  }
};

export const getTopPerformers = async (req, res) => {
  try {
    // Get top 5 performers for dashboard
    const topPerformers = await User.find({})
      .sort({ donationsRaised: -1 })
      .limit(3)
      .select('name donationsRaised');
    
    res.json(topPerformers);
  } catch (error) {
    console.error('Top performers error:', error);
    res.status(500).json({ message: 'Failed to fetch top performers' });
  }
};