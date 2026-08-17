package com.vivahodisha.service;

import com.vivahodisha.dto.AuthResponse;
import com.vivahodisha.dto.LoginRequest;
import com.vivahodisha.dto.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);

}