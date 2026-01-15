package com.example.social_media_backend.securityConfigurations;

import com.example.social_media_backend.dtos.JWTNotSecureException;
import com.example.social_media_backend.dtos.UserDTO;
import io.jsonwebtoken.security.SignatureException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class FilterChainConfiguration extends OncePerRequestFilter {

    JWTConfiguration jwtConfiguration;

    FilterChainConfiguration(JWTConfiguration jwtConfiguration){
        this.jwtConfiguration = jwtConfiguration;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {

        Cookie[] cookies = request.getCookies();
        String token=null;

        if(cookies != null){
            for(Cookie cookie:cookies){
                if(cookie.getName().equals("jwt")){
                    token = cookie.getValue();
                }
            }
        }

        try{
          //  System.out.println(token);
            if(token!=null && SecurityContextHolder.getContext().getAuthentication() == null){
                var authenticationToken = jwtConfiguration.validToken(token);

                System.out.println("INTO IF STATEMENT");

                SecurityContextHolder.getContext().setAuthentication(authenticationToken);

                System.out.println("AUTHENTICATION TOKEN SET");
            }
        }catch (Exception e) {

            Cookie cookie = new Cookie("jwt", "");
            cookie.setMaxAge(0);
            cookie.setHttpOnly(true);
            cookie.setSecure(false);
            cookie.setPath("/");
            response.addCookie(cookie);

            response.setStatus(HttpStatus.FORBIDDEN.value());
            response.getWriter().write("JWT is not secure");
        }

        filterChain.doFilter(request,response);
    }
}
