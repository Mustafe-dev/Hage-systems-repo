 //This Used for Ai Recommendation Schema or Response
import mongoose from 'mongoose';

const aiRecommendationSchema = new mongoose.Schema(
    {
         // Aqoonsiga ardayga loo sameynayo talo-bixinta AI-ga.
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Student is required.'],
            index: true,
        },

// Aqoonsiga natiijada qiimaynta ardayga ee talo-bixinta lagu saleeyay.
        assessmentResult: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AssessmentResult',
            default: null,
        },

        // Liiska kulliyadaha AI-gu ku taliyay iyo faahfaahinta sababta uu u doortay.
        recommendedFaculties: [
            {
                   // Aqoonsiga kulliyadda lagu taliyay.
                faculty: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Faculty',
                    required: true,
                },

                 // Boqolleyda muujinaysa heerka ay kulliyaddu ugu habboon tahay ardayga.
                matchPercentage: {
                    type: Number,
                    min: 0,
                    max: 100,
                    default: null,
                },

                   // Sababta AI-gu u soo jeediyay kulliyaddan.

                reason: {
                    type: String,
                    trim: true,
                    required: true,
                    maxlength: 2000,
                },

                 // Jaamacadaha bixiya kulliyaddan.
                 //Is Related From Faculty Model to University Model
                offeringFaculties: [
                    {
                        type: mongoose.Schema.Types.ObjectId,
                        ref: 'Faculty',
                    },
                ],
            },
        ],

        selectedFaculty: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Faculty',
            default: null,
        },

        selectedUniversity: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'University',
            default: null,
        },

        aiExplanation: {
            type: String,
            trim: true,
            required: [true, 'AI explanation is required.'],
            maxlength: 5000,
        },

        basedOn: {
            interests: {
                type: [String],
                default: [],
            },

            skills: {
                type: [String],
                default: [],
            },

            academicStrengths: {
                type: [String],
                default: [],
            },

            careerPreferences: {
                type: [String],
                default: [],
            },

            personalValues: {
                type: [String],
                default: [],
            },

            preferences: {
                type: [String],
                default: [],
            },

            //Riasec Scores for the Student
            //This is most important for the AI Recommendation System to understand the Student's Personality and Career Interests
            riasecScores: {
                REALISTIC: { type: Number, default: 0 },
                INVESTIGATIVE: { type: Number, default: 0 },
                ARTISTIC: { type: Number, default: 0 },
                SOCIAL: { type: Number, default: 0 },
                ENTERPRISING: { type: Number, default: 0 },
                CONVENTIONAL: { type: Number, default: 0 },
            },
        },

        // Magaca AI Model-ka loo isticmaalay soo saarista talo-bixinta.
        model: {
            type: String,
            trim: true,
            default: null,
        },

          // Xaaladda talo-bixinta AI-ga.
        status: {
            type: String,
            enum: ['GENERATED', 'VIEWED', 'ACCEPTED', 'REJECTED'],
            default: 'GENERATED',
        },
    },
    {
        //This Little Code Used For Auto Generate Created At and Updated At Fields
        timestamps: true,
    }
);

aiRecommendationSchema.index({ student: 1, createdAt: -1 });

const AIRecommendation = mongoose.model(
    'AIRecommendation',
    aiRecommendationSchema
);

//Globalazation of the Model to use in other files


export default AIRecommendation;


//Risec if you need to known Mor about Riasec Scores Come To Group To get decomention