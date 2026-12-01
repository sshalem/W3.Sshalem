/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { MainChildArea } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

const O2_InspectExistDirec = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        <p className="text-xl">Inspect existing directories</p>
        Since you've previously deployed applications under /opt, let's make sure we don't overwrite anything.
        <Highlight_ApplicationProperties code={_1_} />
      </div>
    </MainChildArea>
  );
};
export default O2_InspectExistDirec;

const _1_ = `ls -la /opt

# Check whether the configuration directory already exists
ls -la /etc/family-album 2>/dev/null

# This command checks whether a Linux user named family-album already exists.
getent passwd family-album`;
