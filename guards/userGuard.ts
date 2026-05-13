import { User }
from "@/types/user";


export function isUser(
  obj: unknown
): obj is User {

  if (
    typeof obj !== "object" ||
    obj === null
  ) {
    return false;
  }

  const user = obj as User;

  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string"
  );
}