FROM maven:3.9-eclipse-temurin-17 AS build

RUN apt-get update && apt-get install -y curl
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \apt-get install -y nodejs

WORKDIR /app

COPY backend/pom.xml ./backend/
COPY practica_react/package*.json ./practica_react/

RUN cd /app/practica_react && npm install

COPY backend ./backend
COPY practica_react ./practica_react

RUN cd /app/practica_react && npm run build
RUN mkdir -p /app/backend/src/main/resources/static
RUN cp -r /app/practica_react/dist/* /app/backend/src/main/resources/static/
RUN cd /app/backend && mvn clean package -DskipTests

FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /app/backend/target/*.jar app.jar

EXPOSE 8080

CMD ["java", "-jar", "app.jar"]