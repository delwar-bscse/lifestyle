export type TUser = {
  id: string
  name: string
  email: string
  number: string
  location: string
  status: "Inactive" | "Active"
}


export type TSubscription = {
  id: string;
  name: string;
  image: string;
  email: string;
  activeDate: string;
  expireDate: string;
  status: "Active" | "Inactive";
};


export type TSupport = {
  id: string;
  name: string;
  image: string;
  email: string;
  date: string;
  status: "Pending" | "Solved";
};