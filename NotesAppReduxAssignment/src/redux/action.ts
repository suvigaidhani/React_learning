export const ADD_NOTE = 'ADD_NOTE';
export const REMOVE_NOTE ='REMOVE_NOTE';

export const addNote=(text:string)=>{
console.log("I am in Actions add note");

return{
    type:ADD_NOTE,
    payload:text
}
}

export const removeNote=(id:number)=>{
    console.log(" I am in remove note action")
    return{
        type:REMOVE_NOTE,
        payload:id
    }
}