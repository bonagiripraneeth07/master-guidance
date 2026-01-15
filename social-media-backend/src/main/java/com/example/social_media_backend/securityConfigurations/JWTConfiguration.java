package com.example.social_media_backend.securityConfigurations;
import com.example.social_media_backend.dtos.UserDTO;
import com.example.social_media_backend.model.UserInfo;
import com.example.social_media_backend.repository.UserRepository;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.io.Encoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.*;

@Component
public class JWTConfiguration {

    UserRepository userRepository;

    JWTConfiguration(UserRepository userRepository){
        this.userRepository=userRepository;
    }

    // Generate a secure key for HS512
    SecretKey secretKey = Keys.secretKeyFor(SignatureAlgorithm.HS512);

    String secret = Encoders.BASE64.encode(secretKey.getEncoded());

    public String createJWTToken(UserDTO userDTO){

        Date date = new Date();
        Date Validity = new Date(date.getTime()+604800000);

          /* List<UserRole> rolesList = new ArrayList();

           for(UserRole userRole : userDTO.getUserRoles()){
               rolesList.add(userRole);
           }*/

      //  Set<String> userRoles = userDTO.getRoles().stream().map(role -> role.name()).collect(Collectors.toSet());
        return Jwts.builder().setSubject(userDTO.getUsername())
                .setIssuer("RAVICHAND")
                .setIssuedAt(date)
                .setExpiration(Validity)
                .claim("email",userDTO.getEmail())
                .signWith(SignatureAlgorithm.HS512, secret)
                .compact();
    }

    public String getEmailFromJWT(String token){
        SecretKey secretKey1 = Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret));
        Claims claims = Jwts.parserBuilder().setSigningKey(secretKey1).build().parseClaimsJws(token).getBody();
        String subject = claims.getSubject();
        String email = claims.get("email",String.class);

        return email;
    }

    public Authentication validToken(String token){
        SecretKey secretKey = Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret));

        Claims claims = Jwts.parserBuilder().setSigningKey(secretKey)
                .build()
                .parseClaimsJws(token)
                .getBody();

        String subject = claims.getSubject();
        String issuer = claims.getIssuer();
        String email = claims.get("email",String.class);


      //  Set<ROLES> enumRoles = roles.stream().map(roleName -> ROLES.valueOf(roleName)).collect(Collectors.toSet());

        System.out.println("Subject "+subject);
        System.out.println("Issuer "+issuer);
        System.out.println("email "+email);
      //  System.out.println("roles" +roles);

        UserInfo userInfo = userRepository.findByEmail(email);


        //    Set<GrantedAuthority> roleSet = enumRoles.stream().map(role -> new SimpleGrantedAuthority("ROLE_"+role.name())).collect(Collectors.toSet());

            System.out.println("SETTING AUTHENTICATION TOKEN");
            return new UsernamePasswordAuthenticationToken(userInfo,null, Collections.emptyList());



    }
}
