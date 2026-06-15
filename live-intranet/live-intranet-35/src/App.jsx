import React, { useEffect, useState } from "react";
import "./App.css";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
  Navigate
} from "react-router-dom";
import Dashboard from "./student/Dashboard";
import Users from "./pages/Users";
import FileManager from "./pages/FileManager";
import Order from "./pages/Order";
import Saved from "./pages/Saved";
import Setting from "./pages/Setting";
import AcademicAffairsForm from "./components/form/AcademicAffairsForm";
import GlobalNavBar from "./pages/GlobalNavBar";
import Login from "./pages/Login";
import EntityTable from "./components/form/EntityTable";
import ClubList from "./pages/ClubList";
import SpecificCard from "./pages/SpecificCard";
import EntityRegistrationForm from "./components/form/EntityRegistrationForm";
import RegisteredEntities from "./components/form/RegisteredEntities";
import JoinNow from "./components/form/JoinNow";
import Payment from "./components/form/Payment";
import DeptList from "./pages/DeptList";
import CommList from "./pages/CommList";
import AdminDashboard from "./pages/AdminDashboard";
import StudentSecretary from "./pages/StudentSecretary";
import StudentUpdatedPage from "./pages/secretary/StudentUpdatedPage";
import ProfessionalSociety from "./pages/ProfessionalSocietyList";
import JoinNowDetail from "./pages/JoinNowDetail";
import RegisterNewEntity from "./components/form/RegisterNewEntity";
import FacultyDashboard from "./faculty/FacultyDashboard";
import MediaRequest from "./faculty/MediaRequest";
import Home from "./pages/Home";
import AdminEventApproval from "./components/form/AdminEventApproval";
import ProtectedRoute from "./components/ProtectedRoutes";
import PageNotFound from "./PageNotFound";
import EventPublishedRequest from "./components/form/EventPublishedRequest";
import EventPublished from "./components/form/EventPublished";
// import RegisteredMemberList from "./components/form/RegisteredMemberList";
import Swal from "sweetalert2";
import MarkAttendance from "./pages/MarkAttendance";
import SessionCountdown from "./handleSession/SessionCountdown";
import EmailService from "./email/EmailService";
import TableVirtual from "./TableVirtual";
import ProposedCalendar from "./coord/ProposedCalendar";
import CoCurricularCoordinator from "./pages/CoCurricularCoordinator";
import AddBudget from "./coord/AddBudget";
import ProposedCalenderCoord from "./coord/ProposedCalenderCoord";
import ProposedCalendarRegDet from "./coord/ProposedCalendarRegDet";
import NewProposedCalendar from "./Admin/Dashboard/NewProposedCalendar";
import ExecutiveDashboard from "./officeExecutive/ExecutiveDashboard";
import AddEvent from "./officeExecutive/AddEvent";
import PublishYourEvent from "./faculty/PublishYourEvent";
import RegisteredMemberList from "./student/RegisteredMemberList";
import ProfilePictureCards from "./student/ProfilePictureCard";
import SideBar from "./components/Sidebar/SideBar";
import ClubDashboard from "./club/ClubDashboard";
import ClubProfile from "./club/ClubProfile";
import EventPublicationForm from "./club/EventPublicationForm";
import DepartmentDashboard from "./department/DepartmentDashboard";

import NewDashboard from "./NewDashboard/NewDashboard";
import DataAnalystDashboard from "./DataAnalyst/Dashboard/DataAnalystDashboard";
import SopPortalLayout from "./pages/SOPPortal/SOPPortalLayout";
import SOPOverview from "./pages/SOPPortal/SOPOverview";
import SOPPhase from "./pages/SOPPortal/SOPPhase";
import SOPTemplates from "./pages/SOPPortal/SOPTemplates";
import SOPDownload from "./pages/SOPPortal/SOPDownload";
import WhyJoinUs from "./pages/WhyJoinUs";
import PushNotification from "./pages/PushNotiAndNews/PushNotification";
import PushNewsAndViews from "./pages/PushNotiAndNews/PushNewsAndViews";
import NewAdminDashboard from "./Admin/Dashboard/NewAdminDashboard";
import MembershipAll from "./Admin/Dashboard/MembersPage/MembershipAll";
import GrpEvententity from "./student/PDFUploadEvent/GrpEvententity";
import CeremonyPdf from "./Admin/Dashboard/Ceremony/CeremonyPdf";
import ClubRatingPage from "./clubrate/ClubRatingPage";
import Calendar from "./pages/Calendar";
import CalenderPush from "./Admin/Dashboard/CalenderPush";
import ProfilePage from "./profile/ProfilePage";
import PushFeatureEvent from "./pages/PushNotiAndNews/PushFeatureEvent";
import AllThreeInOne from "./pages/PushNotiAndNews/AllThreeInOne";
import ProposedCalender from "./Admin/Dashboard/ProposedCalender";
import WhatsappGroup from "./student/WhatsappGroup";
import PostEvents from "./faculty/PostEvents";
import PostEventsList from "./Admin/Dashboard/PostEventsList";
import EventAttendence from "./Admin/Dashboard/EventAttendence";
import EventJoineeTable from "./Admin/Dashboard/EventJoineeTable";
import ReimbursementRequest from "./student/ReimbursementRequest";

