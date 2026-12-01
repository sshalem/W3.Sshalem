/*
/devops/linux-server/create-server#create_linode_server
create_linode_server --> (DEVOPS)(LINUX)(create server server)
*/
import { Li, MainChildArea, ULDecimal } from "../../../../../components";
import { Highlight_ApplicationProperties, SpanEmerald } from "../../../../../components/Highlight";

const O2_ApplinuxPropFile = ({ anchor }: { anchor: string }) => {
  return (
    <MainChildArea anchor={anchor}>
      <div className="text-xl">
        Create <SpanEmerald>application-linux.properties</SpanEmerald>
      </div>

      <ULDecimal>
        <Li>
          Create and edit the file
          <Highlight_ApplicationProperties code={_1_} />
        </Li>
        <Li>
          paste the content
          <Highlight_ApplicationProperties code={_2_} />
        </Li>
      </ULDecimal>
    </MainChildArea>
  );
};
export default O2_ApplinuxPropFile;

const _1_ = `nano /etc/family-album/application-linux.properties`;

const _2_ = `spring.application.name=family-album-backend

# PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/family_album
spring.datasource.username=family_album_user
spring.datasource.password=shalem

# Linux photo storage
app.storage.location=/var/lib/family-album
app.storage.max-file-size=20971520
app.storage.allowed-content-types=image/jpeg,image/png,image/gif

# Server
server.port=8080

# Session cookie security
server.servlet.session.cookie.http-only=true
server.servlet.session.cookie.same-site=lax
server.servlet.session.cookie.secure=true

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.open-in-view=false

# Flyway
spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration

# Multipart upload limits
spring.servlet.multipart.max-file-size=20MB
spring.servlet.multipart.max-request-size=100MB

# CORS configuration - Linux production
app.cors.allowed-origins=https://family-album-shalem.xubi.org`;
