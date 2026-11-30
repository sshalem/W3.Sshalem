/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanYellow } from "../../../../../components/Highlight";

const O1_InstallPostgres = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <div>
        Check existing PostgreSQL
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
        <Highlight_ApplicationProperties code={_2_} />
      </div>
    </MainChildArea>
  );
};
export default O1_InstallPostgres;

const _1_ = `# connect with SSH 
ssh root@185.229.226.120

# check Liux version
cat /etc/os-release

# Check available disk space
df -h`;

const _2_ = `# Check PostgreSQL service status
sudo systemctl status postgresql --no-pager

# Update package lists
sudo apt update
sudo apt install postgresql

# If it is not running, start it:
sudo systemctl start postgresql

# Enable PostgreSQL to start automatically after server reboot:
sudo systemctl enable postgresql

# Check PostgreSQL version
psql --version

# Check PostgreSQL service status
sudo systemctl status postgresql --no-pager

systemctl is-active postgresql`;
