package com.agro.rent.util;

import com.agro.rent.entity.Role;
import jakarta.servlet.http.HttpSession;

/**
 * Safe read of session attributes (handles Integer/Long and serialized enums).
 */
public final class SessionUtils {

    private SessionUtils() {
    }

    public static Long getUserId(HttpSession session) {
        Object raw = session != null ? session.getAttribute("userId") : null;
        if (raw == null)
            return null;
        if (raw instanceof Long)
            return (Long) raw;
        if (raw instanceof Number)
            return ((Number) raw).longValue();
        return null;
    }

    public static Role getRole(HttpSession session) {
        Object raw = session != null ? session.getAttribute("role") : null;
        if (raw instanceof Role)
            return (Role) raw;
        if (raw instanceof String) {
            try {
                return Role.valueOf((String) raw);
            } catch (IllegalArgumentException e) {
                return null;
            }
        }
        return null;
    }

    public static void requireRole(HttpSession session, Role requiredRole) {
        Role currentRole = getRole(session);
        if (currentRole != requiredRole) {
            throw new com.agro.rent.exception.AccessDeniedException("Require role " + requiredRole);
        }
    }
}
