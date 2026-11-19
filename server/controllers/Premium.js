
const models = require('../models');
const Account = models.Account;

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

module.exports = {
    premiumPage,
    notPremiumPage,
    setPremium
};
