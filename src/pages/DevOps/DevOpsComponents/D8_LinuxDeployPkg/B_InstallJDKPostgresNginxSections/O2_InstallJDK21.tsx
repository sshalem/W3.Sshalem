/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { MainChildArea } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanYellow } from "../../../../../components/Highlight";

const O2_InstallJDK21 = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>
      <div>
        check Linux version , This tells you whether your server is <SpanYellow>Ubuntu</SpanYellow>, <SpanYellow>Debian</SpanYellow>,
        <SpanYellow>RHEL</SpanYellow>, <SpanYellow>Rocky Linux</SpanYellow>, <SpanYellow>AlmaLinux</SpanYellow>, <SpanYellow>Oracle Linux</SpanYellow>
        , etc.
        <Highlight_ApplicationProperties code={_2_} />
      </div>
      <div>
        Check the installed Java version
        <Highlight_ApplicationProperties code={_3_} />
      </div>
      <div>
        Choose the command according to your Linux distribution. for <SpanYellow>Ubuntu / Debian</SpanYellow> use commands below
        <Highlight_ApplicationProperties code={_4_} />
      </div>
      <div>
        Verify installation
        <Highlight_ApplicationProperties code={_5_} />
      </div>
      <div>
        Check available disk space :
        <Highlight_ApplicationProperties code={_6_} />
      </div>
    </MainChildArea>
  );
};
export default O2_InstallJDK21;

const _1_ = `ssh root@185.229.226.120`;
const _2_ = `cat /etc/os-release`;

const _3_ = `java -version`;

const _4_ = `# Update package lists
sudo apt update
# Install JDK 21
sudo apt install openjdk-21-jdk`;

const _5_ = `java -version
javac -version`;

const _6_ = `df -h`;
