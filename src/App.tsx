// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import ProductDetail from "./components/PTIT_CNTT1_IT104_Session26_Bai01/ProductDetail";
// import Student from "./components/PTIT_CNTT1_IT104_Session26_Bai02/Student";
// import Student from "./components/PTIT_CNTT1_IT104_Session26_Bai03/Student";
// import Student from "./components/PTIT_CNTT1_IT104_Session26_Bai04/Student";

// import Login from "./components/PTIT_CNTT1_IT104_Session26_Bai05/Login";
// import PrivateRouter from "./components/PTIT_CNTT1_IT104_Session26_Bai05/PrivateRouter";
// import Account from "./components/PTIT_CNTT1_IT104_Session26_Bai05/Account";

// import Login from "./components/PTIT_CNTT1_IT104_Session26_Bai06/Login";
// import Account from "./components/PTIT_CNTT1_IT104_Session26_Bai06/Account";
// import ProtectedRoute from "./components/PTIT_CNTT1_IT104_Session26_Bai06/ProtectedRoute";

// import Team from "./components/PTIT_CNTT1_IT104_Session26_Bai07/Team";
// import Teams from "./components/PTIT_CNTT1_IT104_Session26_Bai07/Teams";
// import TeamsIndex from "./components/PTIT_CNTT1_IT104_Session26_Bai07/TeamsIndex";

import { Suspense, lazy } from "react";
const LazyLoadComp = lazy(
  () => import("./components/PTIT_CNTT1_IT104_Session26_Bai08/LazyLoadComp")
);

function App() {
  return (
    // <Router>
    //   <Routes>
    //     {/* <Route path="/product/:id" element={<ProductDetail />} /> */}

    //     {/* <Route path="/student/:name" element={<Student />} /> */}

    //     {/* <Route path="/student" element={<Student />} /> */}

    //     {/* <Route path="/login" element={<Login />} />
    //     <Route element={<PrivateRouter />} />
    //     <Route path="/account" element={<Account />} /> */}

    //     {/* <Route path="/" element={<Login />} />
    //     <Route element={<ProtectedRoute />} />
    //     <Route path="/account" element={<Account />} /> */}

    //     {/* <Route path="/teams" element={<Teams />}>
    //       <Route index element={<TeamsIndex />} />
    //       <Route path=":teamId" element={<Team />} />
    //     </Route> */}
    //   </Routes>
    // </Router>

    <div style={{ padding: "20px", backgroundColor: "#222", color: "#fff" }}>
      <h1>Demo Lazy Loading</h1>
      <Suspense fallback={<div className="spinner"></div>}>
        <LazyLoadComp />
      </Suspense>
    </div>
  );
}

export default App;