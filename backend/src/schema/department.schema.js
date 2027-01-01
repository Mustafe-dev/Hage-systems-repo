import mongoose from 'mongoose';
//This is Used For creating a schema for the department model in the database. It defines the structure and constraints for department documents, including fields like name, slug, description, university reference, image, status, and createdBy. The schema also includes timestamps for tracking creation and update times. Additionally, it enforces unique constraints on department names and slugs within the same university to prevent duplicates.
const departmentSchema = new mongoose.Schema(
    {
        //name is required, trimmed, and has a maximum length of 150 characters.
        name: {
            type: String,
            required: [true, 'Department name is required.'],
            trim: true,
            maxlength: [150, 'Department name cannot exceed 150 characters.'],
        },

        //This slug is a unique identifier for the department, typically used in URLs. It is required, trimmed, and converted to lowercase to ensure consistency.
        slug: {
            type: String,
            required: [true, 'Department slug is required.'],
            trim: true,
            lowercase: true,
        },

        //description ofthr Department
        description: {
            type: String,
            required: [true, 'Department description is required.'],
            trim: true,
            maxlength: [2000, 'Department description cannot exceed 2000 characters.'],
        },

        // University reference is a required field that establishes a relationship between the department and the university it belongs to. It uses the ObjectId type to reference the University model, ensuring that each department is associated with a specific university.
        university: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'University',
            required: [true, 'University reference is required.'],
        },

        image: {
            type: String,
            default: null,
            trim: true,
        },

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

// Prevent duplicate department names within the same university.
departmentSchema.index(
    { university: 1, name: 1 },
    { unique: true }
);

// Prevent duplicate slugs within the same university.
departmentSchema.index(
    { university: 1, slug: 1 },
    { unique: true }
);

const Department = mongoose.model('Department', departmentSchema);

export default Department;


//This schema defines the structure and constraints for department documents in the database. It includes fields such as name, slug, description, university reference, image, status, and createdBy. The schema enforces unique constraints on department names and slugs within the same university to prevent duplicates. Additionally, it includes timestamps for tracking creation and update times.
