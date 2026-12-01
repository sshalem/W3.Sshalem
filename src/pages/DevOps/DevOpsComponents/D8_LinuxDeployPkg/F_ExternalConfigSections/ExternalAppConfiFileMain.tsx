import { useEffect, useRef, useState } from "react";
import { ContentMenu, Loading } from "../../../../../components";
import O1_ExternalAppProperties from "./O1_ExternalAppProperties";
import O2_ApplinuxPropFile from "./O2_ApplinuxPropFile";
import O4_SetPermissions from "./O4_SetPermissions";
import O3_SaveFile from "./O3_SaveFile";

// ===========================================
// ==     content menu (title name)         ==
// ===========================================

const o1_ExternalAppProperties = "1. External application.properties file";
const o2_ApplinuxPropFile = "2. application.linux-properties";
const o3_SaveFile = "3. nano Save the File";
const o4_SetPermissions = "4. Set Permissions";

// ===========================================
// == Update anchorList with  content menu  ==
// ===========================================

const anchorList: string[] = [o1_ExternalAppProperties, o2_ApplinuxPropFile, o3_SaveFile, o4_SetPermissions];

// ============================================
// ============================================

const ExternalAppConfiFileMain = () => {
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
      <O1_ExternalAppProperties anchor={o1_ExternalAppProperties} />
      <O2_ApplinuxPropFile anchor={o2_ApplinuxPropFile} />
      <O3_SaveFile anchor={o3_SaveFile} />
      <O4_SetPermissions anchor={o4_SetPermissions} />
      <div className="my-8 h-4">{/* {this div is only for dividing} */}</div>
    </section>
  );
};
export default ExternalAppConfiFileMain;
