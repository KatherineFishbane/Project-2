
const mongoose = require('mongoose');
const _ = require('underscore');

const setText = (text) => _.escape(text).trim();

// Schema for individual replies
const ReplySchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        trim: true,
        maxlength: 2000,
        set: setText,
    },

    owner: {
        type: mongoose.Schema.ObjectId,
        required: true,
        ref: 'Account',
    },

    createdDate: {
        type: Date,
        default: Date.now,
    },
});

// Schema for discussions
const DiscussionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 150,
        set: setText,
    },

    content: {
        type: String,
        required: true,
        trim: true,
        maxlength: 2000,
        set: setText,
    },

    owner: {
        type: mongoose.Schema.ObjectId,
        required: true,
        ref: 'Account',
    },

    createdDate: {
        type: Date,
        default: Date.now,
    },

    replies: {
        type: [ReplySchema],
        default: [],
    },
});

const DiscussionModel = mongoose.model('Discussion', DiscussionSchema);

module.exports = DiscussionModel;
