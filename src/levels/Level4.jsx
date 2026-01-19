import Header from "../components/Header";
import RandomJokeGenerator from "../components/RandomJokeGenerator";
import JustForYou from "./level3/JustForYou";
const Level4 = () => {
  return (
    <>
      <Header />
      <div className="flex flex-col items-center my-5">
        <div className="">
          <h1 className="text-3xl text-center font-semibold text-gray-800 mb-6">
            Task 7: Fake Store Viewer
          </h1>
          <JustForYou />
        </div>
        <div className="">
          <h1 className="text-3xl text-center font-semibold text-gray-800 mb-6">
            Task 8: Random Joke Generator
          </h1>
          <RandomJokeGenerator />
        </div>
      </div>
    </>
  );
};
export default Level4;
