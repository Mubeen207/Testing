import Header from "../components/Header";
import Layout from "./level3/Layout";
import Headerr from "./level3/Header";
import Sidebar from "./level3/Sidebar";
import Main from "./level3/Main";
import Footer from "./level3/Footer";
import JustForYou from "./level3/JustForYou";

const Level3 = () => {
  return (
    <>
      <Header />
      <div className="my-5">
        <div>

        <h1 className="text-3xl text-center font-semibold text-gray-800 mb-6">
          Task 5: Component Composition
        </h1>
      <Layout>
        <Headerr />
        <div className="flex flex-1">
          <Sidebar />
          <Main>
            <h2 className="text-2xl font-bold mb-4">Main Content Area</h2>
            <p>
              This is the main content passed as children to Main component.
            </p>
          </Main>
        </div>
        <Footer />
      </Layout>
        </div>
        <div className="flex flex-col items-center mt-5">
        <h1 className="text-3xl text-center font-semibold text-gray-800 mb-6">
          Task 6: Product Card Generator
        </h1>
            <JustForYou />
        </div>
      </div>
    </>
  );
};
export default Level3;