import UploadEventReport from "./pages/UploadEventReport";
import StudentCoordinatorNomination from "./pages/StudentExecutiveNomination/StudentExecutiveNomination";

import EventPage from "./event_portal/pages/EventPage";
import EventAdminLoginPage from "./event_portal/pages/AdminLoginPage";
import EventAdminPage from "./event_portal/pages/AdminPage";

function RequireEventAdmin({ children }) {
  const isLoggedIn = Boolean(localStorage.getItem('admin_token'));
  return isLoggedIn ? children : <Navigate to="/event-admin/login" replace />;
}

function AppContent() {
  const location = useLocation();
  const isMicrosite = location.pathname === "/event" ||
                      location.pathname.startsWith("/event/") ||
                      location.pathname.startsWith("/event-admin");
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [showLogin, setShowLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isStudentSecretary, setIsStudentSecretary] = useState(false);
  const [isFaculty, setIsFaculty] = useState(false);
  const [isCo, setIsCo] = useState(false);
  const [isExecutive, setIsExecutive] = useState(false);
  const [isClub, setIsClub] = useState(false);
  const [isDepartment, setIsDepartment] = useState(false);
  const [isDataAnalyst, setIsDataAnalyst] = useState(false);
  const [user, setUser] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogin = () => {

    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
    setShowLogin(false);
  };

  const handleShowLogin = () => {
    setShowLogin(true);
  };

  useEffect(() => {
    localStorage.setItem("isLoggedIn", isLoggedIn);
  }, [isLoggedIn]);

  useEffect(() => {
    const getUser = JSON.parse(localStorage?.getItem("user"));
    const isCordinatorActive = getUser?.is_cordinator === "active";


    setUser(getUser);
    setIsAdmin(getUser?.role_name === "Admin");
    setIsStudentSecretary(getUser?.role_name === "Student Secretary");
    setIsFaculty(getUser?.role_name === "Faculty Advisory");
    setIsExecutive(getUser?.role_name === "Event Data Manager");
    setIsClub(getUser?.role_name === "Club");
    setIsDepartment(getUser?.role_name === "Department");
    setIsDataAnalyst(getUser?.role_name === "Data analyst" || getUser?.role_name === "Data Analyst" || getUser?.role_name === "Event Data Manager");
    setIsCo(
      (getUser?.role_name === "Co Curricular Coordinator" ||
        getUser?.role_name === "Faculty Advisory") &&
      isCordinatorActive
    );
  }, []);

  const isLoginPage = location.pathname === "/login";

  useEffect(() => {
    if (isMicrosite) {
      document.body.classList.add("microsite-active");
    } else {
      document.body.classList.remove("microsite-active");
    }
  }, [isMicrosite]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  useEffect(() => {
    // Check if there is no internet connection
    if (!navigator.onLine) {
      // Display a Swal notification if offline
      Swal.fire({
        title: "No Internet Connection",
        text: "You are not connected to the internet.",
        icon: "warning",
        confirmButtonText: "OK",
      });
    }

    // Optional: Listen for changes in the network status
    window.addEventListener("offline", () => {
      Swal.fire({
        title: "No Internet Connection",
        text: "You are now offline.",
        icon: "warning",
        confirmButtonText: "OK",
      });
    });

    window.addEventListener("online", () => {
      Swal.fire({
        title: "Back Online",
        text: "You are now connected to the internet.",
        icon: "success",
        confirmButtonText: "OK",
      });
    });

    // Cleanup event listeners when component is unmounted
    return () => {
      window.removeEventListener("offline", () => { });
      window.removeEventListener("online", () => { });
    };
  }, []);

  //token expire function

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);

    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const showNavBar = !isMicrosite;

  return (
    <div style={{ backgroundColor: 'var(--bg-main)', minHeight: '100vh' }}>
      {showNavBar && (
        <GlobalNavBar
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />
      )}

      <div style={isMicrosite ? {} : { display: "flex" }}>
        {isLoggedIn &&
          !isMicrosite &&
          location.pathname !== "/" &&
          (isAdmin ||
            /* isStudentSecretary ||
            isFaculty ||
            isCo ||
            isExecutive || */
            isClub || isDepartment || isDataAnalyst) && (
            <SideBar
              isMobileMenuOpen={isMobileMenuOpen}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
            />
          )}
        <div style={isMicrosite ? { width: '100%', paddingTop: 0, minWidth: 0, overflowX: 'hidden' } : { flex: 1, minWidth: 0, overflowX: 'hidden', paddingTop: showNavBar ? 100 : 0 }}>
          <Routes>
            <Route
              path="/"
              // element={<Dashboard onShowLogin={handleShowLogin} />}
              element={<NewDashboard onShowLogin={handleShowLogin} />}
            />
            {/* <Route
              path="/dummy"
              element={<StudentUpdatedPage onShowLogin={handleShowLogin} />}
            /> */}
            <Route 
            path="/club-dashboard"
            element={
              <ProtectedRoute allowedRoles={["Club"]} user={user}>
                <ClubDashboard />
              </ProtectedRoute>
            }
          />
          <Route 
            path="/department-dashboard"
            element={
              <ProtectedRoute allowedRoles={["Department"]} user={user}>
                <DepartmentDashboard />
              </ProtectedRoute>
            }
          />
          <Route 
            path="/event-publication"
            element={
              <ProtectedRoute allowedRoles={["Club", "Department"]} user={user}>
                <EventPublicationForm />
              </ProtectedRoute>
            }
          />
            <Route 
            path="/club-profile"
            element={
              <ProtectedRoute allowedRoles={["Club"]} user={user}>
                <ClubProfile />
              </ProtectedRoute>
            }
          />
            <Route
              path="/admin-dashboard"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <NewAdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/membership-and-cluster"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <MembershipAll />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ceremony-even-view"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <CeremonyPdf />
                </ProtectedRoute>
              }
            />

            {/* <Route
              path="/grouped-events-by-entity-form"
              element={
                <ProtectedRoute
                  allowedRoles={["Student Secretary"]}
                  user={user}
                >
                  <GrpEvententity onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            /> */}

            {/* isCo && (
              <>
                <Route
                  path="/Co-Curricular-Coordinator-dashboard"
                  element={
                    <ProtectedRoute
                      allowedRoles={[
                        "Co Curricular Coordinator",
                        "Faculty Advisory",
                      ]}
                      user={user}
                    >
                      <CoCurricularCoordinator />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/add-budget"
                  element={
                    <ProtectedRoute
                      allowedRoles={[
                        "Co Curricular Coordinator",
                        "Faculty Advisory",
                      ]}
                      user={user}
                    >
                      <AddBudget />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/registered-entities-coord"
                  element={
                    <ProtectedRoute
                      allowedRoles={[
                        "Co Curricular Coordinator",
                        "Faculty Advisory",
                      ]}
                      user={user}
                    >
                      <ProposedCalenderCoord />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/proposed-calendar-coord"
                  element={
                    <ProtectedRoute
                      allowedRoles={[
                        "Co Curricular Coordinator",
                        "Faculty Advisory",
                      ]}
                      user={user}
                    >
                      <ProposedCalendarRegDet />
                    </ProtectedRoute>
                  }
                />
              </>
            ) */}

            <Route
              path="/email/email-service"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <EmailService />
                </ProtectedRoute>
              }
            />
            <Route
              path="/push-notification"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <PushNotification />
                </ProtectedRoute>
              }
            />
            <Route
              path="/push-news-views"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <PushNewsAndViews />
                </ProtectedRoute>
              }
            />
            <Route
              path="/event-approval-request"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <AdminEventApproval onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/push-calender"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <CalenderPush onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/event-published-request"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <EventPublishedRequest onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/push-feature-events"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <PushFeatureEvent onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/event-attendance-list"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <EventAttendence onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/event-joinee-details-table"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <EventJoineeTable onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/event-published"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <EventPublished onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/proposed-calender-admin-table"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <NewProposedCalendar />
                </ProtectedRoute>
              }
            />
            <Route
              path="/notification-create-feature-news-admin"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <AllThreeInOne onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            {/* <Route
              path="/registered-members-list"
              element={
                <ProtectedRoute
                  allowedRoles={["Student Secretary"]}
                  user={user}
                >
                  <RegisteredMemberList onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ReimbursementRequest"
              element={
                <ProtectedRoute allowedRoles={["Student Secretary"]} user={user}>
                  <ReimbursementRequest onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/upload-event-report"
              element={
                <ProtectedRoute allowedRoles={["Student Secretary"]} user={user}>
                  <UploadEventReport onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mark-attendance"
              element={
                <ProtectedRoute
                  allowedRoles={["Student Secretary"]}
                  user={user}
                >
                  <MarkAttendance onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/join-whatsapp-group"
              element={
                <ProtectedRoute
                  allowedRoles={["Student Secretary", "Faculty Advisory"]}
                  user={user}
                >
                  <WhatsappGroup onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/proposed-calendarby-secretary"
              element={
                <ProtectedRoute allowedRoles={["Faculty Advisory"]} user={user}>
                  <ProposedCalendar onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/post-event-form-faculty"
              element={
                <ProtectedRoute allowedRoles={["Faculty Advisory"]} user={user}>
                  <PostEvents onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            /> */}
            <Route
              path="/post-events-list-admin"
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  <PostEventsList onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />

            {/* <Route
              path="/event-data-manager-dashboard"
              element={
                <ProtectedRoute
                  allowedRoles={["Event Data Manager"]}
                  user={user}
                >
                  <ExecutiveDashboard onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/event-data-manager-add-event"
              element={
                <ProtectedRoute
                  allowedRoles={["Event Data Manager"]}
                  user={user}
                >
                  <AddEvent onShowLogin={handleShowLogin} />
                </ProtectedRoute>
              }
            /> */}

            <Route
              path="/home"
              // element={<Home onShowLogin={handleShowLogin} />}
              element={<NewDashboard onShowLogin={handleShowLogin} />}
            />

            <Route
              path="/sop"
              element={
                <ProtectedRoute
                  allowedRoles={["Student Secretary", "Admin", "Faculty Advisory"]}
                  user={user}
                >
                  <SopPortalLayout />
                </ProtectedRoute>
              }
            >
              <Route path="overview" element={<SOPOverview />} />
              <Route path="phase/:phaseNumber" element={<SOPPhase />} />
              <Route path="templates" element={<SOPTemplates />} />
              <Route path="download" element={<SOPDownload />} />
            </Route>
            <Route
              path="/home-new-dashboard-testing"
              element={<NewDashboard />}
            />
            {/* <Route
              path="/student-secretary-dashboard"
              element={<Dashboard onShowLogin={handleShowLogin} />}
            /> */}
            <Route
              path="/media-update-request"
              element={<ProfilePictureCards onShowLogin={handleShowLogin} />}
            />
            <Route
              path="/my-profile"
              element={<ProfilePage onShowLogin={handleShowLogin} />}
            />
            {/* <Route
              path="/faculty-advisory-dashboard"
              element={<FacultyDashboard onShowLogin={handleShowLogin} />}
            /> */}
            <Route
              path="/publishEvent"
              element={<PublishYourEvent onShowLogin={handleShowLogin} />}
            />
            <Route
              path="/join-now"
              element={<JoinNow onShowLogin={handleShowLogin} />}
            />

            <Route path="/why-join-us" element={<WhyJoinUs />} />

            <Route
              path="/media-request"
              element={<MediaRequest onShowLogin={handleShowLogin} />}
            />
            <Route
              path="/Register-New-Entity"
              element={<RegisterNewEntity onShowLogin={handleShowLogin} />}
            />
            <Route
              path="/paynow"
              element={<Payment onShowLogin={handleShowLogin} />}
            />
            <Route
              path="/configuration"
              // element={
              //   isLoggedIn ? (
              //     <Users />
              //   ) : (
              //     <Dashboard onShowLogin={handleShowLogin} />
              //   )
              // }
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  {isLoggedIn ? (
                    <Users />
                  ) : (
                    // <Dashboard onShowLogin={handleShowLogin} />
                    <NewDashboard onShowLogin={handleShowLogin} />
                  )}
                </ProtectedRoute>
              }
            />

            <Route
              path="/entityTable"
              // element={
              //   isLoggedIn ? (
              //     <EntityTable />
              //   ) : (
              //     <Dashboard onShowLogin={handleShowLogin} />
              //   )
              // }
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  {isLoggedIn ? (
                    <EntityTable />
                  ) : (
                    // <Dashboard onShowLogin={handleShowLogin} />
                    <NewDashboard onShowLogin={handleShowLogin} />
                  )}
                </ProtectedRoute>
              }
            />
            <Route
              path="/file-manager"
              element={
                isLoggedIn ? (
                  <FileManager />
                ) : (
                  <Dashboard onShowLogin={handleShowLogin} />
                )
              }
            />
            {/* <Route path="/club-rating" element={<ClubRatingPage />} /> */}
            <Route
              path="/order"
              element={
                isLoggedIn ? (
                  <Order />
                ) : (
                  <Dashboard onShowLogin={handleShowLogin} />
                )
              }
            />
            <Route
              path="/saved"
              element={
                isLoggedIn ? (
                  <Saved />
                ) : (
                  <Dashboard onShowLogin={handleShowLogin} />
                )
              }
            />
            <Route
              path="/settings"
              element={
                isLoggedIn ? (
                  <Setting />
                ) : (
                  <Dashboard onShowLogin={handleShowLogin} />
                )
              }
            />
            <Route path="/clubs" element={<ClubList />} />
            {/* <Route path="/dummy-react-window" element={<TableVirtual />}  */}
            {/* <Route path="/mark-event-attendance" element={<MarkAttendance />} /> */}
            <Route path="/department-society" element={<DeptList />} />
            <Route
              path="/professional-society"
              element={<ProfessionalSociety />}
            />
            <Route path="/communities" element={<CommList />} />
            <Route
              path="/join-now-detailed-page/"
              element={<JoinNowDetail />}
            />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />

            <Route
              path="/af"
              element={
                isLoggedIn ? (
                  <AcademicAffairsForm />
                ) : (
                  <Dashboard onShowLogin={handleShowLogin} />
                )
              }
            />
            <Route
              path="/EntityRegistrationForm"
              element={
                isLoggedIn ? (
                  <EntityRegistrationForm />
                ) : (
                  <Dashboard onShowLogin={handleShowLogin} />
                )
              }
            />
            <Route
              path="/registered-entities"
              // element={
              //   isLoggedIn ? (
              //     <RegisteredEntities />
              //   ) : (
              //     <Dashboard onShowLogin={handleShowLogin} />
              //   )
              // }
              element={
                <ProtectedRoute allowedRoles={["Admin"]} user={user}>
                  {isLoggedIn ? (
                    <RegisteredEntities />
                  ) : (
                    <Dashboard onShowLogin={handleShowLogin} />
                  )}
                </ProtectedRoute>
              }
            />


            {/* <Route
              path="/student-executive-nomination"
              element={<StudentCoordinatorNomination onShowLogin={handleShowLogin} />}
            /> */}

            {/* Event Portal Routes */}
            <Route path="/event" element={<EventPage />} />
            <Route
              path="/event-admin/login"
              element={<EventAdminLoginPage onLogin={() => {
                window.location.href = "/event-admin";
              }} />}
            />
            <Route
              path="/event-admin"
              element={
                <RequireEventAdmin>
                  <EventAdminPage onLogout={() => {
                     localStorage.removeItem('admin_token');
                     window.location.href = "/event-admin/login";
                  }} />
                </RequireEventAdmin>
              }
            />

            <Route
              path="/data-analyst-dashboard"
              element={
                <ProtectedRoute allowedRoles={["Admin", "Data Analyst", "Data analyst", "Event Data Manager"]} user={user}>
                  <DataAnalystDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </div>
      </div>
      {showLogin && (
        <Login onLogin={handleLogin} onClose={() => setShowLogin(false)} />
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
