import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

import Home from "./Home";


const App = () => {
  return (
    <GoogleOAuthProvider clientId="1027810983202-so3tffohuoqsk6k96dmn9t2n7rihjklb.apps.googleusercontent.com">
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </div>
    </GoogleOAuthProvider>
  );
};

export default App;
