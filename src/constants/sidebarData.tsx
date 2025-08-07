 
import React from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";
import { LuLayoutDashboard } from "react-icons/lu";

export type TMenuItem = {
  id: number;
  icon: React.ReactNode;
  title: string;
  label: string;
};


export const sidebarData: TMenuItem[] = [
  {
    id: 1,
    icon: <LuLayoutDashboard />,
    title: "Overview",
    label: "/",
  },
  {
    id: 2,
    icon: <FaRegUserCircle />,
    title: "User List",
    label: "/user-list",
  },
  {
    id: 3,
    icon: <FaRegUserCircle />,
    title: "Doctor List",
    label: "/doctor-list",
  },
  {
    id: 4,
    icon: <FaRegUserCircle />,
    title: "Subscriber List",
    label: "/subscriber-list",
  },
  {
    id: 5,
    icon: <FaRegUserCircle />,
    title: "Health Category",
    label: "/health-category",
  },
  {
    id: 6,
    icon: <LuTarget />,
    title: "Subscription",
    label: "/subscription",
  },
  {
    id: 7,
    icon: <FaRegUserCircle />,
    title: "Privacy Policy",
    label: "/privacy-policy",
  },
  {
    id: 8,
    icon: <FaRegUserCircle />,
    title: "Terms & Condition",
    label: "/terms-and-condition",
  },
  {
    id: 9,
    icon: <FaRegUserCircle />,
    title: "Change Password",
    label: "/change-password",
  }
];