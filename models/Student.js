import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    // Link to core User document
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    school_id: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true, index: true },

    rollNo: { type: String },
    standard: { type: String }, // Represents Class/Grade
    fatherName: { type: String },
    motherName: { type: String },
    dob: { type: Date },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    section: { type: String },
    admissionDate: { type: Date },

    // Additional generic info moved from user
    mobile: { type: String },
    address: { type: String },
    username: { type: String },
    profilePhotoUrl: { type: String }

}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
