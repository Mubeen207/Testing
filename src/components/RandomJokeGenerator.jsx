import { useEffect, useState } from "react";
const RandomJokeGenerator = () => {
  const [joke, setJoke] = useState("");
  const fetchJoke = async () => {
    const response = await fetch("https://v2.jokeapi.dev/joke/Any");
    const data = await response.json();

    if (data.type === "single") {
      setJoke(data.joke);
    } else {
      setJoke(`${data.setup} ${data.delivery}`);
    }
  };
  useEffect(() => {
    fetchJoke();
  }, []);
  return (
    <div className="">
      <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md w-full text-center">
        <h3 className="text-2xl font-bold mb-4 text-purple-600">
          😂 Random Joke
        </h3>
        <p className="text-gray-700 mb-6">{joke}</p>
        <button
          onClick={fetchJoke}
          className="bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 rounded-full transition duration-300 cursor-pointer"
        >
          New Joke
        </button>
      </div>
    </div>
  );
};
export default RandomJokeGenerator;
