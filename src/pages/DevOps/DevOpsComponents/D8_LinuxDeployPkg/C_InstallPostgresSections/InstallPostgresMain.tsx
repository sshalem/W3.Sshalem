import { useEffect, useRef, useState } from "react";
import { ContentMenu, Loading } from "../../../../../components";
import O1_InstallPostgres from "./O1_InstallPostgres";
import O2_LoginPostgresAdmin from "./O2_LoginPostgresAdmin";
import O4_UsefullPostgreCommands from "./O4_UsefullPostgreCommands";
import O3_ConnectDatabse from "./O3_ConnectDatabse";

// ===========================================
// ==     content menu (title name)         ==
// ===========================================

const o1_InstallPostgres = "1. Install Postgres";
const o2_LoginPostgresAdmin = "2. Login Postgres Administrator";
const o3_ConnectDatabse = "3. Connect to Databse";
const o4_UsefullPostgreCommands = "3. Postgres Commands";

// ===========================================
// == Update anchorList with  content menu  ==
// ===========================================

const anchorList: string[] = [o1_InstallPostgres, o2_LoginPostgresAdmin, o3_ConnectDatabse, o4_UsefullPostgreCommands];

// ============================================
// ============================================

const InstallPostgresMain = () => {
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
      <O1_InstallPostgres anchor={o1_InstallPostgres} />
      <O2_LoginPostgresAdmin anchor={o2_LoginPostgresAdmin} />
      <O3_ConnectDatabse anchor={o3_ConnectDatabse} />
      <O4_UsefullPostgreCommands anchor={o4_UsefullPostgreCommands} />

      <div className="my-8 h-4">{/* {this div is only for dividing} */}</div>
    </section>
  );
};
export default InstallPostgresMain;
