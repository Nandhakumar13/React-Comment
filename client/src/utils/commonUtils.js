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


export const formatDate = (val) => {
    if(!val) return "Invalid Date" ;
    let [year, month, date] = val.split('T')[0].split('-');
    return `${date}-${month}-${year}`;
}