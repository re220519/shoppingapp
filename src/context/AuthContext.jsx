import React from 'react'
import { useState } from 'react';
import { createContext } from 'react';

export const AuthContext=createContext();
function AuthProvider({children}){
    const [isLoggedIn,setIsLoggedIn]=useState(false)
    function login(){
        setIsLoggedIn(true)
    }
    function logout(){
        setIsLoggedIn(false)
    }
    return(
        <>
        <AuthContext.Provider value={{isLoggedIn,login,logout}}>
            {children}
        </AuthContext.Provider>
        </>
    )
}export default AuthProvider