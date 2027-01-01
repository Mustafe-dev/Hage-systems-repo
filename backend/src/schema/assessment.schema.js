import mongoose from 'mongoose';
import { uniqueSlugFor } from '../utils/slug.js';


// Schema-kan waxaa loo isticmaalaa maaraynta qiimaynta ardayda (Student Assessment),
const assessmentSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            required: true,
            unique: true,
            immutable: true,
            default: 'student-assessment',
        },

        // assesmentTitle

        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
            default: 'Student assessment',
        },

            // URL-friendly identifier oo lagu aqoonsado qiimaynta
        slug: {
            type: String,
            required: true,
            unique: true,
            sparse: true,
            trim: true,
            lowercase: true,
        },

            // Xaaladda daabacaadda qiimaynta.
                  // DRAFT: Qiimayntu weli waa qabyo, lama daabicin.
                     // PUBLISHED: Qiimaynta waa la daabacay.
        publicationStatus: {
            type: String,
            enum: ['DRAFT', 'PUBLISHED'],
            default: 'DRAFT',
        },

        // Xaaladda helitaanka qiimaynta ee ardayda.
           // CLOSED: Ardaydu ma geli karaan qiimaynta.
             // OPEN: Ardaydu way geli karaan oo way buuxin karaan qiimaynta.
        accessStatus: {
            type: String,
            enum: ['CLOSED', 'OPEN'],
            default: 'CLOSED',
        },
    },
    {
        timestamps: true,
    }
);


// Middleware-kan wuxuu si otomaatig ah u abuuraa slug gaar ah
assessmentSchema.pre('validate', async function generateAssessmentSlug() {
      // Haddii qiimayntu cusub tahay, cinwaankeeda la beddelay
    if (this.isNew || this.isModified('title') || !this.slug) {
        this.slug = await uniqueSlugFor(this.constructor, this.title, this._id);
    }
});

// Abuurista Assessment Model-ka si xogta qiimaynta loogu kaydiyo MongoDB.
const Assessment = mongoose.model('Assessment', assessmentSchema);

//Globalazation
export default Assessment;
