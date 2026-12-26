import { comments } from "../data/comment";

export const buildCommentTree = (comment) => {
    const cmtMap = new Map();

    comments.forEach((cmt) => {
        cmtMap.set(cmt.id ,{...cmt,replies:[]})
    })

    const rootComments = [];


    comments.forEach((cmt) =>{
        const currCmt = cmtMap.get(cmt.id);
        if(currCmt.parentId == null){
            rootComments.push(currCmt)
        }
        else{
            const parent = cmtMap.get(currCmt.parentId);
           if(parent) {
            parent.replies.push(currCmt);
           }
            
        }
    });

    return rootComments;

}