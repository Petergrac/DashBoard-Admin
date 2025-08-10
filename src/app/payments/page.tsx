import { DataTable } from "./data-tables";
import { columns } from "./columns";
type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed" | "completed";
  email: string;
  username: string;
};

const payments: Payment[] = [
  {
    id: "a1b2c3d4",
    amount: 99,
    status: "pending",
    email: "alice@example.com",
    username: "alice_w",
  },
  {
    id: "e5f6g7h8",
    amount: 150,
    status: "processing",
    email: "bob@example.com",
    username: "bobby_dev",
  },
  {
    id: "i9j0k1l2",
    amount: 200,
    status: "completed",
    email: "charlie@example.com",
    username: "charlie_codes",
  },
  {
    id: "m3n4o5p6",
    amount: 75,
    status: "failed",
    email: "dana@example.com",
    username: "dana_designs",
  },
  {
    id: "q7r8s9t0",
    amount: 180,
    status: "completed",
    email: "eric@example.com",
    username: "eric_js",
  },
  {
    id: "u1v2w3x4",
    amount: 120,
    status: "pending",
    email: "fiona@example.com",
    username: "fiona_node",
  },
  {
    id: "y5z6a7b8",
    amount: 300,
    status: "processing",
    email: "george@example.com",
    username: "geo_ai",
  },
  {
    id: "c9d0e1f2",
    amount: 250,
    status: "completed",
    email: "hannah@example.com",
    username: "hannah_ux",
  },
  {
    id: "g3h4i5j6",
    amount: 85,
    status: "failed",
    email: "ian@example.com",
    username: "ian_ml",
  },
  {
    id: "k7l8m9n0",
    amount: 400,
    status: "completed",
    email: "julia@example.com",
    username: "julia_react",
  },
  {
    id: "o1p2q3r4",
    amount: 95,
    status: "pending",
    email: "kevin@example.com",
    username: "kevin_sql",
  },
  {
    id: "s5t6u7v8",
    amount: 130,
    status: "processing",
    email: "lisa@example.com",
    username: "lisa_cloud",
  },
  {
    id: "w9x0y1z2",
    amount: 60,
    status: "failed",
    email: "mike@example.com",
    username: "mike_docker",
  },
  {
    id: "a3b4c5d6",
    amount: 175,
    status: "completed",
    email: "nina@example.com",
    username: "nina_devops",
  },
  {
    id: "e7f8g9h0",
    amount: 110,
    status: "pending",
    email: "oliver@example.com",
    username: "oliver_ui",
  },
  {
    id: "i1j2k3l4",
    amount: 145,
    status: "processing",
    email: "paula@example.com",
    username: "paula_css",
  },
  {
    id: "m5n6o7p8",
    amount: 220,
    status: "completed",
    email: "quinn@example.com",
    username: "quinn_vue",
  },
  {
    id: "q9r0s1t2",
    amount: 310,
    status: "failed",
    email: "ryan@example.com",
    username: "ryan_ts",
  },
  {
    id: "u3v4w5x6",
    amount: 260,
    status: "completed",
    email: "sophia@example.com",
    username: "sophia_ai",
  },
  {
    id: "y7z8a9b0",
    amount: 140,
    status: "pending",
    email: "tom@example.com",
    username: "tom_next",
  },
];

const getData = async (): Promise<Payment[]> => {
  return payments;
};
const PaymentsPage = async () => {
  const data = await getData();
  return (
    <div>
      <div className="mb-8 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default PaymentsPage;
