import React from "react";
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";

import "./App.css";
import "./layout/css/font.css"
import "./layout/css/common.css"
import Login from "./pages/login/Login";
import LoginLayout from "./layout/LoginLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import DashboardLayout from "./layout/DashboardLayout";
import PopupLayout from "./layout/PopupLayout";
import AuthProvider from "./context/provider/AuthProvider";
import UserRoleRoute from "./route/UserRoleRoute";
import Error from "./pages/error/Error";
import NotFound from "./pages/error/NotFound";
import Opms from "./pages/opms/Opms";
import OpmsLayout from "./layout/OpmsLayout";
import Mypage from "./pages/mypage/Mypage";
import MainLayout from "./layout/MainLayout";
import Project from "./pages/project/Project";
import Note from "./pages/note/Note";
import NoteDetail from "./pages/note/NoteDetail";
import Share from "./pages/share/Share";
import Support from "./pages/support/Support";
import SupportLayout from "./layout/SupportLayout";
import SupportCreate from "./pages/support/SupportCreate";
import SupportDetail from "./pages/support/SupportDetail";
import SupportModify from "./pages/support/SupportModify";
import ProjectCreate from "./pages/project/ProjectCreate";
import ProjectDetail from "./pages/project/ProjectDetail";
import ProjectModify from "./pages/project/ProjectModify";
import PopupPage from "./component/PopupPage";

/*페이지점검*/
import Check from "./pages/check/Check";
import CheckDetail from "./pages/check/CheckDetail";
import CheckHist from "./pages/check/CheckHist";
import CheckApprHist from "./pages/check/CheckApprHist";
import CheckReqHist from "./pages/check/CheckReqHist";

/*테스트*/
import TestPopOpen from "./pages/test/TestPopOpen";
import TestTree from "./pages/test/TestTree";
import OpmsUser from "./pages/opms/OpmsUser";
import OpmsDept from "./pages/opms/OpmsDept";
import OpmsMenu from "./pages/opms/OpmsMenu";
import OpmsUpload from "./pages/opms/OpmsUpload";
import OpmsLogin from "./pages/opms/OpmsLogin";
import OpmsCheckHist from "./pages/opms/OpmsCheckHist";
import OpmsShareHist from "./pages/opms/OpmsShareHist";
import Test from "./pages/test/Test";
import LoadingProvider from "./context/provider/LoadingProvider";
import { Provider } from "react-redux";
import store from "@redux/store";
import SysLayout from "./layout/SysLayout";
import SysMenu from "./pages/sys/SysMenu";
import SysRole from "./pages/sys/SysRole";
import ShareReq from "./pages/share/ShareReq";
import ShareCheck from "./pages/share/ShareCheck";
import ShareHist from "./pages/share/ShareHist";
import ShareDetail from "./pages/share/ShareDetail";
import ShareApprHist from "./pages/share/ShareApprHist";

function App() {
  return (
      <Provider store={store}>
          <LoadingProvider>
              <AuthProvider>
                  <BrowserRouter>
                  <Routes>
                      <Route path="/" element={<Navigate to="/login" replace />}/>
                      <Route element={<LoginLayout/>}>
                          <Route path="/login" element={<Login/>}/>
                      </Route>
                      <Route element={<UserRoleRoute requiredRole="ROLE_SYSMAN,ROLE_ADMIN,ROLE_USER"/>}>
                          <Route element={<DashboardLayout/>}>
                              <Route path="/dashboard" element={<Dashboard/>}/>
                              <Route path="/mypage" element={<Mypage/>}/>
                              <Route path="/test/upload" element={<Test/>}/>
                          </Route>
                          <Route element={<MainLayout/>}>
                              <Route path="/project" element={<Project/>}/>
                              <Route path="/project/create" element={<ProjectCreate/>}/>
                              <Route path="/project/detail" element={<ProjectDetail/>}/>
                              <Route path="/project/modify" element={<ProjectModify/>}/>
                              <Route path="/note" element={<Note/>}/>
                              <Route path="/note/detail" element={<NoteDetail/>}/>
                              <Route path="/check" element={<Check/>}/>
                              <Route path="/checkApprHist" element={<CheckApprHist/>}/>
                              <Route path="/checkReqHist" element={<CheckReqHist/>}/>
                              <Route path="/checkHist" element={<CheckHist/>}/>
                              <Route path="/check/detail" element={<CheckDetail/>}/>
                              <Route path="/share" element={<Share/>}/>
                              <Route path="/share/shareReq" element={<ShareReq/>}/>
                              <Route path="/share/shareCheck" element={<ShareCheck/>}/>
                              <Route path="/share/shareHist" element={<ShareHist/>}/>
                              <Route path="/share/shareApprHist" element={<ShareApprHist/>}/>
                              <Route path="/share/shareDetail" element={<ShareDetail/>}/>
                          </Route>
                          <Route element={<PopupLayout/>}>
                              <Route path="/popup/:page" element={<PopupPage/>}/>
                          </Route>

                          <Route element={<SupportLayout/>}>
                              <Route path="/support" element={<Support/>}/>
                              <Route path="/support/create" element={<SupportCreate/>}/>
                              <Route path="/support/detail" element={<SupportDetail/>}/>
                              <Route path="/support/modify" element={<SupportModify/>}/>
                          </Route>
                      </Route>
                      <Route element={<UserRoleRoute requiredRole="ROLE_ADMIN"/>}>
                          <Route path="/opms" element={<Navigate to="/opms/dept" replace />}/>
                          <Route element={<OpmsLayout/>}>
                              <Route path="/opms/dept" element={<OpmsDept/>}/>
                              <Route path="/opms/user" element={<OpmsUser/>}/>
                              <Route path="/opms/login" element={<OpmsLogin/>}/>
                              <Route path="/opms/upload" element={<OpmsUpload/>}/>
                              <Route path="/opms/checkHist" element={<OpmsCheckHist/>}/>
                              <Route path="/opms/shareHist" element={<OpmsShareHist/>}/>
                          </Route>
                      </Route>
                      <Route element={<UserRoleRoute requiredRole="ROLE_SYSMAN"/>}>
                          <Route path="/sys" element={<Navigate to="/sys/menu" replace />}/>
                          <Route element={<SysLayout/>}>
                              <Route path="/sys/menu" element={<SysMenu/>}/>
                              <Route path="/sys/role" element={<SysRole/>}/>
                          </Route>
                      </Route>
                      <Route path="/error/:code" element={<Error/>}/>
                      <Route path="*" element={<NotFound/>} />
                  </Routes>
              </BrowserRouter>
          </AuthProvider>
      </LoadingProvider>
      </Provider>
  );
}

export default App;
