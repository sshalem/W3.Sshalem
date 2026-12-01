import { useEffect, useRef, useState } from "react";
import { ContentMenu, Loading } from "../../../../../components";
import O1_DedicatedLinuxUser from "./O1_DedicatedLinuxUser";
import O2_CreateSystemdAccount from "./O2_CreateSystemdAccount";
import O3_CreateServiceConfig from "./O3_CreateServiceConfig";
import O4_ReloadEnableStart from "./O4_ReloadEnableStart";

// ===========================================
// ==     content menu (title name)         ==
// ===========================================

const o1_DedicatedLinuxUser = "1. Dedicated Linux User";
const o2_CreateSystemdAccount = "2. Create Systemd Account";
const o3_CreateServiceConfig = "3. Create Service Configuration";
const o4_ReloadEnableStart = "4. Reload Enable Start";

// ===========================================
// == Update anchorList with  content menu  ==
// ===========================================

const anchorList: string[] = [o1_DedicatedLinuxUser, o2_CreateSystemdAccount, o3_CreateServiceConfig, o4_ReloadEnableStart];

// ============================================
// ============================================

const SystemServicedMain = () => {
  const [showContent, setShowContent] = useState<boolean>(true);
  const [contentHeight, setContentHeight] = useState<number>();
  const [isLoading, setIsLoading] = useState(true);

  const ulRef = useRef<HTMLUListElement | null>(null);

  const handleShowContent = () => {
    setShowContent(!showContent);
    if (sessionStorage.getItem("scrollHeight") !== null) {
      const value = JSON.parse(sessionStorage.getItem("scrollHeight") as string);
      setContentHeight(value);
    }
  };

  useEffect(() => {
    if (ulRef.current !== null) {
      sessionStorage.setItem("scrollHeight", JSON.stringify(ulRef.current.scrollHeight));
      setContentHeight(ulRef.current.scrollHeight);
    }
  }, [isLoading]);

  useEffect(() => {
    const timer = setTimeout(function () {
      setIsLoading(false);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // setTimeout(() => {
  //   setIsLoading(false);
  // }, 200);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <section>
      {/* Start Contents */}
      <ContentMenu
        anchorList={anchorList}
        contentHeight={contentHeight}
        handleShowContent={handleShowContent}
        showContent={showContent}
        ulRef={ulRef}
      />
      {/* End Contents */}
      <O1_DedicatedLinuxUser anchor={o1_DedicatedLinuxUser} />
      <O2_CreateSystemdAccount anchor={o2_CreateSystemdAccount} />
      <O3_CreateServiceConfig anchor={o3_CreateServiceConfig} />
      <O4_ReloadEnableStart anchor={o4_ReloadEnableStart} />
      <div className="my-8 h-4">{/* {this div is only for dividing} */}</div>
    </section>
  );
};
export default SystemServicedMain;
