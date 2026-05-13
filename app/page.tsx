"use client";

import {
  useEffect,
  useState
} from "react";

import { User }
from "@/types/user";


export default function Home() {

  const [users, setUsers] =
    useState<User[]>([]);


  async function fetchUsers() {

    const response =
      await fetch("/api/users");

    const result =
      await response.json();

    if (result.success) {
      setUsers(result.data);
    }
  }


  useEffect(() => {
    fetchUsers();
  }, []);


  return (
    <main
      style={{
        padding: "20px"
      }}
    >

      <h1>
        Users API Practice
      </h1>

      {users.map((user) => (

        <div key={user.id}>

          <h3>{user.name}</h3>

          <p>{user.email}</p>

        </div>

      ))}

    </main>
  );
}