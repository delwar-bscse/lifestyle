 
import React from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { LuTarget } from "react-icons/lu";
import { LuLayoutDashboard } from "react-icons/lu";
import { FaUserDoctor } from "react-icons/fa6";
import { PiUserListBold } from "react-icons/pi";
import { MdLocalHospital } from "react-icons/md";
import { BiSolidMessageSquareEdit } from "react-icons/bi";
import { MdOutlinePrivacyTip } from "react-icons/md";
import { MdOutlinePassword } from "react-icons/md";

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
    icon: <FaUserDoctor />,
    title: "Doctor List",
    label: "/doctor-list",
  },
  {
    id: 4,
    icon: <PiUserListBold />,
    title: "Subscriber List",
    label: "/subscriber-list",
  },
  {
    id: 5,
    icon: <MdLocalHospital />,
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
    icon: <MdOutlinePrivacyTip />,
    title: "Privacy Policy",
    label: "/privacy-policy",
  },
  {
    id: 8,
    icon: <BiSolidMessageSquareEdit />,
    title: "Terms & Condition",
    label: "/terms-and-condition",
  },
  {
    id: 9,
    icon: <MdOutlinePassword />,
    title: "Change Password",
    label: "/change-password",
  }
];