// schema.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const bookSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true
  },
  isbn: {
    type: String,
    required: [true, 'ISBN is required'],
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: {
      values: ['fiction', 'non-fiction', 'comics', 'biography'],
      message: 'Category must be one of: fiction, non-fiction, comics, biography'
    }
  },
  copies: {
    type: Number,
    required: [true, 'Number of copies is required'],
    min: [0, 'Copies cannot be negative']
  },
  available: {
    type: Number,
    // default set to the copies value at document creation
    default: function () {
      // `this` refers to the mongoose document being created
      return this.copies;
    },
    min: [0, 'Available copies cannot be negative'],
    validate: {
      validator: function (v) {
        // available should never be more than total copies
        return v <= this.copies;
      },
      message: 'Available copies ({VALUE}) cannot exceed total copies'
    }
  }
}, {
  timestamps: true
});

bookSchema.index({ isbn: 1 }, { unique: true });


const memberSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Member name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address']
  },
  joinDate: {
    type: Date,
    default: Date.now
  },
  booksIssued: [{
    type: Schema.Types.ObjectId,
    ref: 'Book'
  }]
}, {
  timestamps: true
});

// Ensure unique index for email
memberSchema.index({ email: 1 }, { unique: true });

/**
 * Models
 */
const Book = mongoose.model('Book', bookSchema);
const Member = mongoose.model('Member', memberSchema);

module.exports = { Book, Member };
