import Navbar from "./Nav/Nav.jsx";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="flex">
      {/* 左侧导航栏：禁止被压缩 */}
      <div className="shrink-0">
        <Navbar />
      </div>

      {/* 右侧内容区 */}
      <div className="flex-1">
        <div className="pt-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default App;
