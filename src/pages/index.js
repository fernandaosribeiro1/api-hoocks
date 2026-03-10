
import { use } from "react";
import { usersPromise } from "./api/api";
import UserList from "@/components/UserList";

export default function Home() {
  const users = use(usersPromise);

  return (
    <>
      <UserList users={users} />
    </>
  );
}