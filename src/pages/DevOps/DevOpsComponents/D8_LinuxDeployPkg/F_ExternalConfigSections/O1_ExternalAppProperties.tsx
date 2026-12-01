/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULDecimal, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanEmerald, SpanYellow } from "../../../../../components/Highlight";

const O1_ExternalAppProperties = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <ULdisc>
        <Li>We'll prepare External configuration production file:</Li>
        <Li>Instead of packaging production settings inside the JAR, we put them on the Linux server</Li>
        <Li>Spring Boot can load the external file and use its settings to override the corresponding settings packaged inside the JAR.</Li>
        <Li>For example, I could change the database password without rebuilding the JAR.</Li>
        <Li>
          <SpanEmerald>JAR</SpanEmerald> stays in <SpanEmerald>/opt</SpanEmerald>, and the external configuration stays in{" "}
          <SpanYellow>/etc</SpanYellow>.
        </Li>
      </ULdisc>
      <Highlight_ApplicationProperties code={_2_} />

      <div>
        <p>
          The command to run Spring Boot
          <Highlight_ApplicationProperties code={_3_} />
        </p>
        <ULdisc>
          <Li>
            The external file is named <SpanEmerald>application-linux.properties</SpanEmerald>
          </Li>
          <Li>
            Spring Boot will:
            <ULDecimal>
              <Li>
                Load <SpanEmerald>application.properties</SpanEmerald> from inside the JAR.
              </Li>
              <Li>Activate the linux profile.</Li>
              <Li>
                Look for <SpanEmerald>application-linux.properties</SpanEmerald> in the external configuration directory.
              </Li>
              <Li>Load the external Linux configuration, overriding matching settings from inside the JAR.</Li>
            </ULDecimal>
          </Li>
        </ULdisc>
      </div>
    </MainChildArea>
  );
};
export default O1_ExternalAppProperties;

const _1_ = `ssh root@185.229.226.120`;

const _2_ = `/opt/family-album/family-album.jar

/etc/family-album/application-linux.properties`;

const _3_ = `java -jar /opt/family-album/family-album.jar --spring.profiles.active=linux --spring.config.additional-location=file:/etc/family-album/`;
