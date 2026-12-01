/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

interface ServiceSetting {
  setting: string;
  purpose: string;
}

const settingsData: ServiceSetting[] = [
  {
    setting: "After=network.target postgresql.service",
    purpose: "Starts after networking and PostgreSQL",
  },
  {
    setting: "User=family-album",
    purpose: "Runs Java as the restricted application user",
  },
  {
    setting: "Group=family-album",
    purpose: "Uses the application's Linux group",
  },
  {
    setting: "WorkingDirectory",
    purpose: "Sets the application's working directory",
  },
  {
    setting: "ExecStart",
    purpose: "Runs your Spring Boot JAR",
  },
  {
    setting: "Restart=on-failure",
    purpose: "Restarts the application if it crashes",
  },
  {
    setting: "RestartSec=10",
    purpose: "Waits 10 seconds before restarting",
  },
  {
    setting: "WantedBy=multi-user.target",
    purpose: "Allows automatic startup during normal boot",
  },
];

const O3_CreateServiceConfig = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        <p className="mb-8 text-xl font-semibold">Creates a service configuration</p>
        <ULdisc>
          <Li>create this file in the dedicated folder:</Li>
          <Highlight_ApplicationProperties code={_1_} />
          <Li>
            Paste this complete configuration, Save and exit nano
            <ULdisc>
              <Li>Press Ctrl + O to save.</Li>
              <Li>Press Enter to confirm the filename.</Li>
              <Li>Press Ctrl + X to exit.</Li>
            </ULdisc>
            <Highlight_ApplicationProperties code={_2_} />
          </Li>
        </ULdisc>
      </div>

      <div>
        <p className="my-8 text-xl font-semibold">Understand the configuration</p>
      </div>
      <div className="ml-20 w-full max-w-4xl bg-white p-6">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 pr-6 text-base font-semibold text-gray-900">Setting</th>
                <th className="py-3 pl-6 text-base font-semibold text-gray-900">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {settingsData.map((row, index) => (
                <tr key={index} className="transition-colors hover:bg-gray-50/50">
                  <td className="whitespace-nowrap py-2 pr-6">
                    <code className="rounded bg-emerald-100 px-2 py-1 font-mono text-base text-gray-800">{row.setting}</code>
                  </td>
                  <td className="py-2 pl-6 text-base text-gray-700">{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainChildArea>
  );
};
export default O3_CreateServiceConfig;

const _1_ = `nano /etc/systemd/system/family-album.service`;

const _2_ = `[Unit]
Description=Family Album Spring Boot Application
After=network.target postgresql.service
Wants=postgresql.service

[Service]
Type=simple

User=family-album
Group=family-album

EnvironmentFile=/etc/family-album/family-album.env

WorkingDirectory=/opt/family-album

ExecStart=/usr/bin/java -jar /opt/family-album/family-album.jar --spring.profiles.active=linux --spring.config.additional-location=file:/etc/family-album/

SuccessExitStatus=143

Restart=on-failure
RestartSec=10

StandardOutput=append:/var/log/family-album/application.log
StandardError=append:/var/log/family-album/application-error.log

[Install]
WantedBy=multi-user.target`;
