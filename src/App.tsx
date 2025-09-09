import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import Layout from "./layout/Layout";
const Home = lazy(() => import("./pages/Home.tsx"));
const CreateAndEdit = lazy(() => import("./pages/CreateAndEdit.tsx"));
const NotFound = lazy(() => import("./pages/NotFound"));
const App = () => (
  <Router>
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/home/create" element={<CreateAndEdit />} />
          <Route path="/home/edit/:id" element={<CreateAndEdit />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </Router>
);

export default App;
