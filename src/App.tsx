import { Navigate, Route, Routes, useParams } from "react-router-dom";
import CookieConsent from "./components/cookies/CookieConsent";
import SiteRouter from "./lib/SiteRouter";
import NotFound from "./pages/other/NotFound";
import Member from "./pages/people/Member";
import People from "./pages/people/People";

/** Old addresses had the department in them: /people/software-engineering/insha. */
const WithoutDepartment = () => <Navigate to={`/people/${useParams().name}`} replace />;

/** Routes use app paths, which src/lib/site.ts maps to this site's addresses: /people/insha -> /insha. */
const App = () => (
  <SiteRouter>
    <Routes>
      <Route path="/people" element={<People />} />
      <Route path="/people/muhammadqasim" element={<Navigate to="/ceo" replace />} />
      <Route path="/people/:name" element={<Member />} />
      <Route path="/people/:dept/:name" element={<WithoutDepartment />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <CookieConsent />
  </SiteRouter>
);

export default App;
