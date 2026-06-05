import Navbar from "@/components/Shared/Navbar";
import Header from "@/components/Shared/Header";
import BreakingNews from "@/components/Shared/BreakingNews";

const MainLayout = ({ children }) => {
  return (
    <>
      <Header></Header>
      <BreakingNews></BreakingNews>
      <Navbar></Navbar>
      {children}
    </>
  );
};

export default MainLayout;
