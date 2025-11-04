import { Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Lab01 from "./pages/lab01";
import Lab02 from "./pages/lab02";
import Lab3Page from "./pages/Lab3Page";
import Lab4Page from "./pages/lab4";
import Lab4AddForm from "./pages/Lab4AddForm";
import Lab4EditForm from "./pages/Lab4EditForm";
import Lab5Page from "./pages/Lab5Page";
import UserDetails from "./pages/userDetails";
import PostComments from "./pages/PostComments"; 
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import AppProvider from "./components/AppProvider";

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="lab01" element={<Lab01 />} />
          <Route path="lab02/*" element={<Lab02 />} />
          <Route path="lab3" element={<Lab3Page />} />
          <Route path="lab4" element={<Lab4Page />} />
          <Route path="lab4/add" element={<Lab4AddForm />} />
          <Route path="lab4/edit/:id" element={<Lab4EditForm />} />
          <Route path="lab5" element={<Lab5Page />} />
          <Route path="lab5/users/:id" element={<UserDetails />} />{" "}
          <Route path="lab5/posts/:id/comments" element={<PostComments />} />{" "}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}

export default App;
