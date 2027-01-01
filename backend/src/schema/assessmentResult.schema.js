import mongoose from 'mongoose';

// Schema-kan waxaa loo isticmaalaa kaydinta natiijooyinka qiimaynta ardayga.
// Waxa uu kaydiyaa jawaabaha, dhibcaha qaybaha kala duwan,
// falanqaynta AI-ga iyo talooyinka waxbarasho ee ardayga.


// Schema-kan wuxuu kaydiyaa caddaymaha (Evidence) lagu saleeyay dhibcaha qiimaynta.
const scoreEvidenceSchema = new mongoose.Schema(
    {
        //answer identfyier
        answerId: { type: String, required: true },
          // Qoraalka ama qaybta jawaabta ee loo adeegsaday caddaynta dhibcaha.
        quote: { type: String, required: true, trim: true, maxlength: 1000 },
    },
    { _id: false }
);


// Schema-kan wuxuu kaydiyaa faahfaahinta dhibcaha qayb kasta oo qiimaynta ah,
const scoreDetailSchema = new mongoose.Schema(
    {
         // Dhibcaha la siiyay qaybta qiimaynta, inta u dhexaysa 0 ilaa 100.
         
        score: { type: Number, required: true, min: 0, max: 100 },
        explanation: { type: String, required: true, trim: true, maxlength: 1000 },
        confidence: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH'], required: true },
        evidenceStatus: { type: String, enum: ['SUFFICIENT', 'LIMITED', 'INSUFFICIENT'], required: true },
        evidence: { type: [scoreEvidenceSchema], default: [] },
    },
    { _id: false }
);


const scoreDetailsSchema = new mongoose.Schema(
    Object.fromEntries([
        'REALISTIC', 'INVESTIGATIVE', 'ARTISTIC', 'SOCIAL', 'ENTERPRISING', 'CONVENTIONAL',
        'ACADEMIC_STRENGTH', 'PERSONAL_VALUES', 'PREFERENCES',
    ].map((key) => [key, { type: scoreDetailSchema, default: undefined }])),
    { _id: false }
);

const questionOptionSnapshotSchema = new mongoose.Schema(
    {
        label: { type: String, required: true },
        value: { type: String, required: true },
        score: { type: Number, default: 0, min: 0 },
    },
    { _id: false }
);

// Schema-kan wuxuu kaydiyaa nuqulka xogta su'aalaha qiimaynta
// sidii ay ahaayeen markii ardaygu bilaabay qiimaynta.
// mustaqbalka wax ka beddelo su'aalaha asalka ah.

const questionSnapshotSchema = new mongoose.Schema(
    {
         // Aqoonsiga su'aasha asalka ah ee AssessmentQuestion.
        question: { type: mongoose.Schema.Types.ObjectId, ref: 'AssessmentQuestion', required: true },
        prompt: { type: String, required: true },
        description: { type: String, default: null },
        category: { type: String, required: true },
        riasecDimension: { type: String, default: null },
        questionType: { type: String, required: true },
        options: { type: [questionOptionSnapshotSchema], default: [] },
        isRequired: { type: Boolean, default: true },
        order: { type: Number, default: 0 },
    },
    { _id: false }
);
// Schema-ga ugu weyn ee kaydiya dhammaan natiijada qiimaynta ardayga.
const assessmentResultSchema = new mongoose.Schema(
    {
        assessment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Assessment',
            default: null,
            index: true,
        },

        // Public attempt identifier used with the assessment slug in browser URLs.
        // Database relationships continue to use the AssessmentResult _id.
        resultSlug: {
            type: String,
            trim: true,
            lowercase: true,
            unique: true,
            sparse: true,
        },

        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Student is required.'],
            index: true,
        },

        answers: [
            {
                question: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'AssessmentQuestion',
                    required: true,
                },

                selectedOptions: {
                    type: [String],
                    default: [],
                },

                textAnswer: {
                    type: String,
                    trim: true,
                    default: null,
                },
            },
        ],

        // Content shown when this attempt started; later admin edits do not
        // change the questions or choice labels shown in the student's history.
        questionSnapshot: {
            type: [questionSnapshotSchema],
            default: [],
        },

        categoryScores: {
            INTEREST: {
                type: Number,
                default: 0,
                min: 0,
            },
            SKILLS: {
                type: Number,
                default: 0,
                min: 0,
            },
            ACADEMIC_STRENGTH: {
                type: Number,
                default: 0,
                min: 0,
            },
            PERSONALITY: {
                type: Number,
                default: 0,
                min: 0,
            },
            CAREER_PREFERENCE: {
                type: Number,
                default: 0,
                min: 0,
            },
        },

        riasecScores: {
            REALISTIC: { type: Number, default: 0, min: 0 },
            INVESTIGATIVE: { type: Number, default: 0, min: 0 },
            ARTISTIC: { type: Number, default: 0, min: 0 },
            SOCIAL: { type: Number, default: 0, min: 0 },
            ENTERPRISING: { type: Number, default: 0, min: 0 },
            CONVENTIONAL: { type: Number, default: 0, min: 0 },
        },

        sectionScores: {
            RIASEC: { type: Number, default: 0, min: 0 },
            ACADEMIC_STRENGTH: { type: Number, default: 0, min: 0 },
            PERSONAL_VALUES: { type: Number, default: 0, min: 0 },
            PREFERENCES: { type: Number, default: 0, min: 0 },
        },

        scoreDetails: {
            type: scoreDetailsSchema,
            default: undefined,
        },

        analysisStatus: {
            type: String,
            enum: ['PENDING', 'PROCESSING', 'SUCCEEDED', 'FAILED'],
            default: 'PENDING',
        },

        assessmentVersion: {
            type: String,
            enum: ['CURRENT', null],
            default: null,
        },

        totalScore: {
            type: Number,
            default: 0,
            min: 0,
        },

        aiAnalysis: {
            type: String,
            trim: true,
            default: null,
            maxlength: 5000,
        },

        recommendation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'AIRecommendation',
            default: null,
        },

        status: {
            type: String,
            enum: ['IN_PROGRESS', 'COMPLETED'],
            default: 'IN_PROGRESS',
        },

        completedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

assessmentResultSchema.index({ student: 1, createdAt: -1 });

//create a model for the assessment result schema
const AssessmentResult = mongoose.model(
    'AssessmentResult',
    assessmentResultSchema
);


// exporting model
export default AssessmentResult;
