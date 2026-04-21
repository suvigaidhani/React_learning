import { ADD_NOTE, REMOVE_NOTE } from "./action";

interface Notes{
    id:number,
    text:string
};

const initialState={
    notes:[] as Notes[],
}

let nextId =1;
export const notesReducer=(state = initialState, action:any)=>{
    console.log("I am in reducer");
    switch(action.type){
        case ADD_NOTE:
            return{
                ...state,
                notes:[
                    ...state.notes,
                    {id:nextId++, text:action.payload}, 
                ],
            };
        case REMOVE_NOTE:
            return{
                ...state,
                notes:state.notes.filter(notes=> notes.id !== action.payload),
            };
        default:return state;
    }

}