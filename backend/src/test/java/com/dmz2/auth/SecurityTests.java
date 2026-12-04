package com.dmz2.auth;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SecurityTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void dashboardIsPublic() throws Exception {
        mockMvc.perform(get("/api/flexis"))
                .andExpect(status().isOk());
    }

    @Test
    void uploadCsvWithoutAuthIsDenied() throws Exception {
        mockMvc.perform(multipart("/api/flexis/upload"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @WithMockUser(username = "empleado@dmz2.com", roles = {"EMPLOYEE"})
    void uploadCsvWithEmployeeRoleIsForbidden() throws Exception {
        mockMvc.perform(multipart("/api/flexis/upload"))
                .andExpect(status().isForbidden());
    }
}
