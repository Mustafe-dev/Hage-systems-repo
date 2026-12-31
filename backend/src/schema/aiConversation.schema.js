import mongoose from 'mongoose';


//Kan waxaan u istcimaali doonaa schema-kan si aan u kaydino wada sheekaysiga AI ee isticmaalaha. Schema-kan wuxuu ka kooban yahay fariimaha wada sheekaysiga, doorka fariinta (isticmaalaha ama kaaliyaha), iyo macluumaadka kale ee muhiimka ah sida cinwaanka wada sheekaysiga iyo waqtiga fariintii ugu dambeysay.   
const aiMessageSchema = new mongoose.Schema(
    {
        //Notice Role is Assistant 
        role: {
            type: String,
            enum: ['user', 'assistant'],
            required: true,
        },

        
        //Content is String Only
        content: {
            type: String,
            required: true,
            trim: true,
        },
    },
    {
        timestamps: true,
        _id: true,
    }
);
//kan waxaa Lagu Kaydinayaa Wadahadalka Dhexmara Userka iyo Ai-ga.



const aiConversationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },

        title: {
            type: String,
            trim: true,
            default: 'New Conversation',
        },

        messages: {
            type: [aiMessageSchema],
            default: [],
        },

        lastMessageAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

aiConversationSchema.index({
    user: 1,
    lastMessageAt: -1,
});

const AIConversation = mongoose.model(
    'AIConversation',
    aiConversationSchema
);

//Necessary For Exporting the Model
export default AIConversation;




//BARAARjin Yar
// Schema-kan waxaa loo isticmaalaa kaydinta iyo maaraynta wada sheekaysiga dhex mara isticmaalaha iyo AI Assistant-ka. Waxa uu kaydiyaa cinwaanka wada sheekaysiga, aqoonsiga isticmaalaha, fariimaha la is dhaafsaday,
