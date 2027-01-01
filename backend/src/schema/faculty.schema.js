import mongoose from 'mongoose';
//This schema defines the structure and constraints for faculty documents in the database. It includes fields such as name, slug, description, department reference, image, status, and createdBy. The schema enforces unique constraints on faculty names and slugs within the same department to prevent duplicates. Additionally, it includes timestamps for tracking creation and update times.
const facultySchema = new mongoose.Schema(
    {

        //This Section are Columns That Rqyuired The Faculty Particulars
        name: {
            type: String,
            required: [true, 'Faculty name is required.'],
            trim: true,
            maxlength: 150,
        },

        slug: {
            type: String,
            required: [true, 'Faculty slug is required.'],
            trim: true,
            lowercase: true,
            maxlength: 150,
        },

        description: {
            type: String,
            required: [true, 'Faculty description is required.'],
            trim: true,
            maxlength: 2000,
        },

        department: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Department',
            required: [true, 'Department is required.'],
            index: true,
        },

        //Image is Default Null and Trimmed
        image: {
            type: String,
            default: null,
            trim: true,
        },

        //status for the faculty, which can be 'ACTIVE', 'INACTIVE', 'SUSPENDED', or 'DELETED'. The default status is set to 'ACTIVE'.
        status: {
            type: String,
            enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED', 'DELETED'],
            default: 'ACTIVE',
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

// Prevent duplicate faculty names inside one department
facultySchema.index(
    { department: 1, name: 1 },
    { unique: true }
);

// Prevent duplicate faculty slugs inside one department
facultySchema.index(
    { department: 1, slug: 1 },
    { unique: true }
);

// creating Modal for the faculty schema
const Faculty = mongoose.model('Faculty', facultySchema);


//Exporting the model for using elsewhere in the application
export default Faculty;

