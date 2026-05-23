import React from "react";
import { Routes, Route, Navigate } from "react-router";


import { Home, Login, Signup, AllTodo, Todo, Profile } from "./pages";
import { Dashboard } from "./components";
import { useSelector } from "react-redux";

import useTokenRefresh from "./hooks/useTokenRefresh";


const App: React.FC = () => {

  const { isAuthenticated} = useSelector( state => state.auth);
  const loading = useTokenRefresh(); // for refreshing the token when user closes the window but opens again 

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <nav className="h-16 bg-gray-100 animate-pulse border-b border-gray-200" />
        <main className="max-w-xl mx-auto px-4 py-12 space-y-8">
          <div className="h-64 bg-gray-50 rounded-2xl animate-pulse" />
          <div className="h-96 bg-gray-50 rounded-2xl animate-pulse" />
        </main>
      </div>
    );
  }  

  return (
    <Routes>
      <Route path="/" element={ isAuthenticated? <Navigate to="/dashboard" replace /> : <Home/>}>
        <Route index element={<Navigate to="signup" replace />} />
        <Route path="login" element={<Login/>}> login </Route>
        <Route path="signup" element={<Signup/>}> signup </Route>
      </Route>
      <Route path="/dashboard" element={ isAuthenticated?<Dashboard/> : <Navigate to="/" replace />}>
        <Route path="allTodo" element={ <AllTodo/> } />
        <Route path="todo" element={ <Todo/> } />
        <Route path="profile" element={ <Profile/> } />
        <Route index element={ <Navigate to={"allTodo"} />} />        
      </Route>      
    </Routes>
  );
};


export default App;
