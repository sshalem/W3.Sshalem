/*


*/

import { Outlet, useLocation } from "react-router-dom";
import { Subject } from "../../../../components";

const LinuxDeploy = () => {
  let location = useLocation();
  return (
    <section>
      {location.pathname === "/devops/linux-deploy" ? (
        <Subject title="Linux Deployment ...">{<div></div>}</Subject>
      ) : (
        <main className="css-page-content">
          <Outlet />
        </main>
      )}
    </section>
  );
};

export default LinuxDeploy;
