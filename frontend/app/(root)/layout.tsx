import Navbar from "@/components/helpers/navbar";
import { ChildProps } from "@/types";

const Layout = ({ children }: ChildProps) => {
  return (
    <div className="flex w-full flex-1 flex-col gap-4 p-4">
      <Navbar />
      <div className="flex-1">{children}</div>
    </div>
  );
};

export default Layout;
