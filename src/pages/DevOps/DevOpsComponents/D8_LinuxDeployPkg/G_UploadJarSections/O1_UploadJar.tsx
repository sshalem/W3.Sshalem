/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanEmerald, SpanYellow } from "../../../../../components/Highlight";

const O1_UploadJar = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <p className="my-4 text-xl font-semibold">Upload Jar file</p>

      <ULdisc>
        <Li>Upload the JAR to KAMATERA</Li>
        <Li>
          execute <SpanEmerald>clean</SpanEmerald>
        </Li>
        <Li>
          execute <SpanEmerald>install</SpanEmerald> in STS , or <SpanEmerald>package</SpanEmerald> in INTELLIJ
        </Li>
        <Li>Rename the jar file to be shorter</Li>
        <Li>
          I upload the jar to <SpanEmerald>/opt/family-album/family-album.jar</SpanEmerald>
        </Li>
        <Li>
          Go to the folder of <SpanYellow>targer</SpanYellow> and run command below
          <Highlight_ApplicationProperties code={_2_} />
        </Li>
        <Li>
          Verify file exist
          <Highlight_ApplicationProperties code={_3_} />
        </Li>
      </ULdisc>
    </MainChildArea>
  );
};
export default O1_UploadJar;

const _1_ = `ssh root@185.229.226.120`;

const _2_ = `scp family_album.jar root@185.229.226.120:/opt/family-album`;

const _3_ = `ls -lh /opt/family-album/`;
