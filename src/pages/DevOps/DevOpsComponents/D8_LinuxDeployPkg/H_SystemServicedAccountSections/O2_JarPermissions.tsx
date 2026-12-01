/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

const O2_JarPermissions = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <p className="my-4 text-xl font-semibold">Set JAR permissions</p>

      <ULdisc>
        <Li>
          Since we'll run the application using the dedicated family-album Linux account, let's allow that account to read the JAR
          <Highlight_ApplicationProperties code={_2_} />
        </Li>
        <Li>
          Great. Now let's verify that the family-album service account can read the JAR.
          <Highlight_ApplicationProperties code={_3_} />
        </Li>
      </ULdisc>
    </MainChildArea>
  );
};
export default O2_JarPermissions;

const _1_ = `ssh root@185.229.226.120`;

const _2_ = `chown root:family-album /opt/family-album/family-album.jar
chmod 640 /opt/family-album/family-album.jar`;

const _3_ = `sudo -u family-album test -r /opt/family-album/family-album.jar && echo "JAR is readable"`;
