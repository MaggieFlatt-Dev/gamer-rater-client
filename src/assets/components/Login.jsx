import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const Login = () => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const existDialog = useRef();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    fetch(`http://localhost:8000/login`, {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((authInfo) => {
        if (authInfo) {
          localStorage.setItem("token", JSON.stringify(authInfo));
          navigate("/");
        } else {
          existDialog.current.showModal();
        }
      });
  };

  return (
    <main className="bg-gray-700 min-h-screen">
      <dialog classname="bg-gray-50" ref={existDialog}>
        <div>User does not exist</div>
        <button
          className="blue-400"
          onClick={(e) => existDialog.current.close()}
        >
          Close
        </button>
      </dialog>

      <section>
        <form className="bg-gray-700 flex flex-col" onSubmit={handleLogin}>
          <h1 className="text-4xl text-white mt-7 mb-3 flex justify-center">
            Gamer Rater
          </h1>
          <h2 className="text-xl text-white mb-10 flex justify-center">
            Please sign in
          </h2>
          <fieldset className="mb-4 text-white flex justify-center">
            <label htmlFor="inputEmail"> Email address: </label>
            <input
              type="email"
              id="inputEmail"
              value={email}
              onChange={(evt) => setEmail(evt.target.value)}
              className="text text-white pl-2"
              placeholder="Enter Email address"
              required
              autoFocus
            />
          </fieldset>
          <fieldset className="mb-4 text-white flex justify-center">
            <label htmlFor="inputPassword"> Password: </label>
            <input
              type="password"
              id="inputPassword"
              value={password}
              onChange={(evt) => setPassword(evt.target.value)}
              className="text text-white pl-2"
              placeholder="Enter Password"
            />
          </fieldset>
          <fieldset className="flex justify-center">
            <button
              type="submit"
              className="p-3 rounded-md bg-blue-600 text-blue-100"
            >
              Sign in
            </button>
          </fieldset>
        </form>
      </section>
      <div>
        <section>
          <Link
            className="text-blue-500 hover:text-blue-800 flex justify-center"
            to="/register"
          >
            Not a member yet?
          </Link>
        </section>
      </div>
    </main>
  );
};
