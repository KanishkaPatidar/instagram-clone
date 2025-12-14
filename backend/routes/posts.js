const router = require('express').Router();
const Post = require('../models/Post');
const User = require('../models/User');
const verifyToken = require('../middleware/verifyToken');

// CREATE A POST
router.post('/', verifyToken, async (req, res) => {
    const newPost = new Post({
        ...req.body,       
        owner: req.user.id 
    });

    try {
        const savedPost = await newPost.save();
        res.status(200).json(savedPost);
    } catch (err) {
        res.status(500).json(err);
    }
});

// DELETE POST
router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (post.owner.toString() === req.user.id) {
            await post.deleteOne(); 
            res.status(200).json("The post has been deleted");
        } else {
            res.status(403).json("You can only delete your post");
        }
    } catch (err) {
        res.status(500).json(err);
    }
});

//  GET FEED (Posts from followed users + own posts)
router.get('/feed/all', verifyToken, async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id);
        
        const feedPosts = await Post.find({
            owner: { $in: [...currentUser.following, currentUser._id] }
        }).sort({ createdAt: -1 }) 
          .populate("owner", "username email"); 

        res.status(200).json(feedPosts);
    } catch (err) {
        res.status(500).json(err);
    }
});

// LIKE / UNLIKE A POST
router.put('/:id/like', verifyToken, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post.likes.includes(req.user.id)) {
           
            await post.updateOne({ $push: { likes: req.user.id } });
            res.status(200).json("The post has been liked");
        } else {
         
            await post.updateOne({ $pull: { likes: req.user.id } });
            res.status(200).json("The post has been unliked");
        }
    } catch (err) {
        res.status(500).json(err);
    }
});

// ADD A COMMENT
router.post('/:id/comment', verifyToken, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        
        const newComment = {
            user: req.user.id,
            text: req.body.text,
            username: req.user.username 
        };

        await post.updateOne({ $push: { comments: newComment } });
        res.status(200).json("Comment added");
    } catch (err) {
        res.status(500).json(err);
    }
});

// GET USER'S ALL POSTS (For Profile Page)
router.get("/profile/:username", async (req, res) => {
    try {
      const user = await User.findOne({ username: req.params.username });
      const posts = await Post.find({ owner: user._id }).populate("owner", "username email");
      res.status(200).json(posts);
    } catch (err) {
      res.status(500).json(err);
    }
});

module.exports = router;