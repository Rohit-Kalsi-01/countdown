import { useEffect, useRef } from "react"

const areEqual=(prevdeps,nestdeps)=>{
    if(prevdeps==null) return false;
    if(prevdeps.length!==nestdeps.length) return false;

    for (let index = 0; index < prevdeps.length; index++) {
        if(prevdeps[index] !== nestdeps[index]){
            return false;
        }
        
    }
    return true;
}


export const useCustomMemo=(cb,deps)=>{
   // variable or state -> cached Value
   const memorisedRef=useRef(null);
   // Change  in dependancy
   if(!memorisedRef.current|| !areEqual(memorisedRef.current.deps,deps)){
    memorisedRef.current={
        value:cb(),
        deps
    }
   }
   //cleanup logic
   useEffect(()=>{
     return()=>{
        memorisedRef.current=null;
     }
   },[])
   // return the memorized value (if any)
    return memorisedRef.current.value;

}