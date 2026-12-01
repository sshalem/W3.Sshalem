/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanEmerald } from "../../../../../components/Highlight";

const O4_ReloadEnableStart = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        <div className="my-4 text-xl font-semibold">Reload, Enable, Start</div>
        This does two things:
        <ULdisc>
          <Li>
            <SpanEmerald>enable</SpanEmerald> – configure automatic startup when Linux boots.
          </Li>
          <Li>
            <SpanEmerald>--now</SpanEmerald> – start the service immediately.
          </Li>
        </ULdisc>
        <Highlight_ApplicationProperties code={_1_} />
      </div>
    </MainChildArea>
  );
};
export default O4_ReloadEnableStart;

const _1_ = `systemctl daemon-reload
systemctl enable --now family-album
systemctl status family-album
`;
