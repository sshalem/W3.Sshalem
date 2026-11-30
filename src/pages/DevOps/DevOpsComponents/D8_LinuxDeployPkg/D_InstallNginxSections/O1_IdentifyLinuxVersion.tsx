/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanYellow } from "../../../../../components/Highlight";

const O1_IdentifyLinuxVersion = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>
      <div>
        check Linux version :
        <Highlight_ApplicationProperties code={_2_} />
      </div>
      <div>
        check JAVA version, and Install if needed JDK 21:
        <Highlight_ApplicationProperties code={_3_} />
      </div>
      <div>
        Check available disk space :
        <Highlight_ApplicationProperties code={_4_} />
      </div>
      <div>
        Check existing PostgreSQL and Nginx installations
        <ULdisc>
          <Li>
            <SpanYellow>--no-pager</SpanYellow> • A flag that prevents <SpanYellow>systemctl</SpanYellow> from piping its output through a pager
            program (like <SpanYellow>less</SpanYellow> ).
          </Li>
          <Li>
            Without this flag, long outputs pause screen-by-screen and require you to press <SpanYellow>q</SpanYellow> to exit;
          </Li>
          <Li>with it, all text dumps straight into the standard terminal output.</Li>
        </ULdisc>
        <Highlight_ApplicationProperties code={_5_} />
      </div>
    </MainChildArea>
  );
};
export default O1_IdentifyLinuxVersion;

const _1_ = `ssh root@185.229.226.120`;
const _2_ = `cat /etc/os-release`;
const _3_ = `java -version 
sudo apt update
sudo apt install openjdk-21-jdk
java -version`;
const _4_ = `df -h`;
const _5_ = `systemctl status postgresql --no-pager
systemctl status nginx --no-pager`;
