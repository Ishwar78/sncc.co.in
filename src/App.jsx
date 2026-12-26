import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import FounderMembers from "./pages/FounderMembers.jsx";
import BoardMembers from "./pages/BoardMembers.jsx";
import WorkingCommittee from "./pages/WorkingCommittee.jsx";
import BecomeMember from "./pages/BecomeMember.jsx";
import MembershipList from "./pages/MembershipList.jsx";
import CollegeBoard from "./pages/CollegeBoard.jsx";
import Fellowship from "./pages/Fellowship.jsx";
import Fellows from "./pages/Fellows.jsx";
import ApplyFNCC from "./pages/ApplyFNCC.jsx";
import AnnualConferences from "./pages/AnnualConferences.jsx";
import MidtermCME from "./pages/MidtermCME.jsx";
import Webinars from "./pages/Webinars.jsx";
import CN3C from "./pages/CN3C.jsx";
import CN2C from "./pages/CN2C.jsx";
import RegionalMeetings from "./pages/RegionalMeetings.jsx";
import EndorsedMeetings from "./pages/EndorsedMeetings.jsx";
import Axone from "./pages/Axone.jsx";
import Books from "./pages/Books.jsx";
import Recommendations from "./pages/Recommendations.jsx";
import Guidelines from "./pages/Guidelines.jsx";
import Surveys from "./pages/Surveys.jsx";
import Gallery from "./pages/Gallery.jsx";
import Contact from "./pages/Contact.jsx";
import Bylaws from "./pages/Bylaws.jsx";
import EndorsementPolicy from "./pages/EndorsementPolicy.jsx";
import MinutesOfAGM from "./pages/MinutesOfAGM.jsx";
import FSNCCRecipients from "./pages/FSNCCRecipients.jsx";
import HonoraryFSNCC from "./pages/HonoraryFSNCC.jsx";
import MembershipRegister from "./pages/MembershipRegister.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import TotalMembers from "./pages/admin/TotalMembers.jsx";
import Notifications from "./pages/admin/Notifications.jsx";
import Mailer from "./pages/admin/Mailer.jsx";
import PaymentHistory from "./pages/admin/PaymentHistory.jsx";
import PopupManager from "./pages/admin/PopupManager.jsx";


import "./App.css";

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <main className={isAdminRoute ? "" : "app-main"}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/founder-members" element={<FounderMembers />} />
          <Route path="/board-members" element={<BoardMembers />} />
          <Route path="/working-committee" element={<WorkingCommittee />} />
          <Route path="/membership/become-a-member" element={<BecomeMember />} />
          <Route path="/membership/list" element={<MembershipList />} />
          <Route path="/college/board" element={<CollegeBoard />} />
          <Route path="/college/fellowship" element={<Fellowship />} />
          <Route path="/college/fellows" element={<Fellows />} />
          <Route path="/college/login" element={<ApplyFNCC />} />
          <Route path="/events/annual-conferences" element={<AnnualConferences />} />
          <Route path="/events/midterm-cme" element={<MidtermCME />} />
          <Route path="/events/webinars" element={<Webinars />} />
          <Route path="/events/cn3c" element={<CN3C />} />
          <Route path="/events/cn2c" element={<CN2C />} />
          <Route path="/events/regional-meetings" element={<RegionalMeetings />} />
          <Route path="/events/endorsed-meetings" element={<EndorsedMeetings />} />
          <Route path="/publications/axone" element={<Axone />} />
          <Route path="/publications/books" element={<Books />} />
          <Route path="/publications/recommendations" element={<Recommendations />} />
          <Route path="/publications/guidelines" element={<Guidelines />} />
          <Route path="/publications/surveys" element={<Surveys />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/by-law" element={<Bylaws />} />
          <Route path="/endorsement-policy"element={<EndorsementPolicy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="/minute-of-agm" element={<MinutesOfAGM />} />
          <Route path="/fsncc" element={<FSNCCRecipients />} />
          <Route path="/honory-of-fncc" element={<HonoraryFSNCC />} />
          <Route path="/register" element={<MembershipRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />}>
            <Route index element={<Navigate to="/admin/members" replace />} />
            <Route path="members" element={<TotalMembers />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="mailer" element={<Mailer />} />
            <Route path="payments" element={<PaymentHistory />} />
            <Route path="popup" element={<PopupManager />} />
          </Route>
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </>
  );
}
