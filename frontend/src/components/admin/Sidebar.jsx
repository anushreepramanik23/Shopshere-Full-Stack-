import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaChartBar,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  const menu = [
    {
      name: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/admin",
    },
    {
      name: "Products",
      icon: <FaBoxOpen />,
      path: "/admin/products",
    },
    {
      name: "Orders",
      icon: <FaShoppingCart />,
      path: "/admin/orders",
    },
    {
      name: "Users",
      icon: <FaUsers />,
      path: "/admin/users",
    },
    {
      name: "Analytics",
      icon: <FaChartBar />,
      path: "/admin/analytics",
    },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-10">
        ShopSphere Admin
      </h1>

      {menu.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          className={`flex items-center gap-3 p-3 rounded-lg mb-3 ${
            location.pathname === item.path
              ? "bg-blue-600"
              : "hover:bg-gray-700"
          }`}
        >
          {item.icon}
          {item.name}
        </Link>
      ))}
    </div>
  );
}

export default Sidebar;