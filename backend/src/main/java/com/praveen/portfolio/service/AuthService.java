package com.praveen.portfolio.service;

import com.praveen.portfolio.dto.AuthRequest;
import com.praveen.portfolio.dto.AuthResponse;
import com.praveen.portfolio.model.AdminUser;
import com.praveen.portfolio.repository.AdminUserRepository;
import com.praveen.portfolio.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private AdminUserRepository adminUserRepository;

    public AuthResponse login(AuthRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        AdminUser user = adminUserRepository.findByUsername(request.getUsername())
                .or(() -> adminUserRepository.findByEmail(request.getUsername()))
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + request.getUsername()));

        return new AuthResponse(jwt, user.getUsername(), user.getEmail(), user.getRole());
    }
}
