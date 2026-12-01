/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { MainChildArea } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

interface DirectoryPurpose {
  directory: string;
  purpose: string;
}

const directories: DirectoryPurpose[] = [
  {
    directory: "/opt/family-album",
    purpose: "Spring Boot JAR",
  },
  {
    directory: "/etc/family-album",
    purpose: "Production configuration",
  },
  {
    directory: "/var/lib/family-album",
    purpose: "Uploaded family photos",
  },
  {
    directory: "/var/log/family-album",
    purpose: "Application logs",
  },
];

const O4_CreateDirec = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        <p className="mb-8 text-xl font-semibold">Create the application directories</p>
        If the inspection shows there is no existing Family Album deployment or service account to preserve, execute:
        <Highlight_ApplicationProperties code={_1_} />
        Verify directories created
        <Highlight_ApplicationProperties code={_2_} />
      </div>

      <div className="ml-20 w-full max-w-4xl overflow-x-auto bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="w-3/5 px-4 py-3.5 text-base font-semibold text-gray-900">Directory</th>
              <th className="w-2/5 px-4 py-3.5 text-base font-semibold text-gray-900">Purpose</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {directories.map((item) => (
              <tr key={item.directory} className="transition-colors hover:bg-gray-50/50">
                <td className="px-4 py-3.5 align-middle">
                  <code className="rounded bg-emerald-100 px-2 py-1 font-mono text-base text-gray-800">{item.directory}</code>
                </td>
                <td className="px-4 py-3.5 align-middle text-base text-gray-700">{item.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainChildArea>
  );
};
export default O4_CreateDirec;

const _1_ = `mkdir -p /opt/family-album
mkdir -p /etc/family-album
mkdir -p /var/lib/family-album
mkdir -p /var/log/family-album`;

const _2_ = `ls -ld /opt/family-album /etc/family-album /var/lib/family-album /var/log/family-album`;
