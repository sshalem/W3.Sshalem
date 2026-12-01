/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanEmerald, SpanYellow } from "../../../../../components/Highlight";

interface CommandPart {
  part: string;
  meaning: string;
}

const commandParts: CommandPart[] = [
  {
    part: "su",
    meaning: "Switch to another Linux user.",
  },
  {
    part: "- postgres",
    meaning: "Switch to the PostgreSQL system user, with its login environment.",
  },
  {
    part: "-c",
    meaning: "Execute the specified command as that user.",
  },
  {
    part: "createuser",
    meaning: "PostgreSQL utility for creating a database user (role).",
  },
  {
    part: "--pwprompt",
    meaning: "Ask you to enter and confirm a password interactively.",
  },
  {
    part: "family_album_user",
    meaning: "Name of the new PostgreSQL user.",
  },
];

const O3_CreateDataBaseUser = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <div>
        <p className="text-2xl font-semibold">Create the database user</p>
        <ULdisc>
          <Li>
            Create the <SpanYellow>database user</SpanYellow>, Run command below
          </Li>
          <Li>You'll be prompted to enter and confirm a password.</Li>
          <Li>
            <SpanEmerald>password</SpanEmerald> : <SpanYellow>shalem</SpanYellow>
          </Li>
          <Highlight_ApplicationProperties code={_2_} />
          Explanation of each part
          <div className="ml-20 w-full max-w-4xl overflow-x-auto bg-white">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="w-1/3 px-4 py-3.5 text-base font-semibold text-gray-900">Part</th>
                  <th className="w-2/3 px-4 py-3.5 text-base font-semibold text-gray-900">Meaning</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {commandParts.map((item) => (
                  <tr key={item.part} className="transition-colors hover:bg-gray-50/50">
                    <td className="px-4 py-3.5 align-middle">
                      <code className="rounded bg-emerald-100 px-2 py-1 font-mono text-base text-gray-800">{item.part}</code>
                    </td>
                    <td className="px-4 py-3.5 align-middle text-base text-gray-700">{item.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ULdisc>
      </div>
    </MainChildArea>
  );
};
export default O3_CreateDataBaseUser;

const _1_ = `# connect with SSH 
ssh root@185.229.226.120`;

const _2_ = `su - postgres -c "createuser --pwprompt family_album_user"`;
