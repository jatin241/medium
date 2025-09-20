// const express=require('express')
// const router=express.Router()
// const db=require('../models')
// const Article=db.Article

// router.post('/:slug/viewed',async(req,res)=>{
//     try{
//         const {slug}=req.params;
//         const article =await Article.findOne({where:{slug}})
//         if(!article){
//             return res.status(404).json({error:'Article not found'})

//         }
//         article.viewCount+=1;
        
//         await article.save();
//         console.log(article.viewCount)
//         res.json({
//             message:'View count updated',
//             slug:article.slug,
//             viewCount:article.viewCount,
//         })
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error:'server error'})
//     }
// })
// module.exports=router

const express=require('express')
const router=express.Router()
const db=require("../models")
const Article=db.Article

router.post("/:slug/viewed",async(req,res)=>{
    try{
        const{slug}=req.params
        const article=await Article.findOne({where:{slug}})
        if(!article){
            return res.status(404).json({error:'article not found'})
        }
        article.viewCount+=1;
        await article.save();

        res.json({
            title:'viewcount updated',
            content:article.slug,
            viewCount:article.viewCount

        })
    }catch(err) {
        console.log(err)
        res.status(500).json({
            error:'server error'
        })
    }
})
module.exports=router