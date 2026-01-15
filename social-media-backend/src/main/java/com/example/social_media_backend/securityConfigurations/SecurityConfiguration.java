package com.example.social_media_backend.securityConfigurations;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.www.BasicAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@EnableWebSecurity
@EnableMethodSecurity
@Configuration
public class SecurityConfiguration {

    private FilterChainConfiguration filterChainConfiguration;


    SecurityConfiguration(FilterChainConfiguration filterChainConfiguration){

        this.filterChainConfiguration = filterChainConfiguration;
    }


    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity) throws Exception {
        return httpSecurity.cors(cors->cors.configurationSource(corsConfigurationSource()))
                // .exceptionHandling(httpSecurityExceptionHandlingConfigurer -> httpSecurityExceptionHandlingConfigurer.authenticationEntryPoint(exceptionForSecurityConfiguration))
                .csrf(csrf->csrf.disable())
                .sessionManagement(httpSecuritySessionManagementConfigurer -> httpSecuritySessionManagementConfigurer.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth->
                        auth.requestMatchers("/api/auth/signup").permitAll()
                                .requestMatchers("/api/auth/check").permitAll()
                                .requestMatchers("/ws/**").permitAll()
                                .requestMatchers("/api/auth/login").permitAll()
                                .requestMatchers("/api/auth/dp").authenticated()
                                .requestMatchers("/api/auth/info").authenticated()
                                .requestMatchers("/api/user/search").authenticated()
                                .requestMatchers("/api/user/set/categories").authenticated()
                                .requestMatchers("/api/user/set/premium/{id}").authenticated()
                                .requestMatchers("/api/user/get").authenticated()
                                .requestMatchers("/api/user/set/question").authenticated()
                                .requestMatchers("/api/user/delete/question/{id}").authenticated()
                                .requestMatchers("/api/user/get/user/rating").authenticated()
                                .requestMatchers("/api/user/get/question/{id}").authenticated()
                                .requestMatchers("/api/user/set/answer/{id}").authenticated()
                                .requestMatchers("/api/user/delete/answer/{id}").authenticated()
                                .requestMatchers("/api/user/rate/answer").authenticated()
                                .requestMatchers("/api/user/get/answers").authenticated()
                                .requestMatchers("/api/user/add/categories").authenticated()
                                .requestMatchers("/api/user/get/user/question").authenticated()
                                .requestMatchers("/api/user/get/question/category").authenticated()
                                .requestMatchers("/api/user/delete/categories/{id}").authenticated()
                                .requestMatchers("/api/user/set/qualification/{content}").authenticated()
                                .requestMatchers("/api/user/set/bio/{content}").authenticated()
                                .requestMatchers("/api/user/messages/get/{category}").authenticated())
                .addFilterBefore(filterChainConfiguration, BasicAuthenticationFilter.class)
                .build();

    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        org.springframework.web.cors.CorsConfiguration configuration = new CorsConfiguration();
        configuration.addAllowedOrigin("http://localhost:5173"); // Your frontend origin
        configuration.addAllowedMethod("*"); // Allow all methods
        configuration.addAllowedHeader("*"); // Allow all headers
        configuration.setAllowCredentials(true); // Allow credentials

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }


    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

}
