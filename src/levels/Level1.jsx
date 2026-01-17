import Counter from "../components/Counter";
import StudentCard from "../components/StudentCard";
import Header from "../components/Header";
const Level1 = () => {
  let data = [
    {
      name: "Mubeen Ul Islam",
      rollNo: 123456,
      batch: 16,
      favorateLanguage: "English",
    },
    {
      name: "Zaheer",
      rollNo: 123789,
      batch: 16,
      favorateLanguage: "Sindi",
    },
    {
      name: "Hassan",
      rollNo: 654321,
      batch: 16,
      favorateLanguage: "Arabic",
    },
    {
      name: "Shayan",
      rollNo: 987654,
      batch: 16,
      favorateLanguage: "Spanish",
    },
    {
      name: "Laraib",
      rollNo: 852654,
      batch: 16,
      favorateLanguage: "Urdu",
    },
  ];
  return (
    <>
    <Header />
      <div className="flex flex-col items-center my-5">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6">
          Task 1: React Playground App
        </h1>
        <StudentCard data={data} />
        <h1 className="text-3xl font-semibold text-gray-800 mb-6">
          Task 2: Emoji Counter Game
        </h1>
        <Counter />
      </div>
    </>
  );
};
export default Level1;
