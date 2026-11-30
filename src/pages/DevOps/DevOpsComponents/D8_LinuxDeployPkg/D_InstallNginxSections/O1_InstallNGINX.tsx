/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { MainChildArea } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

const O1_InstallNGINX = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div>
        Open CMD, Connect to Kamatera server using SSH :
        <Highlight_ApplicationProperties code={_1_} />
      </div>

      <div>
        Run following commands to install NGINX:
        <Highlight_ApplicationProperties code={_2_} />
      </div>
    </MainChildArea>
  );
};
export default O1_InstallNGINX;

const _1_ = `ssh root@185.229.226.120`;

const _2_ = `sudo apt update
sudo apt install nginx

# Start the service
sudo systemctl start nginx

# Enable it to start automatically when Linux boots:
sudo systemctl enable nginx

# This is equivalent to running Start the service and Enable it to start automatically when Linux boots
# sudo systemctl enable --now nginx

# Check its status:
sudo systemctl status nginx
sudo systemctl status nginx --no-pager

# Verify installation
psql --version
nginx -v

# Check its status:
sudo systemctl status nginx --no-pager

# Verify its running
systemctl is-active nginx

# Test configuration
sudo nginx -t
`;
