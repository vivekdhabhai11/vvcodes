import mongoose from 'mongoose';
const schema = new mongoose.Schema({ title:{type:String,required:true,trim:true},category:{type:String,default:'Web Development'},description:{type:String,required:true},imageUrl:{type:String,default:''},liveUrl:{type:String,default:''},sourceUrl:{type:String,default:''},tags:[String],featured:{type:Boolean,default:false},sortOrder:{type:Number,default:0} },{timestamps:true});
export default mongoose.model('Project',schema);
