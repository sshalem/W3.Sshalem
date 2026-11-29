/*


*/
import { Li, MainChildArea, ULdisc } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanGrey } from "../../../../../components/Highlight";

const O2_DeploySpringJarOnLinux = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <section className="my-8">
        <div className="my-4">
          <span className="text-xl">
            <SpanGrey>Clarification</SpanGrey>
          </span>{" "}
        </div>
        <ULdisc>
          <Li>Spring Boot applications are typically packaged as JAR files with an embedded Tomcat and run using java -jar</Li>
          <Li>Thus, It's possible to upload JAR file and run it as a standalone</Li>
        </ULdisc>
        <p className="my-8 text-2xl font-semibold"> 1️⃣ Build the JAR locally</p>
        <ULdisc>
          <Li>
            Run command (For custom name see option 3 in prev section):
            <Highlight_ApplicationProperties code={mvn_clean_package} />
          </Li>
        </ULdisc>
        <hr />
        <p className="my-8 text-2xl font-semibold"> 2️⃣ Connect to your Kamatera server</p>
        <ULdisc>
          <Li>
            connect to Kamatera server with SSH connection (to get the IP info , login to Kamatera{" "}
            <a href="https://console.kamatera.com/login" className="text-blue-500" target="_blank">
              https://console.kamatera.com/login
            </a>{" "}
            )
            <Highlight_ApplicationProperties code={connect_to_linode} />
          </Li>
        </ULdisc>
        <hr />
        <p className="my-8 text-2xl font-semibold"> 3️⃣ create a dedicated folder</p>
        <ULdisc>
          <Li>
            create a dedicated folder under <SpanGrey>/opt</SpanGrey> directory
            <ULdisc>
              <Li>
                <SpanGrey>/opt</SpanGrey> is a standard Linux directory for <strong>optional / third-party software</strong>
              </Li>
              <Li>
                <SpanGrey>/opt</SpanGrey> is commonly used for deployed apps
              </Li>
            </ULdisc>
            <Highlight_ApplicationProperties code={mkdir_folder} />
            <Li>Example of keeping Spring Boot JARs organized:</Li>
            <Highlight_ApplicationProperties code={jar_organized} />
          </Li>
        </ULdisc>
        <hr />
        <p className="my-8 text-2xl font-semibold"> 4️⃣ Upload the JAR to Linode</p>

        <ULdisc>
          <Li>
            with <SpanGrey>FileZilla</SpanGrey>
          </Li>
          <Li>
            with <SpanGrey>scp</SpanGrey> command using terminal
          </Li>
        </ULdisc>

        <ULdisc>
          <Li>
            Open Terminal, under the project go to the <SpanGrey>target</SpanGrey> directory , where the JAR file created in previous step
          </Li>
          <Li>
            Command below is the format what need to be in the , which copies the JAR file to a dedicated folder (on Linode Linux server)
            <ULdisc>
              <Li>
                {"my-app-name"} - <SpanGrey>audit</SpanGrey>
              </Li>
              <Li>
                KAMATERA_SERVER_IP - <SpanGrey>185.229.226.120</SpanGrey>
              </Li>
            </ULdisc>
            <Highlight_ApplicationProperties code={scp_jar} />
          </Li>
        </ULdisc>
        <hr />
        <p className="my-8 text-2xl font-semibold"> 5️⃣ Run the JAR (basic)</p>
        <ULdisc>
          <Li>In Linux terminal write the command below</Li>

          <Highlight_ApplicationProperties code={_7_} />
        </ULdisc>
      </section>
    </MainChildArea>
  );
};
export default O2_DeploySpringJarOnLinux;

const mvn_clean_package = `mvnw.cmd clean package`;

const connect_to_linode = `ssh root@185.229.226.120`;

const mkdir_folder = `mkdir -p /opt/springboot`;

const scp_jar = `scp target/{my-app-name}.jar root@{KAMATERA_SERVER_IP}:/opt/springboot/`;

const jar_organized = `/opt/springboot/app.jar
/opt/springboot/logs/
/opt/springboot/config/`;

const _7_ = `java -jar your-app.jar`;
