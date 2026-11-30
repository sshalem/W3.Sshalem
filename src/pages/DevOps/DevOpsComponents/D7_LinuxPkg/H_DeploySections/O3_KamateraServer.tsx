/*


*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties } from "../../../../../components/Highlight";

const O3_KamateraServer = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <section className="my-8">
        <article className="my-8">
          <div className="my-8 text-xl font-semibold">✅ Borwse to Kamatera (Behind NGINX)</div>
          <ULdisc>
            <Li>
              <a href="http://185.229.226.120" className="text-blue-500" target="_blank">
                http://185.229.226.120
              </a>
            </Li>
            <Li>
              connect to Kamatera server with SSH connection (to get the IP info , login to Kamatera{" "}
              <a href="https://console.kamatera.com/login" className="text-blue-500" target="_blank">
                https://console.kamatera.com/login
              </a>{" "}
              )
              <Highlight_ApplicationProperties code={kamatera_server} />
            </Li>
          </ULdisc>
        </article>
        <hr />
      </section>
    </MainChildArea>
  );
};
export default O3_KamateraServer;

const kamatera_server = `ssh root@185.229.226.120`;
