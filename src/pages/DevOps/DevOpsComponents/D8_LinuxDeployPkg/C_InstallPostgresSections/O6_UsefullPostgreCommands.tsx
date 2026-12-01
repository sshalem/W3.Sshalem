/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { MainChildArea } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

const O6_UsefullPostgreCommands = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        This lists PostgreSQL users and their privileges.
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <div>
        Another way to lists PostgreSQL users and their privileges, Inside the PostgreSQL terminal:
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
export default O6_UsefullPostgreCommands;

const _1_ = `sudo -u postgres psql -c "\\du"`;

const _2_ = `sudo -i -u postgres
psql

# the run \\du command when inside postgres SuperUser session

postgres=#\\du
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

const _5_ = `# run command 
postgres=#\\l

# output
                                                             List of databases
     Name     |       Owner       | Encoding | Locale Provider |   Collate   |    Ctype    | ICU Locale | ICU Rules |   Access privileges
--------------+-------------------+----------+-----------------+-------------+-------------+------------+-----------+-----------------------
 family_album | family_album_user | UTF8     | libc            | en_US.UTF-8 | en_US.UTF-8 |            |           |
 postgres     | postgres          | UTF8     | libc            | en_US.UTF-8 | en_US.UTF-8 |            |           |
 template0    | postgres          | UTF8     | libc            | en_US.UTF-8 | en_US.UTF-8 |            |           | =c/postgres          +
              |                   |          |                 |             |             |            |           | postgres=CTc/postgres
 template1    | postgres          | UTF8     | libc            | en_US.UTF-8 | en_US.UTF-8 |            |           | =c/postgres          +
              |                   |          |                 |             |             |            |           | postgres=CTc/postgres`;

const _6_ = `postgres=#\\conninfo`;
