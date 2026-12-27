# JDK 21 for scripts/gradlew.sh when there is none on the computer. The Gradle plugins of Liferay call git.
FROM eclipse-temurin:21-jdk

RUN apt-get update \
	&& apt-get install -y --no-install-recommends git \
	&& rm -rf /var/lib/apt/lists/*
