import type { Metadata } from "next";
import { AccountClient } from "./account-client";

export const metadata: Metadata = {
  title: "Account",
  description: "Sign in to access your Premium plan and saved learning progress.",
};

export default function AccountPage() {
  return <AccountClient />;
}
