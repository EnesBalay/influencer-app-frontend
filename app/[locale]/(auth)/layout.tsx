import React from "react";
import Header from "@/components/Header";

type Props = {
  children: React.ReactNode;
};

export default function LoginRegisterLayout({ children }: Props) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex items-center justify-center flex-wrap flex-1 my-10">
        {children}
      </div>
    </div>
  );
}
