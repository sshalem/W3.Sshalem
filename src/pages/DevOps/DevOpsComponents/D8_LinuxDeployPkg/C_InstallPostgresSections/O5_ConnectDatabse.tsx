/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanEmerald } from "../../../../../components/Highlight";

const O5_ConnectDatabse = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <div>
        <ULdisc>
          <Li>
            Connect to <SpanEmerald>family_album</SpanEmerald> databse , verify I'm in Linux prompt
          </Li>
          <Li>
            Run command below, no need to add <SpanEmerald>su</SpanEmerald> to command
            <Highlight_ApplicationProperties code={_2_} />
          </Li>
          <Li>
            Prompt change to
            <Highlight_ApplicationProperties code={_3_} />
          </Li>
          <Li>Now we can run SQL command on DB</Li>
        </ULdisc>
      </div>
    </MainChildArea>
  );
};
export default O5_ConnectDatabse;

const _1_ = `# connect with SSH 
ssh root@185.229.226.120`;

const _2_ = `root@shalem:~# psql -h localhost -U family_album_user -d family_album -W`;

const _3_ = `postgres@shalem:~$ psql -h localhost -U family_album_user -d family_album -W
Password:
psql (16.15 (Ubuntu 16.15-0ubuntu0.24.04.1))
SSL connection (protocol: TLSv1.3, cipher: TLS_AES_256_GCM_SHA384, compression: off)
Type "help" for help.

family_album=>`;
