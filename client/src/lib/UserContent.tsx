'use client'

import { IAuthTokenPayload } from '@/types';
import React, { useContext } from 'react'


// Define the type for the ThemeContext
// Here, the socket can be null before initialization
type TUserContextType = IAuthTokenPayload | null;



// Create the context with type safety
export const UserContext = React.createContext<TUserContextType>(null);

// Custom hook to use the socket
export function useUser(): TUserContextType {
  return useContext(UserContext);
}


function UserContent({user, children}: {user: IAuthTokenPayload | null, children: React.ReactNode }) {
  

  return (
   <UserContext.Provider value={user}>
     {children}
   </UserContext.Provider>
  )
}

export default UserContent;