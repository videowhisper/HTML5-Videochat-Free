import React, { useEffect, useRef } from 'react';
export default function LoginScreen({user,appState,serverUpdate,bootstrap}) {
 const sent=useRef(false);
 useEffect(()=>{if(!sent.current && appState.parametersRetrieved && !user.loggedIn && !user.failed){sent.current=true;serverUpdate({task:'login',VideoWhisper:bootstrap});}},[appState.parametersRetrieved,user.loggedIn,user.failed,serverUpdate,bootstrap]);
 return <div role="status" className={appState.className}>{user.error || user.warning || 'Connecting to the room…'}</div>;
}
