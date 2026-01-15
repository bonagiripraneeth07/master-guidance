# Use a base image with Java 17 (adjust if you use another Java version)
FROM eclipse-temurin:17-jdk-alpine

# Set the working directory
WORKDIR /app

# Copy Maven/Gradle build files and dependencies
COPY target/*.jar app.jar

# Expose the port (adjust if needed)
EXPOSE 8080

# Command to run the Spring Boot application
ENTRYPOINT ["java", "-jar", "app.jar"]
