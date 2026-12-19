import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sandbox Payment Simulation",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MockCheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
