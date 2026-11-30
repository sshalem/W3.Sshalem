import { useEffect, useRef, useState } from "react";
import { ContentMenu, Loading } from "../../../../../components";
import O1_DirectoryStructure from "./O1_IdentifyLinuxVersion";
import O2_InstallJDK21 from "./O2_InstallJDK21";
import O3_InstallPostgres from "./O3_InstallPostgres";

// ===========================================
// ==     content menu (title name)         ==
// ===========================================

const o1_DirectoryStructure = "1. Recommended Linux directory structure";
const o2_InstallJDK21 = "2. Install JDK 21";
const o3_InstallPostgres = "3. Install Postgres";

// ===========================================
// == Update anchorList with  content menu  ==
// ===========================================

const anchorList: string[] = [o1_DirectoryStructure, o2_InstallJDK21, o3_InstallPostgres];

// ============================================
// ============================================

const InstallJdkPostgresNginxMain = () => {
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
      <O1_DirectoryStructure anchor={o1_DirectoryStructure} />
      <O2_InstallJDK21 anchor={o2_InstallJDK21} />
      <O3_InstallPostgres anchor={o3_InstallPostgres} />
      <div className="my-8 h-4">{/* {this div is only for dividing} */}</div>
    </section>
  );
};
export default InstallJdkPostgresNginxMain;
