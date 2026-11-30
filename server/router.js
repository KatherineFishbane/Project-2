const controllers = require('./controllers');
const mid = require('./middleware');
const router = (app) => {
    app.get('/getPosts', mid.requiresLogin, controllers.Post.getPosts);
    app.get('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);
    app.post('/login', mid.requiresSecure, mid.requiresLogout, controllers.Account.login);
    app.get('/getUserPosts', mid.requiresLogin, controllers.Post.getUserPosts);


    app.post('/signup', mid.requiresSecure, mid.requiresLogout, controllers.Account.signup);

    app.get('/logout', mid.requiresLogin, controllers.Account.logout);
    app.get('/maker', mid.requiresLogin, controllers.Post.makerPage);
    app.post('/maker', mid.requiresLogin, controllers.Post.makePost);
    app.get('/account', mid.requiresLogin, controllers.Post.accountPage);
    app.get('/getAccount', mid.requiresLogin, controllers.Account.getAccount);

    //Premium
    app.get('/premium', mid.requiresLogin, mid.requiresPremium, controllers.Premium.premiumPage);
    app.get('/notPremium', mid.requiresLogin, controllers.Premium.notPremiumPage);
    app.post('/premium', mid.requiresLogin, controllers.Premium.setPremium);
    app.get('/getDiscussions',mid.requiresLogin,mid.requiresPremium,controllers.Premium.getDiscussions);
    app.post('/createDiscussion',mid.requiresLogin,mid.requiresPremium,controllers.Premium.createDiscussion);

    //reply to specific discussion: https://expressjs.com/en/5x/api/router/
    app.post('/discussion/:id/reply',mid.requiresLogin,mid.requiresPremium,controllers.Premium.addReply);


    //Password reset
    app.get('/getSecurityQuestion', mid.requiresLogin, controllers.Account.getSecurityQuestion);
    app.post('/changePassword', mid.requiresLogin, controllers.Account.changePassword);
    app.post('/resetPassword', mid.requiresLogin, controllers.Account.resetPassword);
    
    app.get('/', mid.requiresSecure, mid.requiresLogout, controllers.Account.loginPage);

    app.use(controllers.notFound.notFoundPage);

    
};

module.exports = router;