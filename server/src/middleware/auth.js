import jwt from 'jsonwebtoken';
export function requireAdmin(req,res,next){const token=req.cookies?.vv_admin||(req.headers.authorization||'').replace(/^Bearer /,'');if(!token)return res.status(401).json({message:'Authentication required'});try{req.admin=jwt.verify(token,process.env.JWT_SECRET);next()}catch{return res.status(401).json({message:'Session expired. Please log in again.'})}}
