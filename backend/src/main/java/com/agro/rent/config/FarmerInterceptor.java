package com.agro.rent.config;

import com.agro.rent.entity.Role;
import com.agro.rent.exception.AccessDeniedException;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class FarmerInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request,
                             HttpServletResponse response,
                             Object handler) {

        if ("OPTIONS".equalsIgnoreCase(request.getMethod()) || "GET".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        HttpSession session = request.getSession(false);
        Role role = session != null ? SessionUtils.getRole(session) : null;

        if (role != Role.FARMER) {
            throw new AccessDeniedException("Farmer access only");
        }

        return true;
    }
}