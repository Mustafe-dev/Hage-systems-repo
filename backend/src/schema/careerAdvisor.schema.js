import mongoose from 'mongoose';
//initializing New Schema object

// This schema is used to store and manage career advisors' information,

const careerAdvisorSchema = new mongoose.Schema(
    {
        //required
        fullName: {
            type: String,
            required: [true, 'Career advisor name is required.'],
            trim: true,
            maxlength: 150,
        },

        //checking if email is already exists in the database
        email: {
            type: String,
            required: [true, 'Email address is required.'],
            trim: true,
            lowercase: true,
        },

          // This field is optional and defaults to null.
        phone: {
            type: String,
            trim: true,
            default: null,
        },

           // URL or path of the career advisor's profile image.
             // Defaults to null if no profile image is provided.
        profileImage: {
            type: String,
            trim: true,
            default: null,
        },

         // List of career advising areas in which the advisor specializes.
        specialization: {
            type: [String],
            required: [true, 'At least one specialization is required.'],
            validate: {
                validator: (value) => value.length > 0,
                message: 'At least one specialization is required.',
            },
        },

           // List of academic degrees, certifications, or professional qualifications
        // held by the career advisor.
        qualifications: {
            type: [String],
            default: [],
        },

            // Total number of years of professional experience.
        // Must be zero or greater and defaults to zero.
        experienceYears: {
            type: Number,
            min: 0,
            default: 0,
        },

        //career bio or description of the career advisor's background, expertise, and approach to advising.
        bio: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: null,
        },

        //Languages spoken by the career advisor. Defaults to ['English'] if not specified.
        languages: {
            type: [String],
            default: ['English'],
        },

        //autoamtic reference to the user who created this career advisor entry.
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        //status active or inactive
        status: {
            type: String,
            enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'],
            default: 'ACTIVE',
        },
    },
    {
        timestamps: true,
    }
);

careerAdvisorSchema.index(
    { email: 1 },
    { unique: true }
);

careerAdvisorSchema.index({ status: 1 });

careerAdvisorSchema.index({ specialization: 1 });

//cearting a model for the career advisor schema
const CareerAdvisor = mongoose.model(
    'CareerAdvisor',
    careerAdvisorSchema
);

//exporting the model for using elsewhere in the application
export default CareerAdvisor;
