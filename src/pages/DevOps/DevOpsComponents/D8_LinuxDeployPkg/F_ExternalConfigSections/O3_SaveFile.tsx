/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";

const O3_SaveFile = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div className="my-4 text-xl font-semibold">Save and exit nano</div>

      <ULdisc>
        <Li>Press Ctrl + O to save.</Li>
        <Li>Press Enter to confirm the filename.</Li>
        <Li>Press Ctrl + X to exit.</Li>
      </ULdisc>
    </MainChildArea>
  );
};
export default O3_SaveFile;
