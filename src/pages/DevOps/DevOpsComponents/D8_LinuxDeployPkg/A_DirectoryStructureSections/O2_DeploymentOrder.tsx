/*
 

*/
import { Li, MainChildArea, ULDecimal } from "../../../../../components";
import { SpanEmerald, SpanYellow } from "../../../../../components/Highlight";

const O2_DeploymentOrder = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <p>I recommend this deployment order:</p>
      <ULDecimal>
        <Li>
          Install <SpanEmerald>Java 21</SpanEmerald>.
        </Li>
        <Li>
          Install <SpanYellow>PostgreSQL</SpanYellow> and create the <SpanYellow>Family Album database</SpanYellow> and <SpanYellow>user</SpanYellow>.
        </Li>
        <Li>
          Install <SpanYellow>NGINX</SpanYellow>
        </Li>
        <Li>
          Create the application directories under <SpanEmerald>/opt</SpanEmerald> , <SpanEmerald>/etc</SpanEmerald>,{" "}
          <SpanEmerald>/var/lib</SpanEmerald>, and <SpanEmerald>/var/log</SpanEmerald>.
        </Li>
        <Li>Configure the external production Spring profile.</Li>
        <Li>Upload the executable JAR.</Li>
        <Li>
          Create a <SpanYellow>systemd</SpanYellow> service so the application starts automatically after reboot.
        </Li>
        <Li>
          Install and configure <SpanEmerald>Nginx</SpanEmerald> as a reverse proxy.
        </Li>
        <Li>
          Configure <SpanYellow>HTTPS</SpanYellow>.
        </Li>
        <Li>Test the complete application.</Li>
      </ULDecimal>
    </MainChildArea>
  );
};
export default O2_DeploymentOrder;
