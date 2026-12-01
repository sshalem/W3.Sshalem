/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

interface DirectoryPermission {
  directory: string;
  owner: string;
  permissions: string;
  purpose: string;
}

const directoryPermissions: DirectoryPermission[] = [
  {
    directory: "/opt/family-album",
    owner: "root:root",
    permissions: "755",
    purpose: "Application JAR",
  },
  {
    directory: "/etc/family-album",
    owner: "root:family-album",
    permissions: "750",
    purpose: "Configuration",
  },
  {
    directory: "/var/lib/family-album",
    owner: "family-album:family-album",
    permissions: "750",
    purpose: "Uploaded photos",
  },
  {
    directory: "/var/log/family-album",
    owner: "family-album:family-album",
    permissions: "750",
    purpose: "Logs",
  },
];

const O5_ConfigPermissions = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        <p className="mb-8 text-xl font-semibold">Configure permissions</p>
        <ULdisc>
          <Li>Application directory — root owns it</Li>
          <Li>Configuration directory — root owns it, application can read it</Li>
          <Li>Photo storage — application owns it</Li>
          <Li>Log directory — application owns it</Li>
          <Highlight_ApplicationProperties code={_1_} />
        </ULdisc>
      </div>

      <div>
        <p className="mb-8 text-xl font-semibold">Set directory permissions:</p>
        <Highlight_ApplicationProperties code={_2_} />
      </div>

      <div>
        <p className="mb-8 text-xl font-semibold">Verify</p>
        <Highlight_ApplicationProperties code={_3_} />
      </div>

      <div className="ml-20 w-full max-w-4xl overflow-x-auto bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="px-4 py-3.5 text-base font-semibold text-gray-900">Directory</th>
              <th className="px-4 py-3.5 text-base font-semibold text-gray-900">Owner</th>
              <th className="px-4 py-3.5 text-base font-semibold text-gray-900">Permissions</th>
              <th className="px-4 py-3.5 text-base font-semibold text-gray-900">Purpose</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {directoryPermissions.map((item) => (
              <tr key={item.directory} className="transition-colors hover:bg-gray-50/50">
                <td className="px-4 py-3.5 align-middle">
                  <code className="rounded bg-emerald-100 px-2 py-1 font-mono text-base text-gray-800">{item.directory}</code>
                </td>
                <td className="px-4 py-3.5 align-middle text-base text-gray-700">{item.owner}</td>
                <td className="px-4 py-3.5 align-middle text-base text-gray-700">{item.permissions}</td>
                <td className="px-4 py-3.5 align-middle text-base text-gray-700">{item.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainChildArea>
  );
};
export default O5_ConfigPermissions;

const _1_ = `chown root:root /opt/family-album
chown root:family-album /etc/family-album
chown family-album:family-album /var/lib/family-album
chown family-album:family-album /var/log/family-album`;

const _2_ = `chmod 755 /opt/family-album
chmod 750 /etc/family-album
chmod 750 /var/lib/family-album
chmod 750 /var/log/family-album`;

const _3_ = `ls -ld /opt/family-album /etc/family-album /var/lib/family-album /var/log/family-album`;
