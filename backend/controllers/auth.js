import {db} from "../db.js";
import bcrypt from "bcryptjs";

export const register=(req,res)=>{
    // check existing user
    const q="select * from users where email = ? or username = ?"

    db.query(q,[req.body.email,req.body.name],(err,data)=>{
        if(err) return res.json(err);
        if(data.length)return res.status(409).json("user already exist");

        // hash to password
        const salt=bcrypt.genSaltSync(10);
        const hash=bcrypt.hashSync(req.body.password,salt);

        const q="insert into users(`username`,`email`,`image`,`password`) values (?)";
        const values=[
            req.body.username,
            req.body.email,
            req.body.image,
            hash,
        ]

        db.query(q,[values],(err,data)=>{
            if(err) return res.json(err);
            return res.status(200).json("user has been created");
        })
    })
}
export const login=(req,res)=>{

}
export const logout=(req,res)=>{

}