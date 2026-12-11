

import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signInWithRedirect, signOut, updateProfile } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from '../Firebase/firebase.config';


// Auth Context 
export const AuthContext = createContext(null); 

const googleProvider = new GoogleAuthProvider()


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState('');
    const [loading, setLoading] = useState(false);
    

    // Sign in with google


    const logInWithGoogle = () => {
        setLoading(true);
        // signInWithRedirect()
        return signInWithPopup(auth, googleProvider)
    }


    // Sign Up/ creating user
    const signUp = async (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
           
    
    }
    
    const login = async (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    // log out 
    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    }


    // Update user info

    const updateUserProfile = (name, photo) => {
        return updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photo,
        })
    }


    // AuthStat change  Get current userInfo

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            console.log('Current user in Action', currentUser);
            setUser(currentUser);
        })


        return () => {
            unSubscribe();
        }
    },[])



    
    const data = {
        user,
        setUser,
        signUp,
        login,
        logOut,
        logInWithGoogle,
        loading,
        updateUserProfile,
    }
    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;