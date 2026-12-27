import Clients from "@/components/dashboard/Clients";
import { getCurrentUser } from "@/helpers/auth";
import { redirect } from "next/navigation";
import connectDB from "@/database/connection";
import User from "@/database/models/User";

export const revalidate = 0;

const fetchClients = async () => {
  await connectDB();
  const data = await User.find({
    role: "client",
  }).sort({ createdAt: -1 });

  const dataJSON = JSON.stringify(data);
  return JSON.parse(dataJSON);
};

const ClientsPage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/");
  }

  if (user.role !== "doctor") {
    redirect("/dashboard");
  }

  const clients = await fetchClients();
  return <Clients data={clients} />;
};

export default ClientsPage;
