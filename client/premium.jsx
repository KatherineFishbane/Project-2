
const helper = require('./helper.js');
const React = require('react');
const { useState, useEffect } = React;
const { createRoot } = require('react-dom/client');

//Makes discussion post
const handleDiscussion = (e, onDiscussionAdded) => {
    e.preventDefault();
    helper.hideError();

    const title = e.target.querySelector('#discussionTitle').value;
    const content = e.target.querySelector('#discussionContent').value;

    if (!title || !content) {
        helper.handleError('All Fields are required!');
        return false;
    }

    helper.sendPost('/createDiscussion', { title, content }, onDiscussionAdded);
    return false;
};

//Allows user to submit info for premium posts
const DiscussionForm = (props) => {
    return (
        <form id="discussionForm" onSubmit={(e) => handleDiscussion(e, props.triggerReload)} name="discussionForm" action="/createDiscussion" method="POST" className="postForm">
            <h2>Start a discussion</h2>

            <label htmlFor="discussionTitle">Title</label>
            <input id="discussionTitle" type="text" name="title" placeholder="Whats on your mind?" maxLength="150"/>

            <label htmlFor="discussionContent">Body</label>
            <textarea id="discussionContent" name="content" placeholder="..." rows="4" maxLength="2000"/>
            <input className="makePostSubmit" type="submit" value="Post Discussion"/>
        </form>
    );
};

//Handles replies to discussion posts
const handleReply = (e, discussionId, onReplyAdded) => {
    e.preventDefault();
    helper.hideError();

    const content = e.target.querySelector('textarea').value;

    if (!content) {
        helper.handleError('Please write a reply first!');
        return false;
    }

    helper.sendPost(`/discussion/${discussionId}/reply`,{ content },onReplyAdded);

    e.target.reset();
    return false;
};


const ReplyForm = (props) => {
    return (
        <form className="replyForm" onSubmit={(e) => handleReply( e, props.discussionId, props.triggerReload)}>
            <label htmlFor={`reply-${props.discussionId}`}>Reply</label>

            <textarea id={`reply-${props.discussionId}`} placeholder="..." rows="2" maxLength="1000"/>

            <input className="makePostSubmit" type="submit" value="Reply"/>
        </form>
    );
};

// list of discussions and their replies
const DiscussionList = (props) => {
    const [discussions, setDiscussions] = useState([]);

    useEffect(() => {
        const loadDiscussionsFromServer = async () => {
            try {
                const response = await fetch('/getDiscussions');
                const data = await response.json();

                if (!response.ok) {
                    helper.handleError(data.error || 'Error getting discussions');
                    return;
                }

                setDiscussions(data.discussions);
            } catch (err) {
                helper.handleError('Error loading discussions!');
            }
        };

        loadDiscussionsFromServer();
    }, [props.reloadDiscussions]);

    if (discussions.length === 0) {
        return (
            <div className="postList">
                <h3 className="emptyPost">No Discussions Yet!</h3>
                <p>Be the first to start a conversation</p>
            </div>
        );
    }

    const discussionNodes = discussions.map(discussion => (
        <div key={discussion._id} className="post reviewCard">
            <h3 className="discTitle">{discussion.title}</h3>

            <p className="discContent">{discussion.content}</p>

            <p className="postOwner">
                Posted by: {discussion.owner?.displayName || 'Unknown'}
            </p>

            <div className="replies">
                <h4>Replies ({discussion.replies?.length || 0})</h4>

                {discussion.replies?.map(reply => (
                    <div key={reply._id} className="replyCard">
                        <p>{reply.content}</p>

                        <p className="postOwner">
                            {reply.owner?.displayName || 'Unknown'}
                        </p>

                    </div>
                ))}
            </div>

            <ReplyForm
                discussionId={discussion._id}
                triggerReload={props.triggerReload}
            />
        </div>
    ));

    return (
        <div className="postList">
            <h2>Community Discussions</h2>
            {discussionNodes}
        </div>
    );
};


const App = () => {
    const [reloadDiscussions, setReloadDiscussions] = useState(false);

    return (
        <div>
            <div id="makePost">
                <h1>Premium</h1>
                <p>A page for music discussions!</p>

                <DiscussionForm
                    triggerReload={() => setReloadDiscussions(!reloadDiscussions)}
                />
            </div>

            <div id="posts">
                <DiscussionList
                    reloadDiscussions={reloadDiscussions}
                    triggerReload={() => setReloadDiscussions(!reloadDiscussions)}
                />
            </div>
        </div>
    );
};


const init = () => {
    const root = createRoot(document.getElementById('premiumApp'));
    root.render(<App />);
};

window.onload = init;
