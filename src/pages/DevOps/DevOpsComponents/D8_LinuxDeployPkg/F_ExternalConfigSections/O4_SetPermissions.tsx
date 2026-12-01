/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULDecimal, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanEmerald } from "../../../../../components/Highlight";

const O4_SetPermissions = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <ULDecimal>
        <Li>
          Set secure file permissions
          <Highlight_ApplicationProperties code={_3_} />
          This means:
          <ULdisc>
            <Li>Root can read and modify the file.</Li>
            <Li>
              The <SpanEmerald>family-album</SpanEmerald> service can read it.
            </Li>
            <Li>Other Linux users cannot read it.</Li>
          </ULdisc>
        </Li>
        <Li>
          Verify
          <Highlight_ApplicationProperties code={_4_} />
        </Li>
      </ULDecimal>
    </MainChildArea>
  );
};
export default O4_SetPermissions;

const _3_ = `chown root:family-album /etc/family-album/application-linux.properties
chmod 640 /etc/family-album/application-linux.properties`;

const _4_ = `ls -l /etc/family-album/

cat /etc/family-album/application-linux.properties`;
