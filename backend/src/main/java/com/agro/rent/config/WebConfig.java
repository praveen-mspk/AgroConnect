package com.agro.rent.config;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;

@Configuration
@RequiredArgsConstructor
public class WebConfig implements WebMvcConfigurer {

    private final SessionInterceptor sessionInterceptor;
    private final OwnerInterceptor ownerInterceptor;
    private final FarmerInterceptor farmerInterceptor;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {

        registry.addInterceptor(sessionInterceptor)
                .addPathPatterns("/api/**")
                .excludePathPatterns(
                        "/api/auth/**",
                        "/api/machines",
                        "/api/machines/*"
                );

        registry.addInterceptor(ownerInterceptor)
                .addPathPatterns(
                        "/api/machines",              // POST (handled in interceptor method check)
                        "/api/machines/**",           // DELETE
                        "/api/bookings/*/approve",
                        "/api/bookings/*/reject",
                        "/api/payments/booking/*/offline-paid",
                        "/api/upload/*"               // Machine image upload
                )
                .excludePathPatterns(
                        "/api/machines",              // GET search (public)
                        "/api/machines/*",            // GET details (public)
                        "/api/upload/condition/**"    // Farmer action
                );

        registry.addInterceptor(farmerInterceptor)
                .addPathPatterns(
                        "/api/bookings/*",            // POST create
                        "/api/payments/*",            // POST create (payments/{bookingId})
                        "/api/payments/*/complete",   // PUT complete
                        "/api/conditions/**",         // POST add
                        "/api/upload/condition/**"    // POST image
                )
                .excludePathPatterns(
                        "/api/bookings/*/approve",
                        "/api/bookings/*/reject",
                        "/api/bookings/machine/**",
                        "/api/bookings/owner",
                        "/api/payments/booking/*/offline-paid"
                );
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations("file:uploads/");
    }
}

