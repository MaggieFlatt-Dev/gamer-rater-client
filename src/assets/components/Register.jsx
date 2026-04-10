import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export const Register = () => {
  const [username, setUsername] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [firstName, setFirstName] = useState();
  const [lastName, setLastName] = useState();
  const existDialog = useRef();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    fetch(`http://localhost:8000/register`, {
      method: "POST",
      body: JSON.stringify({
        username,
        email,
        password,
        first_name: firstName,
        last_name: lastName,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((authInfo) => {
        if (authInfo && authInfo.token) {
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
        <form className="bg-gray-700 flex flex-col" onSubmit={handleRegister}>
          <h1 className="text-4xl text-white mt-7 mb-3 flex justify-center">
            Gamer Rater
          </h1>
          <h2 className="text-xl text-white mb-10 flex justify-center">
            Register new account
          </h2>
          <fieldset className="mb-4 text-white flex justify-center">
            <label htmlFor="firstName"> First name: </label>
            <input
              type="text"
              id="firstName"
              value={firstName}
              onChange={(evt) => setFirstName(evt.target.value)}
              className="text text-white pl-2"
              placeholder="Input First Name"
              required
              autoFocus
            />
          </fieldset>
          <fieldset className="mb-4 text-white flex justify-center">
            <label htmlFor="lastName"> Last name: </label>
            <input
              type="text"
              id="lastName"
              value={lastName}
              onChange={(evt) => setLastName(evt.target.value)}
              className="text text-white pl-2"
              placeholder="Input Last Name"
              required
              autoFocus
            />
          </fieldset>
          <fieldset className="mb-4 text-white flex justify-center">
            <label htmlFor="inputEmail"> Email address: </label>
            <input
              type="email"
              id="inputEmail"
              value={email}
              onChange={(evt) => setEmail(evt.target.value)}
              className="text text-white pl-2"
              placeholder="Input Email"
              required
              autoFocus
            />
          </fieldset>
          <fieldset className="mb-4 text-white flex justify-center">
            <label htmlFor="inputUsername"> Username: </label>
            <input
              type="text"
              id="inputUsername"
              value={username}
              onChange={(evt) => setUsername(evt.target.value)}
              className="text text-white pl-2"
              placeholder="Input Username"
              required
              autoFocus
            />
          </fieldset>
          <fieldset className="mb-4 text-white flex justify-center">
            <label htmlFor="inputPassword"> Password </label>
            <input
              type="password"
              id="inputPassword"
              value={password}
              onChange={(evt) => setPassword(evt.target.value)}
              className="text text-white pl-2"
              placeholder="Input Password"
            />
          </fieldset>
          <fieldset className="flex justify-center">
            <button
              type="submit"
              className="p-3 rounded-md bg-blue-600 text-blue-100"
            >
              Register
            </button>
          </fieldset>
        </form>
      </section>
      <div className="loginLinks">
        <section className="link--register">
          <Link
            className="text-blue-500 hover:text-blue-800 flex justify-center"
            to="/login"
          >
            Already have an account?
          </Link>
        </section>
      </div>
    </main>
  );
};
