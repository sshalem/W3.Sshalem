/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanEmerald, SpanYellow } from "../../../../../components/Highlight";

const O2_LoginPostgresAdmin = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <div>
        <ULdisc>
          <Li>To check users in PostgreSQL on your Ubuntu 24.04 server, follow these steps.</Li>
          <Li>
            Login as <SpanEmerald>Administrator</SpanEmerald> , This switches your Linux session to the operating-system user named{" "}
            <SpanYellow>postgres</SpanYellow>
            <Highlight_ApplicationProperties code={_2_} />
            Prompt is change to this
            <Highlight_ApplicationProperties code={_2_1_} />
          </Li>
          <Li>You are now the Linux user postgres, but you are not necessarily inside PostgreSQL yet.</Li>
          <Li>
            Run command below, This opens the PostgreSQL command-line interface. <Highlight_ApplicationProperties code={_2_2_} />
          </Li>
          <Li>
            The # indicates a <SpanYellow>PostgreSQL superuser session</SpanYellow>. and now can run SQL commands, :
            <Highlight_ApplicationProperties code={_2_3_} />
          </Li>
        </ULdisc>
      </div>
    </MainChildArea>
  );
};
export default O2_LoginPostgresAdmin;

const _1_ = `# connect with SSH 
ssh root@185.229.226.120`;

const _2_ = `sudo -i -u postgres`;
const _2_1_ = `postgres@shalem:~$`;
const _2_2_ = `psql`;
const _2_3_ = `postgres=#`;
