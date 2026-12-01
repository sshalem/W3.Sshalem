/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULDecimal } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

const O1_DedicatedLinuxUser = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        <p className="mb-8 text-xl font-semibold">Dedicated Linux User</p>
        <ULDecimal>
          <Li>A systemd service in Linux allows you to automatically run a program, script, or process in the background.</Li>
          <Li>You can configure it to run as a specific Linux user, rather than as root.</Li>
          <Li>The idea is to create a separate Linux user specifically for running an application or background process.</Li>
          <Li>for safer setup: Administer does everything as root</Li>
          <Li>the dedicated user account , have privileges only to what he realy needs</Li>
          <Li>Spring Boot application will run as the dedicated family-album system user.</Li>
        </ULDecimal>
        <Highlight_ApplicationProperties code={_1_} />
      </div>
    </MainChildArea>
  );
};
export default O1_DedicatedLinuxUser;

const _1_ = `root
  |
  +-- Install / update software
  +-- Configure Nginx
  +-- Configure PostgreSQL
  +-- Deploy new JAR versions
  +-- Manage systemd
  |
  +-- family-album
        |
        +-- Runs Spring Boot
        +-- Stores uploaded photos
        +-- Writes application logs`;
