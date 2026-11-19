
const helper = require('./helper.js');
const React = require('react');
const { createRoot } = require('react-dom/client');

const NotPremium = () => {
    const handlePremium = () => {
        helper.hideError();
        helper.sendPost('/premium', { hasPremium: true });
    };

    return (
        <div className="notPremium">
            <button onClick={handlePremium}> 
                Become a Premium Member!
            </button>
        </div>
    );
};


const init = () => {
    const root = createRoot(document.getElementById('notPremiumApp'));
    root.render(<NotPremium />);
};

init();
