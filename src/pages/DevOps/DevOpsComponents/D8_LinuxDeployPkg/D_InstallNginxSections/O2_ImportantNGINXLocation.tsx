/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { MainChildArea } from "../../../../../components";
import { SpanEmerald } from "../../../../../components/Highlight";

interface NginxPath {
  path: string;
  purpose: string;
}

const nginxPaths: NginxPath[] = [
  {
    path: "/etc/nginx/",
    purpose: "Main configuration directory",
  },
  {
    path: "/etc/nginx/nginx.conf",
    purpose: "Main configuration file",
  },
  {
    path: "/etc/nginx/sites-available/",
    purpose: "Available website configurations",
  },
  {
    path: "/etc/nginx/sites-enabled/",
    purpose: "Enabled website configurations",
  },
  {
    path: "/var/www/html/",
    purpose: "Default website files",
  },
  {
    path: "/var/log/nginx/",
    purpose: "Nginx logs",
  },
];

const O2_ImportantNGINXLocation = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Important Nginx locations On <SpanEmerald>Ubuntu/Debian</SpanEmerald>:
      </div>

      <div className="ml-20 w-full max-w-4xl overflow-x-auto bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="w-3/5 px-4 py-3.5 text-base font-semibold text-gray-900">Path</th>
              <th className="w-2/5 px-4 py-3.5 text-base font-semibold text-gray-900">Purpose</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {nginxPaths.map((item) => (
              <tr key={item.path} className="transition-colors hover:bg-gray-50/50">
                <td className="px-4 py-3.5 align-middle">
                  <code className="rounded bg-emerald-100 px-2 py-1 font-mono text-base text-gray-800">{item.path}</code>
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
export default O2_ImportantNGINXLocation;
