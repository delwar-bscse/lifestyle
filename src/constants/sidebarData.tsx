
import React from "react";
import { LuLayoutDashboard } from "react-icons/lu";
import { MdOutlinePrivacyTip } from "react-icons/md";
import { PiUserCircleLight } from "react-icons/pi";
import { LuLayers2 } from "react-icons/lu";
import { RxTarget } from "react-icons/rx";
import { PiUserSwitch } from "react-icons/pi";
import { BsJournalText } from "react-icons/bs";
import { LuUserRound } from "react-icons/lu";
import { TfiHeadphoneAlt } from "react-icons/tfi";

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
    icon: <PiUserCircleLight />,
    title: "User management",
    label: "/user-management",
  },
  {
    id: 5,
    icon: <LuLayers2 />,
    title: "Category Management",
    label: "/category-management",
  },
  {
    id: 6,
    icon: <RxTarget />,
    title: "Subscription Management",
    label: "/subscription-management",
  },
  {
    id: 3,
    icon: <PiUserSwitch />,
    title: "Subscribe User",
    label: "/subscribe-user",
  },
  {
    id: 4,
    icon: <TfiHeadphoneAlt />,
    title: "Support Request",
    label: "/support-request",
  },
  {
    id: 7,
    icon: <MdOutlinePrivacyTip />,
    title: "Privacy Policy",
    label: "/privacy-policy",
  },
  {
    id: 8,
    icon: <BsJournalText />,
    title: "Terms & Condition",
    label: "/terms-and-condition",
  },
  {
    id: 9,
    icon: <LuUserRound />,
    title: "My Profile",
    label: "/profile",
  }
];