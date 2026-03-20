package com.agro.rent.config;

import com.agro.rent.exception.AccessDeniedException;
import com.agro.rent.util.SessionUtils;
import jakarta.servlet.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class SessionInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request,
                             HttpServletResponse response,
                             Object handler) {

        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        HttpSession session = request.getSession(false);
        if (session == null || SessionUtils.getUserId(session) == null) {
            throw new AccessDeniedException("Please login first");
        }

        return true;
    }
}