// src/firebase/firestoreService.ts
import { doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";  // ✅ correct path // <-- same initializer file

export const saveUsername = async (uid: string, username: string) => {
  const userRef = doc(db, "users", uid);
  await setDoc(userRef, { username }, { merge: true });
};
