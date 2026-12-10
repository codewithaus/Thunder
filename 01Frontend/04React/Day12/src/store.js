import { create } from 'zustand'


export const useStore = create((set)=>({
    count:0,
    user: "Rohit",
    number: 10,
    UserProfile: ["Apple,Banana"],
    setUser: ()=>{
        set({user:"Mohit"});
    },
    setCount:()=>{
        set((state)=>({
            ...state,
            count: state.count+1
        }));
    },
    setNumber: (num)=>{
        set((state)=>({
            ...state,
            number: state.number+num
        }));
    },
    setUser: (value)=>{
        set((state)=>({
            UserProfile: [...state.UserProfile,value]
        }));
    }
}));