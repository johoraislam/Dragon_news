import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { createContext, useEffect, useState } from "react"
import { auth } from "../firebase_auth";


export const AuthContext = createContext();

const AuthProvider = ({children}) => {
    const [user, setUser] =useState(null)
    const [loading,setLoading] = useState(true)

    console.log(user)
    
const createNewUser =(email,password)=>{
    setLoading(true)
    return createUserWithEmailAndPassword(auth,email,password)
}

const loginUser = (email,password)=>{
    setLoading(true)
   return signInWithEmailAndPassword(auth,email,password)
}

const logOut = () =>{
    setLoading(true)
    signOut(auth);
}
    const userInfo = {
        createNewUser,
        user,
        setUser,
        logOut,
        loginUser,
        loading,
        
    }
    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
            setLoading(false)
        })
        return () =>{
            unSubscribe()
        }
    },[])

  return <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
}

export default AuthProvider