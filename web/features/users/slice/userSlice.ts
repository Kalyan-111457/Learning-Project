import { UserState,User } from "@/types/User";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


const initialState: UserState = {
    users: [],
    selecteduser: null,
    loading: false,
    error: null
}


const userslice = createSlice({
    name: "users",

    initialState,

    reducers: {

        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload
        },


        seterror(state,action:PayloadAction<string | null>){
            state.error=action.payload;
        },


        adduser(state,action:PayloadAction<User>){
            state.users.push(action.payload)
        },


        updateuser(state,action:PayloadAction<User>){

            const index=state.users.findIndex((users)=>users.id==action.payload.id);

            if(index!=-1){
                state.users[index]=action.payload
            }

        },


        deleteuser(state,action:PayloadAction<User["id"]>){
            state.users=state.users.filter((user)=>user.id!==action.payload);
        },

        selecteduser(state,action:PayloadAction<User | null>){
            state.selecteduser=action.payload
        },


        setuser(state,action:PayloadAction<User[]>){
            state.users=action.payload
        }


    }
})

export const { setLoading, seterror, adduser, updateuser, deleteuser,setuser } = userslice.actions
export default userslice.reducer
