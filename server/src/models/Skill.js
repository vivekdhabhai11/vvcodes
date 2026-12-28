import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name:{type:String,required:true,trim:true},group:{type:String,default:'Development'},level:{type:Number,min:1,max:3,default:1},note:{type:String,default:''},sortOrder:{type:Number,default:0} },{timestamps:true});
export default mongoose.model('Skill',schema);
