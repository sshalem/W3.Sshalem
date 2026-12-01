import { useEffect, useRef, useState } from "react";
import { ContentMenu, Loading } from "../../../../../components";
import O1_PrepareLinuxDirecdories from "./O1_PrepareLinuxDirecdories";
import O2_InspectExistDirec from "./O2_InspectExistDirec";
import O4_CreateDirec from "./O4_CreateDirec";
import O3_CreateServiceAccount from "./O3_CreateServiceAccount";
import O5_ConfigPermissions from "./O5_ConfigPermissions";

// ===========================================
// ==     content menu (title name)         ==
// ===========================================

const o1_PrepareLinuxDirecdories = "1. Linux Direcdories Preparatino";
const o2_InspectExistDirec = "2. Inspect Exist Directories";
const o3_CreateServiceAccount = "3. Create Service Account";
const o4_CreateDirec = "4. Create Directories";
const o5_ConfigPermissions = "5. Config Permissions";
// ===========================================
// == Update anchorList with  content menu  ==
// ===========================================

const anchorList: string[] = [o1_PrepareLinuxDirecdories, o2_InspectExistDirec, o3_CreateServiceAccount, o4_CreateDirec, o5_ConfigPermissions];

// ============================================
// ============================================

const AppDirectoriesMain = () => {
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
      <O1_PrepareLinuxDirecdories anchor={o1_PrepareLinuxDirecdories} />
      <O2_InspectExistDirec anchor={o2_InspectExistDirec} />
      <O3_CreateServiceAccount anchor={o3_CreateServiceAccount} />
      <O4_CreateDirec anchor={o4_CreateDirec} />
      <O5_ConfigPermissions anchor={o5_ConfigPermissions} />
      <div className="my-8 h-4">{/* {this div is only for dividing} */}</div>
    </section>
  );
};
export default AppDirectoriesMain;
