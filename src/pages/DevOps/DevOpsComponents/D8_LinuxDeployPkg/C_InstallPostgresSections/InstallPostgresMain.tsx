import { useEffect, useRef, useState } from "react";
import { ContentMenu, Loading } from "../../../../../components";
import O1_InstallPostgres from "./O1_InstallPostgres";
import O2_LoginPostgresAdmin from "./O2_LoginPostgresAdmin";
import O4_ConnectDatabse from "./O4_ConnectDatabse";
import O5_UsefullPostgreCommands from "./O5_UsefullPostgreCommands";
import O3_CreateDataBaseUser from "./O3_CreateDataBaseUser";

// ===========================================
// ==     content menu (title name)         ==
// ===========================================

const o1_InstallPostgres = "1. Install Postgres";
const o2_LoginPostgresAdmin = "2. Login Postgres Administrator";
const o3_CreateDataBaseUser = "3. Create DataBase User";
const o4_ConnectDatabse = "4. Connect to Databse";
const o5_UsefullPostgreCommands = "5. Postgres Commands";

// ===========================================
// == Update anchorList with  content menu  ==
// ===========================================

const anchorList: string[] = [o1_InstallPostgres, o2_LoginPostgresAdmin, o3_CreateDataBaseUser, o4_ConnectDatabse, o5_UsefullPostgreCommands];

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
      <O3_CreateDataBaseUser anchor={o3_CreateDataBaseUser} />
      <O4_ConnectDatabse anchor={o4_ConnectDatabse} />
      <O5_UsefullPostgreCommands anchor={o5_UsefullPostgreCommands} />

      <div className="my-8 h-4">{/* {this div is only for dividing} */}</div>
    </section>
  );
};
export default InstallPostgresMain;
