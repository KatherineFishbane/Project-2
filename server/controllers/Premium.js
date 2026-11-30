
const models = require('../models');
const Account = models.Account;
const Discussion = models.Premium;

const premiumPage = async (req, res) => {
    return res.render('premium');
};

const notPremiumPage = async (req, res) => {
    return res.render('notPremium');
};

//change Premium status
const setPremium = async (req, res) => {
    const hasPremium = req.body.hasPremium;

    if (typeof hasPremium !== 'boolean') {
        return res.status(400).json({ error: 'Invalid premium status!' });
    }

    try {
        const account = await Account.findById(req.session.account._id);

        if (!account) {
            return res.status(404).json({ error: 'Account not found!' });
        }

        account.hasPremium = hasPremium;
        await account.save();

        req.session.account = Account.toAPI(account);

        return res.json({
            redirect: hasPremium ? '/premium' : '/account'
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: 'Error updating premium status!' });
    }
};

const getDiscussions = async (req, res) => {
    try {
        const discussions = await Discussion.find().sort({ createdDate: -1 }).populate('owner', 'displayName').populate('replies.owner', 'displayName').lean().exec();

        return res.json({ discussions });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            error: 'Error retrieving discussions!'
        });
    }
};


// Create a new discussion
const createDiscussion = async (req, res) => {
    const title = req.body.title;
    const content = req.body.content;

    if (!req.body.title || !req.body.content) {
        return res.status(400).json({
            error: 'Title and content are required!'
        });
    }

    const discussionData = {
        title,
        content,
        owner: req.session.account._id
    };

    try {
        const newDiscussion = new Discussion(discussionData);

        await newDiscussion.save();

        return res.status(201).json({
            message: 'Discussion created successfully!',
            discussion: newDiscussion
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            error: 'Error creating discussion!'
        });
    }
};


// Add a reply to an existing discussion
const addReply = async (req, res) => {
    const content = req.body.content;
    const discussionId = req.params.id;

    if (!req.body.content) {
        return res.status(400).json({
            error: 'reply is required!'
        });
    }

    //apply the reply to the write discussion topic
    try {
        const discussion = await Discussion.findById(discussionId);
        //if cant find the discussion send an error
        if (!discussion) {
            return res.status(404).json({
                error: 'Discussion error'
            });
        }
        //otherwise add the reply to the discussion
        discussion.replies.push({
            content,
            owner: req.session.account._id
        });

        await discussion.save();

        return res.status(201).json({
            message: 'Reply added sucessfully!'
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            error: 'Error'
        });
    }
};

module.exports = {
    premiumPage,
    notPremiumPage,
    setPremium,
    getDiscussions,
    createDiscussion,
    addReply
};
