import NavBarMenuApp from "../components/NavBarMenuApp";
import FooterApp from "../components/FooterApp";
import { Outlet } from "react-router-dom"; // dodaj ten import

function RootLayout() {
  return (
    <>
      <NavBarMenuApp />
      <main>
        <Outlet /> {/* zamiast {children} */}
      </main>
      <FooterApp />
    </>
  );
}
export default RootLayout;
