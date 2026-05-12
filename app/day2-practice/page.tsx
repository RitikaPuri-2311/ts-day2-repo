/**
 * DAY 2 — TypeScript with React
 * Topics:
 * 1. Typed Props
 * 2. Typed Events
 * 3. Typed Hooks
 * 4. Custom Hooks
 * 5. Typed Context
 * 6. Typed Components
 */

"use client";

import React,
{
  useState,
  useRef,
  useContext,
  createContext
} from "react";


/* ======================================================
   1. INTERFACES & TYPES
====================================================== */

interface User {
  id: string;
  name: string;
  email: string;
}

type CreateUserInput = {
  name: string;
  email: string;
};


/* ======================================================
   2. TYPED PROPS
====================================================== */

/**
 * Props are data passed from parent → child
 */

interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

function Button({
  label,
  onClick,
  disabled
}: ButtonProps) {

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "10px",
        margin: "10px",
        background: "black",
        color: "white"
      }}
    >
      {label}
    </button>
  );
}


/* ======================================================
   3. TYPED EVENTS
====================================================== */

/**
 * React.ChangeEvent<HTMLInputElement>
 * used for input events
 */

function LoginForm() {

  const [email, setEmail] =
    useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {

    setEmail(e.target.value);
  };

  /**
   * React.FormEvent<HTMLFormElement>
   * used for form submit
   */

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ): void => {

    e.preventDefault();

    console.log(email);
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="email"
        value={email}
        onChange={handleChange}
        placeholder="Enter email"
      />

      <button type="submit">
        Submit
      </button>

    </form>
  );
}


/* ======================================================
   4. TYPED useState
====================================================== */

/**
 * useState<User[]>
 * users state ONLY stores User objects
 */

function UsersExample() {

  const [users, setUsers] =
    useState<User[]>([]);

  const addUser = (): void => {

    const newUser: User = {
      id: Date.now().toString(),
      name: "Ritika",
      email: "abc@gmail.com"
    };

    setUsers((prev) => [
      ...prev,
      newUser
    ]);
  };

  return (
    <div>

      <button onClick={addUser}>
        Add User
      </button>

      {users.map((user) => (
        <p key={user.id}>
          {user.name}
        </p>
      ))}

    </div>
  );
}


/* ======================================================
   5. TYPED useRef
====================================================== */

/**
 * useRef<HTMLInputElement>(null)
 * reference to input element
 */

function InputFocus() {

  const inputRef =
    useRef<HTMLInputElement>(null);

  const focusInput = (): void => {

    inputRef.current?.focus();
  };

  return (
    <div>

      <input
        ref={inputRef}
        placeholder="Focus me"
      />

      <button onClick={focusInput}>
        Focus Input
      </button>

    </div>
  );
}


/* ======================================================
   6. CUSTOM HOOKS
====================================================== */

/**
 * reusable logic
 */

interface UseCounterReturn {
  count: number;

  increment: () => void;

  decrement: () => void;
}

function useCounter():
  UseCounterReturn {

  const [count, setCount] =
    useState<number>(0);

  const increment = (): void => {
    setCount((prev) => prev + 1);
  };

  const decrement = (): void => {
    setCount((prev) => prev - 1);
  };

  return {
    count,
    increment,
    decrement
  };
}

function Counter() {

  const {
    count,
    increment,
    decrement
  } = useCounter();

  return (
    <div>

      <h2>{count}</h2>

      <button onClick={increment}>
        +
      </button>

      <button onClick={decrement}>
        -
      </button>

    </div>
  );
}


/* ======================================================
   7. TYPED CONTEXT API
====================================================== */

/**
 * global state sharing
 */

interface ThemeContextType {
  theme: string;

  toggleTheme: () => void;
}

/**
 * common pitfall:
 * createContext({})
 * BAD practice
 */

const ThemeContext =
  createContext<
    ThemeContextType | undefined
  >(undefined);


interface ThemeProviderProps {
  children: React.ReactNode;
}

function ThemeProvider({
  children
}: ThemeProviderProps) {

  const [theme, setTheme] =
    useState<string>("light");

  const toggleTheme = (): void => {

    setTheme((prev) =>
      prev === "light"
        ? "dark"
        : "light"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}


/* ======================================================
   8. useContext
====================================================== */

function ThemeButton() {

  const context =
    useContext(ThemeContext);

  /**
   * strict null checking
   */

  if (!context) {
    throw new Error(
      "ThemeButton must be used inside ThemeProvider"
    );
  }

  return (
    <button
      onClick={context.toggleTheme}
    >
      Current Theme:
      {context.theme}
    </button>
  );
}


/* ======================================================
   9. MAIN COMPONENT
====================================================== */

export default function Day2Practice() {

  const handleClick = (): void => {
    console.log("Button clicked");
  };

  return (

    <ThemeProvider>

      <div
        style={{
          padding: "20px"
        }}
      >

        <h1>
          Day 2 React + TypeScript Practice
        </h1>

        {/* Typed Props */}
        <Button
          label="Save"
          onClick={handleClick}
        />

        {/* Typed Events */}
        <LoginForm />

        {/* Typed useState */}
        <UsersExample />

        {/* Typed useRef */}
        <InputFocus />

        {/* Custom Hooks */}
        <Counter />

        {/* Typed Context */}
        <ThemeButton />

      </div>

    </ThemeProvider>
  );
}


/* ======================================================
   IMPORTANT NOTES
====================================================== */

/**
 * useState<User[]>([])
 * generic type
 */

/**
 * React.ChangeEvent<HTMLInputElement>
 * input event typing
 */

/**
 * React.FormEvent<HTMLFormElement>
 * form typing
 */

/**
 * Props:
 * parent → child communication
 */

/**
 * Context:
 * global state management
 */

/**
 * Custom Hook:
 * reusable logic
 */

/**
 * useRef:
 * DOM reference access
 */

/**
 * Avoid:
 * any
 */