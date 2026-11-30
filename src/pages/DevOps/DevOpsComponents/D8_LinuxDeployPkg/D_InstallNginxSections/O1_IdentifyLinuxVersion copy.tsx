/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanYellow } from "../../../../../components/Highlight";

interface DirectoryItem {
  directory: string;
  responsibility: string;
}
const directoryData: DirectoryItem[] = [
  {
    directory: "/opt/family-album/",
    responsibility: "Application JAR",
  },
  {
    directory: "/etc/family-album/",
    responsibility: "External production configuration",
  },
  {
    directory: "/var/lib/family-album/",
    responsibility: "Persistent uploaded photos",
  },
  {
    directory: "/var/log/family-album/",
    responsibility: "Application logs",
  },
];

const O1_IdentifyLinuxVersion = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <ULdisc>
        <Li>
          I build a <SpanYellow>Full stack</SpanYellow> app of <SpanYellow>Family Photo Album</SpanYellow>
        </Li>
        <Li>I embed the ReactJS Frontend inside the Backend So they will run as single App</Li>
        <Li>
          I suggets the following structure:
          <ULdisc>
            <Li>Why separate them?</Li>
            <Li>When you deploy a new JAR, you should never risk deleting uploaded family photos or production configuration.</Li>
          </ULdisc>
          <Highlight_ApplicationProperties code={_1_} />
          <div className="ml-24 w-full max-w-2xl overflow-x-auto bg-white p-4">
            <table className="w-full border-collapse text-left font-sans text-base text-gray-800">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 pr-6 font-semibold text-gray-900">Directory</th>
                  <th className="py-3 font-semibold text-gray-900">Responsibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {directoryData.map((item) => (
                  <tr key={item.directory} className="hover:bg-gray-50/50">
                    <td className="py-3.5 pr-6">
                      <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-base text-gray-800">{item.directory}</code>
                    </td>
                    <td className="py-3.5 text-gray-700">{item.responsibility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Li>
      </ULdisc>
    </MainChildArea>
  );
};
export default O1_IdentifyLinuxVersion;

const _1_ = `/opt/
└── family-album/
    └── family-album.jar

/etc/
└── family-album/
    └── application-prod.properties

/var/lib/
└── family-album/
    └── photos/

/var/log/
└── family-album/`;
