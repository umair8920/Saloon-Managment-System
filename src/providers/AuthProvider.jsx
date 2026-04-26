import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { joinName, splitDisplayName } from '../utils/profile';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authenticatedUser) => {
      if (authenticatedUser) {
        setUser(authenticatedUser);
        const profile = await fetchUserData(authenticatedUser);
        setUserData(profile);
      } else {
        setUser(null);
        setUserData(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const fetchUserData = async (authenticatedUser = auth.currentUser) => {
    if (!authenticatedUser) return null;

    try {
      const docRef = doc(db, 'users', authenticatedUser.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      }

      const fallbackProfile = {
        uid: authenticatedUser.uid,
        ...splitDisplayName(authenticatedUser.displayName || ''),
        fullName: authenticatedUser.displayName || '',
        email: authenticatedUser.email || '',
        photoURL: authenticatedUser.photoURL || '',
        role: 'customer',
        createdAt: new Date().toISOString(),
      };

      await setDoc(docRef, fallbackProfile);
      return fallbackProfile;
    } catch (error) {
      console.error("Error fetching user data:", error);
      return {
        uid: authenticatedUser.uid,
        ...splitDisplayName(authenticatedUser.displayName || ''),
        fullName: authenticatedUser.displayName || '',
        email: authenticatedUser.email || '',
        photoURL: authenticatedUser.photoURL || '',
        role: 'customer',
      };
    }
  };

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const register = async (email, password, fullName, role) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;
    const nameParts = splitDisplayName(fullName);
    
    // Create user profile in Firestore
    const newUserData = {
      uid,
      ...nameParts,
      fullName,
      email,
      photoURL: '',
      role, // admin, customer, salon_owner
      createdAt: new Date().toISOString(),
    };
    
    await setDoc(doc(db, 'users', uid), newUserData);
    await updateProfile(userCredential.user, { displayName: fullName });
    setUserData(newUserData);
    return userCredential;
  };

  const logout = () => {
    return signOut(auth);
  };

  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  const updateUserProfile = async ({ firstName, lastName, photoURL }) => {
    const currentUser = auth.currentUser;

    if (!currentUser) {
      throw new Error('You must be logged in to update your profile.');
    }

    const fullName = joinName(firstName, lastName);
    const nextProfile = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      fullName,
      photoURL: photoURL || '',
      updatedAt: new Date().toISOString(),
    };

    await updateProfile(currentUser, {
      displayName: fullName,
      photoURL: nextProfile.photoURL || null,
    });
    await updateDoc(doc(db, 'users', currentUser.uid), nextProfile);

    setUserData((previous) => ({
      ...previous,
      ...nextProfile,
    }));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      userData, 
      loading, 
      login, 
      register, 
      logout, 
      resetPassword,
      updateUserProfile,
      fetchUserData 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
