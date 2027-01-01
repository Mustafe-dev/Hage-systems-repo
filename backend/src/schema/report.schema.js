
import mongoose from 'mongoose';

//This schema defines the structure and constraints for report documents in the database. It includes fields such as title, description, reportType, generatedBy, includedModules, appliedFilters, fileName, fileFormat, mimeType, fileSize, storageProvider, storageFileId, recordCount, moduleRecordCounts, generationStatus, errorMessage, and generatedAt. The schema enforces constraints on field types and values to ensure data integrity. Additionally, it includes timestamps for tracking creation and update times.
const reportSchema = new mongoose.Schema(
    {
        //There are several fields in the report schema, each with specific constraints and default values. The title field is required and has a maximum length of 160 characters. The description field is optional and has a maximum length of 1000 characters. The reportType field is required and can only have one of three values: 'FULL_SYSTEM', 'MODULE', or 'CUSTOM'. The generatedBy field is required and references the User model. The includedModules field is an array of strings that defaults to an empty array. The appliedFilters field is a mixed type that defaults to an empty object. The fileName, fileFormat, mimeType, fileSize, storageProvider, storageFileId, recordCount, moduleRecordCounts, generationStatus, errorMessage, and generatedAt fields have various constraints and default values as well.
        title: {
            type: String,
            required: [true, 'Report title is required.'],
            trim: true,
            maxlength: [160, 'Report title cannot exceed 160 characters.'],
        },

        //The description field is optional and has a maximum length of 1000 characters. It defaults to an empty string if not provided.
        description: {
            type: String,
            trim: true,
            maxlength: [1000, 'Report description cannot exceed 1000 characters.'],
            default: '',
        },

        reportType: {
            type: String,
            enum: ['FULL_SYSTEM', 'MODULE', 'CUSTOM'],
            required: true,
        },

        generatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },

        includedModules: {
            type: [String],
            default: [],
        },


        //Filters applied to the report generation process. This field is of mixed type, allowing for flexibility in the structure of the filters.
        appliedFilters: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },

        fileName: {
            type: String,
            trim: true,
            default: null,
        },

        //File  fromat is XLSX and default is XLSX
        fileFormat: {
            type: String,
            enum: ['XLSX'],
            default: 'XLSX',
        },

        mimeType: {
            type: String,
            default: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        },

        fileSize: {
            type: Number,
            min: 0,
            default: 0,
        },

        //Storage Provide is MONGODB_GRIDFS.
        storageProvider: {
            type: String,
            enum: ['MONGODB_GRIDFS'],
            default: 'MONGODB_GRIDFS',
        },

        storageFileId: {
            type: mongoose.Schema.Types.ObjectId,
            default: null,
        },

        recordCount: {
            type: Number,
            min: 0,
            default: 0,
        },

        moduleRecordCounts: [
            {
                moduleName: {
                    type: String,
                    required: true,
                },
                recordCount: {
                    type: Number,
                    min: 0,
                    default: 0,
                },
                _id: false,
            },
        ],

        //The generationStatus field indicates the current status of the report generation process.
        generationStatus: {
            type: String,
            enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'],
            default: 'PENDING',
        },

        errorMessage: {
            type: String,
            default: null,
            maxlength: 2000,
        },

        generatedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

reportSchema.index({ generatedBy: 1, createdAt: -1 });
reportSchema.index({ reportType: 1, createdAt: -1 });
reportSchema.index({ generationStatus: 1, createdAt: -1 });

//Creating Modal for the report schema
const Report = mongoose.model('Report', reportSchema);

// finalaizing the export of the Report model.
export default Report;
