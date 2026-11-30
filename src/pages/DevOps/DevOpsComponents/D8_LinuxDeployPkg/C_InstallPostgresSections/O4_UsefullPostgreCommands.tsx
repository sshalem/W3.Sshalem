/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { MainChildArea } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

const O4_UsefullPostgreCommands = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Inside the PostgreSQL terminal, run:
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <div>
        Output:
        <Highlight_ApplicationProperties code={_2_} />
      </div>

      <div>
        Show users with SQL query:
        <Highlight_ApplicationProperties code={_3_} />
      </div>

      <div>
        Check current logged-in PostgreSQL user
        <Highlight_ApplicationProperties code={_4_} />
      </div>

      <div>
        List all databases
        <Highlight_ApplicationProperties code={_5_} />
      </div>

      <div>
        Show current connection
        <Highlight_ApplicationProperties code={_6_} />
      </div>
    </MainChildArea>
  );
};
export default O4_UsefullPostgreCommands;

const _1_ = `\\du`;

const _2_ = `postgres=#\\du
                                 List of roles
     Role name     |                         Attributes
-------------------+------------------------------------------------------------
 family_album_user |
 postgres          | Superuser, Create role, Create DB, Replication, Bypass RLS

postgres=#`;

const _3_ = `SELECT usename FROM pg_user;

# For more details:
SELECT rolname, rolsuper, rolcreatedb, rolcreaterole, rolcanlogin FROM pg_roles;`;

const _4_ = `SELECT current_user;`;

const _5_ = `\\l`;

const _6_ = `\\conninfo`;
