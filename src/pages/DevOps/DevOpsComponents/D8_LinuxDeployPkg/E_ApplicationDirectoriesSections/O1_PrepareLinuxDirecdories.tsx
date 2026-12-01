/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { MainChildArea } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

const O1_PrepareLinuxDirecdories = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <div>
        Our target structure:
        <Highlight_ApplicationProperties code={_2_} />
      </div>
    </MainChildArea>
  );
};
export default O1_PrepareLinuxDirecdories;

const _1_ = `ssh root@185.229.226.120`;

const _2_ = `/opt/
└── family-album/
    └── family-album.jar

/etc/
└── family-album/
    └── application-linux.properties

/var/lib/
└── family-album/
    └── (uploaded photos)

/var/log/
└── family-album/`;
