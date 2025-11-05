package com.duong.lumo.security;


import com.duong.lumo.model.enums.RoleName;
import com.duong.lumo.repository.account.BlacklistTokenRepo;
import com.duong.lumo.security.jwt.JwtAuthFilter;
import com.duong.lumo.security.jwt.JwtTokenProvider;
import com.duong.lumo.security.mes.CustomAccessDeniedHandler;
import com.duong.lumo.security.mes.CustomAuthenticationEntryPoint;
import com.duong.lumo.security.principle.CustomAccountDetailsService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@RequiredArgsConstructor
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {

    private final JwtTokenProvider jwtTokenProvider;
    private final CustomAccountDetailsService userDetailsService;
    private final BlacklistTokenRepo blacklistTokenRepo;

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http, ObjectMapper mapper) throws Exception {
        JwtAuthFilter jwtFilter = new JwtAuthFilter(jwtTokenProvider, userDetailsService, blacklistTokenRepo, mapper);

        http
                .csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(
                                // auth
                                "api/v1/auth/register",
                                "/api/v1/auth/login",

                                // swagger
                                "/v3/api-docs/**",
                                "/swagger-ui.html",
                                "/swagger-ui/**"
                        ).permitAll()

//                        .requestMatchers(
//                                "/api/accounts/**",
//                                "/api/stations/**",
//
//                                //bus
//                                "/api/buses/create",
//                                "/api/buses/update/**",
//
//                                // company
//                                "/api/bus-companies/create",
//                                "/api/bus-companies/update/**",
//                                "/api/bus-companies/register",
//                                "/api/bus-companies/sync",
//                                "api/bus-companies/unregister",
//
//
//                                //station
//                                "/api/stations/create",
//                                "/api/stations/update/**",
//
//                                //banner
//                                "/api/banners/create",
//                                "/api/banners/update/**",
//                                "api/banners/delete/**",
//
//                                //route
//                                "api/routes/create",
//                                "api/routes/update/**",
//
//                                //seat
//                                "/api/seats/create/**",
//                                "/api/seats/delete/**",
//
//                                // policy
//                                "/api/cancellation-policies/create",
//                                "/api/cancellation-policies/delete/**",
//
//
//                                // payment-provider
//                                "/api/payment-providers/create",
//                                "/api/payment-providers/delete/**",
//
//
//                                //schedule
//                                "/api/schedules/create",
//                                "/api/schedules/export/**",
//                                "/api/schedules/delete/**",
//                                "/api/schedules/update/**"
//
//                        ).hasAuthority(RoleName.ROLE_ADMIN.name())


                        .anyRequest().authenticated()
                )

                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint(new CustomAuthenticationEntryPoint(mapper))
                        .accessDeniedHandler(new CustomAccessDeniedHandler(mapper))
                )

                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
