/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

interface UseraddParameter {
  parameter: string;
  meaning: string;
}

const useraddParameters: UseraddParameter[] = [
  {
    parameter: "useradd",
    meaning: "Creates a new Linux user.",
  },
  {
    parameter: "--system",
    meaning: "Linux creates a system account intended for running services and applications.",
  },
  {
    parameter: "--home-dir /opt/family-album",
    meaning: "Sets the user's home directory path. (Specifies the home directory associated with the user)",
  },
  {
    parameter: "--no-create-home",
    meaning: "Does not physically create the home directory. (Prevents Linux from creating the home directory automatically.",
  },
  {
    parameter: "--shell /usr/sbin/nologin",
    meaning: "Prevents the user from logging in interactively.",
  },
  {
    parameter: "family-album",
    meaning: "The name of the new Linux user.",
  },
];

const O1_CreateSystemdAccount = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        <p className="mb-8 text-xl font-semibold">Dedicated Linux User </p>
        <ULdisc>
          <Li>for safer setup: administer does everything as root</Li>
          <Li>the dedicated user accont , have privileges only to what he realy needs</Li>
          <Li>Spring Boot application will run as the dedicated family-album system user.</Li>
        </ULdisc>
        <Highlight_ApplicationProperties code={_0_} />
      </div>

      <div>
        <p className="mb-8 text-xl font-semibold">Create the service account</p>
        <ULdisc>
          <Li>This command creates a dedicated Linux system user named family-album for running your Family Album application.</Li>
          <Li>The idea is to run your application under its own restricted Linux account instead of running it as root.</Li>
          <Highlight_ApplicationProperties code={_1_} />
        </ULdisc>
      </div>

      <div>
        <p>verify user created</p>
        <Highlight_ApplicationProperties code={_2_} />
        <p>To see the user's configuration:</p>
        <Highlight_ApplicationProperties code={_3_} />
      </div>

      <div className="ml-20 w-full max-w-4xl overflow-x-auto bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="w-2/5 px-4 py-3.5 text-base font-semibold text-gray-900">Parameter</th>
              <th className="w-3/5 px-4 py-3.5 text-base font-semibold text-gray-900">Meaning</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {useraddParameters.map((item) => (
              <tr key={item.parameter} className="transition-colors hover:bg-gray-50/50">
                <td className="px-4 py-3.5 align-middle">
                  <code className="rounded bg-emerald-100 px-2 py-1 font-mono text-base text-gray-800">{item.parameter}</code>
                </td>
                <td className="px-4 py-3.5 align-middle text-base text-gray-700">{item.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainChildArea>
  );
};
export default O1_CreateSystemdAccount;

const _0_ = `root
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

const _1_ = `useradd --system --home-dir /opt/family-album --no-create-home --shell /usr/sbin/nologin family-album`;

const _2_ = `id family-album`;

const _3_ = `getent passwd family-album`;
