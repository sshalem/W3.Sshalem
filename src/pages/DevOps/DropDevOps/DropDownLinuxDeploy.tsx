import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { SideDropdownLink, SideDropDownTopic } from "../../../components";

const DropDownLinuxDeploy = () => {
  const [showList, setShowList] = useState<boolean>(false);
  const [listHeight, setListHeight] = useState<number>();

  let location = useLocation();

  const divRef = useRef<HTMLDivElement | null>(null);

  const handleOpenList = () => {
    setShowList(!showList);
    if (divRef.current !== null) {
      setListHeight(divRef.current.scrollHeight);
    }
  };

  useEffect(() => {
    if (location.pathname.includes("devops/linux-deploy")) {
      console.log(location.pathname);

      if (location.pathname.split("/")[3] === undefined) {
        // do nothing , this way I prevent the re-render of  setShowList(true);
      } else {
        setShowList(true);
      }
      if (divRef.current !== null) {
        setListHeight(divRef.current.scrollHeight);
      }
    } else {
      setShowList(false);
    }
  }, [location.pathname]);

  return (
    <section>
      <SideDropDownTopic showList={showList} handleOpenList={handleOpenList} internalLink="/devops/linux-deploy" topicName="8. Linux Deploy" />

      <div
        style={showList ? { height: `${listHeight}px` } : { height: "0px" }}
        className={`overflow-hidden bg-white transition-[height] duration-100 ease-in-out`}
        ref={divRef}
      >
        <SideDropdownLink sideDropDownNavName="Directory Structure" internalLink="/devops/linux-deploy/directory-structure" />
        <SideDropdownLink sideDropDownNavName="1. Install JDK" internalLink="/devops/linux-deploy/install-jdk" />
        <SideDropdownLink sideDropDownNavName="2. Install Posgres" internalLink="/devops/linux-deploy/install-postgres" />
        <SideDropdownLink sideDropDownNavName="3. Install NGINX" internalLink="/devops/linux-deploy/install-nginx" />
        <SideDropdownLink sideDropDownNavName="4. Linux Directories" internalLink="/devops/linux-deploy/directories" />
        <SideDropdownLink sideDropDownNavName="5. External properties file" internalLink="/devops/linux-deploy/external-app-properties" />
        <SideDropdownLink sideDropDownNavName="6. Upload Jar file" internalLink="/devops/linux-deploy/upload-jar" />
        <SideDropdownLink sideDropDownNavName="7. Systemd account" internalLink="/devops/linux-deploy/systemd-service" />
      </div>
    </section>
  );
};

export default DropDownLinuxDeploy;
