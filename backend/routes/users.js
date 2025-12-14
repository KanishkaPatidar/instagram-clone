const router = require('express').Router();
const User = require('../models/User');
const verifyToken = require('../middleware/verifyToken');

// GET USER (By ID or Username)
router.get('/', async (req, res) => {
    const userId = req.query.userId;
    const username = req.query.username;
    try {
        const user = userId 
            ? await User.findById(userId) 
            : await User.findOne({ username: username });
            
        const { password, ...other } = user._doc;
        res.status(200).json(other);
    } catch (err) {
        res.status(500).json(err);
    }
});

//  FOLLOW A USER
router.put('/:id/follow', verifyToken, async (req, res) => {

    if (req.user.id !== req.params.id) {
        try {
            const userToFollow = await User.findById(req.params.id);
            const currentUser = await User.findById(req.user.id);

            if (!userToFollow.followers.includes(req.user.id)) {
                await userToFollow.updateOne({ $push: { followers: req.user.id } });
                
                await currentUser.updateOne({ $push: { following: req.params.id } });
                
                res.status(200).json("User has been followed");
            } else {
                res.status(403).json("You already follow this user");
            }
        } catch (err) {
            res.status(500).json(err);
        }
    } else {
        res.status(403).json("You cannot follow yourself");
    }
});

// UNFOLLOW A USER
router.put('/:id/unfollow', verifyToken, async (req, res) => {
    if (req.user.id !== req.params.id) {
        try {
            const userToUnfollow = await User.findById(req.params.id);
            const currentUser = await User.findById(req.user.id);

            if (userToUnfollow.followers.includes(req.user.id)) {
                await userToUnfollow.updateOne({ $pull: { followers: req.user.id } });
                
                await currentUser.updateOne({ $pull: { following: req.params.id } });
                
                res.status(200).json("User has been unfollowed");
            } else {
                res.status(403).json("You don't follow this user");
            }
        } catch (err) {
            res.status(500).json(err);
        }
    } else {
        res.status(403).json("You cannot unfollow yourself");
    }
});

module.exports = router;