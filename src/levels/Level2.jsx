import Header from "../components/Header";
import SignupForm from "../components/SignupForm";
import TodoApp from "../components/TodoApp";
const Level2 = () => {
  return (
    <>
      <Header />
      <div className="flex flex-col items-center my-5">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6">
          Task 3: Mini Signup Form
        </h1>
        <SignupForm />
        <h1 className="text-3xl font-semibold text-gray-800 mb-6">
          Task 4: Todo App with Rules
        </h1>
        <TodoApp />
      </div>
    </>
  );
};
export default Level2;
